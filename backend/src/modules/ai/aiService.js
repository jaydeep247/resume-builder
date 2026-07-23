const ai             = require('./aiProviders');
const { redis }      = require('../../config/redis');
const { isRedisReady } = require('../../lib/cache');
const { env }        = require('../../config/env');
const logger         = require('../../lib/logger');
const AILog          = require('./aiLogModel');


// ─── Plan limits ─────────────────────────────────────────────────────────────
const PLAN_LIMITS = {
  free:       env.AI_FREE_TOKEN_LIMIT,
  pro:        env.AI_PRO_TOKEN_LIMIT,
  enterprise: env.AI_ENTERPRISE_TOKEN_LIMIT,
};

// ─── Token Tracking ───────────────────────────────────────────────────────────

function getCurrentMonth() { return new Date().toISOString().slice(0, 7); }
function getCurrentDate()  { return new Date().toISOString().slice(0, 10); }

async function trackTokenUsage(userId, tokensUsed) {
  if (!isRedisReady() || !userId || !tokensUsed) return;

  const month    = getCurrentMonth();
  const date     = getCurrentDate();
  const monthKey = `ai:tokens:${userId}:${month}`;
  const dailyKey = `ai:tokens:${userId}:${month}:daily`;
  const TTL      = 60 * 60 * 24 * 50; // 50 days

  try {
    await redis.incrby(monthKey, tokensUsed);
    await redis.expire(monthKey, TTL);

    const raw   = await redis.get(dailyKey);
    const daily = raw ? JSON.parse(raw) : [];
    const entry = daily.find((d) => d.date === date);
    if (entry) {
      entry.tokens += tokensUsed;
    } else {
      daily.push({ date, tokens: tokensUsed });
    }
    await redis.set(dailyKey, JSON.stringify(daily.slice(-30)), 'EX', TTL);
  } catch (err) {
    logger.error('Token tracking failed', { message: err.message });
    // non-fatal — never block the AI response
  }
}

async function getUserTokenStats(userId, userPlan = 'free') {
  const limit = PLAN_LIMITS[userPlan] || PLAN_LIMITS.free;

  if (!isRedisReady()) {
    return { used: 0, limit, plan: userPlan, percentUsed: 0, remaining: limit, daily: [], month: getCurrentMonth() };
  }

  const month    = getCurrentMonth();
  const monthKey = `ai:tokens:${userId}:${month}`;
  const dailyKey = `ai:tokens:${userId}:${month}:daily`;

  try {
    const [usedRaw, dailyRaw] = await Promise.all([
      redis.get(monthKey),
      redis.get(dailyKey),
    ]);
    const used        = parseInt(usedRaw || '0', 10);
    const daily       = dailyRaw ? JSON.parse(dailyRaw) : [];
    const percentUsed = Math.round((used / limit) * 100);

    return { used, limit, plan: userPlan, percentUsed, remaining: Math.max(0, limit - used), daily, month };
  } catch (err) {
    logger.error('Failed to get token stats', { message: err.message });
    return { used: 0, limit, plan: userPlan, percentUsed: 0, remaining: limit, daily: [], month };
  }
}

async function enforceTokenLimit(userId, userPlan = 'free') {
  const stats = await getUserTokenStats(userId, userPlan);
  if (stats.used >= stats.limit) {
    const err = new Error(
      `Monthly AI token limit reached (${stats.used.toLocaleString()}/${stats.limit.toLocaleString()}). ` +
      `Upgrade your plan to continue.`
    );
    err.status = 429;
    throw err;
  }
  return stats;
}

// ─── DB Logger ────────────────────────────────────────────────────────────────
// Non-blocking fire-and-forget — NEVER rejects (AI response always wins)

async function saveLog({ userId, action, input, output, tokensUsed, durationMs, status = 'success', errorMsg = null, provider = null, model = null }) {
  try {
    await AILog.create({
      userId:     userId || null,
      action,
      provider:   provider || env.AI_PROVIDER || 'gemini',
      input:      sanitizeInput(input),
      output:     model ? { model, value: output } : output,
      tokensUsed: tokensUsed || 0,
      durationMs: durationMs || 0,
      status,
      errorMsg,
    });
  } catch (err) {
    // DB write failure must never break the AI response
    logger.error('AILog save failed', { action, message: err.message });
  }
}

// Strip huge text blobs from the input before storing (keep metadata only)
function sanitizeInput(input) {
  if (!input) return {};
  const { jobDescription, resumeData, ...rest } = input;
  return {
    ...rest,
    jobDescriptionLength: typeof jobDescription === 'string' ? jobDescription.length : undefined,
    hasResumeData:        !!resumeData,
  };
}

// ─── 1. Summary Generator ─────────────────────────────────────────────────────

// ─── 1. Summary Generator signature ─────────────────────────────────────────
async function generateSummary({ userId, personalInfo, workExperience, education, skills }) {
  const systemPrompt = `You are an elite career coach who writes professional resume summaries.

Rules:
- Write exactly 2-3 sentences, maximum 80 words total
- Sentence 1: candidate title + years of experience + core expertise
- Sentence 2: most impactful achievement with a metric if possible
- Sentence 3: unique value proposition or career goal
- Active, confident, third-person language (no "I")
- NEVER use: "results-driven", "self-motivated", "passionate about", "seeking opportunities"
- Return ONLY the summary text — no labels, JSON, quotes, or explanations`;

  const yearsExp    = calculateYearsOfExperience(workExperience);
  const topSkills   = (skills  || []).slice(0, 6).join(', ');
  const recentRoles = (workExperience || []).slice(0, 2).map(w => `${w.title} at ${w.company}`).join('; ');
  const topEdu      = (education || []).slice(0, 1).map(e => `${e.degree} in ${e.field} from ${e.school}`).join('');

  const userPrompt = `
Name: ${personalInfo.fullName || 'Not provided'}
Title: ${personalInfo.jobTitle || 'Not provided'}
Experience: ${yearsExp > 0 ? yearsExp + '+ years' : 'Entry-level'}
Recent roles: ${recentRoles || 'None listed'}
Education: ${topEdu || 'Not provided'}
Top skills: ${topSkills || 'Not provided'}

Write a professional resume summary.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('summary', { systemPrompt, userPrompt, maxTokens: 200 });
    saveLog({ userId, action: 'summary', input: { personalInfo, skills }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'summary', input: { personalInfo, skills }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

function calculateYearsOfExperience(workExperience = []) {
  if (!workExperience.length) return 0;
  const currentYear = new Date().getFullYear();
  const years = workExperience.reduce((acc, job) => {
    const start = parseInt(job.startDate) || currentYear;
    const end = (job.endDate || '').toLowerCase().includes('present')
      ? currentYear
      : parseInt(job.endDate) || currentYear;
    return acc + Math.max(0, end - start);
  }, 0);
  return Math.min(years, 30);
}

// ─── 2. Bullet Enhancer ───────────────────────────────────────────────────────

async function enhanceBullet({ userId, bullet, jobTitle, company }) {
  const systemPrompt = `You are a senior resume writer. Rewrite a weak bullet into a powerful achievement statement.

Rules:
1. Start with a strong action verb (Led, Built, Delivered, Grew, Reduced, Shipped, etc.)
2. Add quantifiable metrics where possible (%, $, time saved, users impacted)
3. Use STAR structure: action → how → measurable result
4. Max 40 words, 1-2 sentences
5. Past tense for past roles
6. NEVER start with "Responsible for" or "Helped with"
7. Return ONLY the rewritten bullet — no labels, no quotes`;

  const userPrompt = `
Role: ${jobTitle || 'Professional'} at ${company || 'Company'}
Original: "${bullet}"

Rewrite as a powerful achievement statement.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('bullet', { systemPrompt, userPrompt, maxTokens: 150 });
    saveLog({ userId, action: 'bullet-enhance', input: { bullet, jobTitle, company }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'bullet-enhance', input: { bullet, jobTitle, company }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

// ─── 3. ATS Score Checker ─────────────────────────────────────────────────────

async function checkATSScore({ userId, resumeData, jobDescription }) {
  const systemPrompt = `You are an ATS (Applicant Tracking System) expert. Analyze this resume.

Return ONLY a valid JSON object. Do not wrap it in markdown or code fences:
{
  "score": <integer 0-100>,
  "grade": "<Excellent|Good|Needs Work|Poor>",
  "percentile": "<e.g. Top 12% of resumes>",
  "checks": [
    { "ok": <boolean>, "label": "<check name>", "note": "<short detail under 18 words>" }
  ],
  "missingKeywords": ["<keyword>"],
  "improvements": ["<suggestion>"]
}

Evaluate these 12 ATS criteria (each = ~8 points):
1. Standard section headings (Education, Experience, Skills, Summary)
2. Machine-readable fonts (no decorative fonts)
3. No tables / multi-column layouts blocking parsing
4. No images, text boxes, or graphics
5. Consistent date formats throughout
6. Contact info completeness (email, phone, location)
7. Professional summary present
8. Quantified achievements (numbers, %, $)
9. Skills section with relevant keywords
10. Action verbs starting each bullet
11. No obvious spelling/grammar errors
12. Appropriate length (1-2 pages)`;

  const userPrompt = `
Resume Data:
${JSON.stringify(resumeData, null, 2)}

${jobDescription
  ? `Target Job Description:\n${jobDescription}`
  : 'No job description — use general ATS best practices.'
}

Return compact JSON only. Keep notes and improvements concise.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('ats', { systemPrompt, userPrompt, maxTokens: 4000, jsonMode: true });
    saveLog({ userId, action: 'ats-check', input: { jobDescription, resumeData }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'ats-check', input: { jobDescription, resumeData }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

// ─── 4. Job Description Matcher ───────────────────────────────────────────────

async function matchJobDescription({ userId, resumeData, jobDescription }) {
  const systemPrompt = `You are a senior talent acquisition expert and resume optimizer.

Return ONLY a valid JSON object — no markdown, no explanation:
{
  "matchScore": <integer 0-100>,
  "matchGrade": "<Excellent Match|Strong Match|Partial Match|Weak Match>",
  "matchedKeywords": ["<keyword>"],
  "missingKeywords": ["<keyword>"],
  "rewrittenBullets": [
    {
      "section": "<Experience|Projects>",
      "company": "<company>",
      "original": "<original text>",
      "rewritten": "<JD-tailored version>",
      "keywordsAdded": ["<kw>"]
    }
  ],
  "suggestedSkills": ["<skill>"],
  "summary": "<2-3 sentence match analysis>"
}

Rules for rewriting:
- Naturally integrate missing JD keywords — no keyword stuffing
- Keep all facts intact — never fabricate achievements
- Use JD's exact terminology where possible`;

  const userPrompt = `
RESUME:
${JSON.stringify(resumeData, null, 2)}

JOB DESCRIPTION:
${jobDescription}

Return JSON only.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('job-match', { systemPrompt, userPrompt, maxTokens: 3000 });
    saveLog({ userId, action: 'job-match', input: { jobDescription, resumeData }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'job-match', input: { jobDescription, resumeData }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

// ─── 5. Cover Letter Generator ────────────────────────────────────────────────

async function generateCoverLetter({ userId, personalInfo, workExperience, targetRole, targetCompany, hiringManager, tone }) {
  const toneMap = {
    formal:   'formal, professional, and precise. Avoid contractions.',
    friendly: 'warm, conversational, and personable. Light contractions are fine.',
    bold:     'direct, confident, and assertive. Short sentences. Strong verbs.',
  };

  const systemPrompt = `You are a world-class cover letter writer.

Tone: ${toneMap[tone] || toneMap.friendly}

Structure (3 paragraphs, 150-220 words total body):
Para 1 (Hook): Compelling opening related to the company + state the role naturally.
Para 2 (Proof): 1-2 specific, quantified achievements most relevant to the role.
Para 3 (Fit + CTA): Why this company specifically + invite a conversation.

Rules:
- Reference REAL accomplishments from the resume — never fabricate
- Mention the company name naturally, not forced
- No clichés: "I am writing to apply...", "perfect candidate", "team player"
- Return ONLY the 3-paragraph body (no date, no Dear, no sign-off)`;

  const bestWork = (workExperience || []).slice(0, 2)
    .map(w => `${w.title} at ${w.company}: ${(w.description || '').slice(0, 200)}`).join('\n');

  const userPrompt = `
Candidate: ${personalInfo.fullName || 'Candidate'}, ${personalInfo.jobTitle || 'Professional'}
Target role: ${targetRole} at ${targetCompany}
${hiringManager ? `Hiring Manager: ${hiringManager}` : ''}
Top experience:\n${bestWork || 'Not provided'}

Write the cover letter body.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('cover-letter', { systemPrompt, userPrompt, maxTokens: 600 });
    saveLog({ userId, action: 'cover-letter', input: { targetRole, targetCompany, tone, hiringManager }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'cover-letter', input: { targetRole, targetCompany, tone }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

// ─── 6. Full Resume Optimizer ─────────────────────────────────────────────────

async function optimizeResume({ userId, resumeData, jobDescription, seniority }) {
  const systemPrompt = `You are a world-class resume strategist. Optimize a resume for a specific role.

Return ONLY a valid JSON object — no markdown, no explanation:
{
  "overallScore": <integer 0-100>,
  "optimizedScore": <integer 0-100>,
  "optimizedSummary": "<rewritten summary tailored to the JD>",
  "optimizedExperience": [
    {
      "index": <0-based index>,
      "company": "<company name>",
      "originalDescription": "<original>",
      "optimizedDescription": "<rewritten with JD keywords>",
      "keywordsAdded": ["<kw>"]
    }
  ],
  "suggestedSkillsToAdd": ["<skill>"],
  "keywordsIntegrated": ["<keyword>"],
  "optimizationSummary": "<2-3 sentence explanation of changes>"
}

Rules:
- NEVER fabricate achievements — only rewrite with JD language
- Naturally integrate keywords — no stuffing
- Keep all facts intact
- Target the specified seniority level`;

  const userPrompt = `
Target seniority: ${seniority || 'infer from resume'}

RESUME:
${JSON.stringify(resumeData, null, 2)}

JOB DESCRIPTION:
${jobDescription}

Return JSON only.`;

  const t0 = Date.now();
  try {
    const result = await ai.generateFor('optimize', { systemPrompt, userPrompt, maxTokens: 4000 });
    saveLog({ userId, action: 'optimize', input: { jobDescription, resumeData, seniority }, output: result.text, tokensUsed: result.tokensUsed, durationMs: Date.now() - t0, provider: result.provider, model: result.model });
    return result;
  } catch (err) {
    saveLog({ userId, action: 'optimize', input: { jobDescription, resumeData, seniority }, status: 'error', errorMsg: err.message, durationMs: Date.now() - t0 });
    throw err;
  }
}

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
  generateSummary,
  enhanceBullet,
  checkATSScore,
  matchJobDescription,
  generateCoverLetter,
  optimizeResume,
  trackTokenUsage,
  getUserTokenStats,
  enforceTokenLimit,
};
