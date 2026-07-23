const aiService = require('./aiService');
const AILog     = require('./aiLogModel');
const logger    = require('../../lib/logger');
const { parseResumeUpload } = require('./resumeUploadParser');


// ─── GET /api/ai/usage ────────────────────────────────────────────────────────

function stripJsonFence(text) {
  return String(text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function extractBalancedJsonObject(text) {
  const source = stripJsonFence(text);
  const start = source.indexOf('{');
  if (start === -1) return source;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < source.length; i += 1) {
    const char = source[i];

    if (escaped) {
      escaped = false;
      continue;
    }
    if (char === '\\') {
      escaped = true;
      continue;
    }
    if (char === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;

    if (char === '{') depth += 1;
    if (char === '}') depth -= 1;
    if (depth === 0) return source.slice(start, i + 1);
  }

  // JSON was truncated — try to repair by closing open brackets
  return source.slice(start);
}

function repairTruncatedJson(raw) {
  // Close any unclosed string, then close open arrays and objects
  let s = raw.trimEnd();
  // Remove trailing comma before closing
  s = s.replace(/,\s*$/, '');
  // Count unmatched brackets
  const stack = [];
  let inString = false;
  let escaped = false;
  for (const ch of s) {
    if (escaped) { escaped = false; continue; }
    if (ch === '\\') { escaped = true; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (ch === '{' || ch === '[') stack.push(ch);
    if (ch === '}' || ch === ']') stack.pop();
  }
  if (inString) s += '"';
  while (stack.length) {
    const open = stack.pop();
    s += open === '{' ? '}' : ']';
  }
  return s;
}

function parseJsonResponse(text, label) {
  const extracted = extractBalancedJsonObject(text);
  // First attempt: parse as-is
  try {
    return JSON.parse(extracted);
  } catch (_) {
    // Second attempt: repair truncation
    try {
      return JSON.parse(repairTruncatedJson(extracted));
    } catch (parseErr) {
      logger.error(`${label}: AI returned non-JSON`, {
        message: parseErr.message,
        preview: String(text || '').slice(0, 300),
      });
      const err = new Error(`${label} returned invalid data - please try again.`);
      err.status = 502;
      throw err;
    }
  }
}


async function getTokenUsage(req, res) {
  try {
    const stats = await aiService.getUserTokenStats(req.user.id, req.user.plan || 'free');
    res.json(stats);
  } catch (err) {
    logger.error('getTokenUsage failed', { message: err.message });
    res.status(500).json({ error: err.message });
  }
}

// ─── GET /api/ai/history ──────────────────────────────────────────────────────
// Returns paginated AI call history for the authenticated user

async function getHistoryHandler(req, res) {
  try {
    const userId = req.user.id;
    const page   = Math.max(1, parseInt(req.query.page  || '1', 10));
    const limit  = Math.min(50, parseInt(req.query.limit || '20', 10));
    const action = req.query.action || null;   // filter by action type
    const status = req.query.status || null;   // 'success' | 'error'

    const filter = { userId };
    if (action) filter.action = action;
    if (status) filter.status = status;

    const [logs, total] = await Promise.all([
      AILog.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      AILog.countDocuments(filter),
    ]);

    res.json({
      logs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
      },
    });
  } catch (err) {
    logger.error('getHistory failed', { message: err.message });
    res.status(500).json({ error: err.message });
  }
}

// ─── GET /api/ai/history/:id ──────────────────────────────────────────────────
// Returns one specific AI log entry (with full output)

async function getHistoryByIdHandler(req, res) {
  try {
    const log = await AILog.findOne({
      _id:    req.params.id,
      userId: req.user.id,          // only the owner can read it
    }).lean();

    if (!log) {
      return res.status(404).json({ error: 'AI log entry not found.' });
    }

    res.json(log);
  } catch (err) {
    logger.error('getHistoryById failed', { message: err.message });
    res.status(500).json({ error: err.message });
  }
}

// ─── GET /api/ai/history/stats ────────────────────────────────────────────────
// Per-action breakdown for the current user (great for dashboard widgets)

async function getHistoryStatsHandler(req, res) {
  try {
    const userId = req.user.id;

    const [actionBreakdown, recentActivity, totalTokens] = await Promise.all([
      // Count per action + avg tokens
      AILog.aggregate([
        { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(String(userId)) } },
        { $group: {
          _id:       '$action',
          count:     { $sum: 1 },
          totalTok:  { $sum: '$tokensUsed' },
          avgDur:    { $avg: '$durationMs' },
          errors:    { $sum: { $cond: [{ $eq: ['$status', 'error'] }, 1, 0] } },
          lastUsed:  { $max: '$createdAt' },
        }},
        { $sort: { count: -1 } },
      ]),

      // Last 10 calls (any action)
      AILog.find({ userId })
        .sort({ createdAt: -1 })
        .limit(10)
        .select('action provider tokensUsed durationMs status createdAt')
        .lean(),

      // Sum all tokens this user has ever used
      AILog.aggregate([
        { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(String(userId)), status: 'success' } },
        { $group: { _id: null, total: { $sum: '$tokensUsed' } } },
      ]),
    ]);

    res.json({
      actionBreakdown,
      recentActivity,
      totalTokensAllTime: totalTokens[0]?.total || 0,
    });
  } catch (err) {
    logger.error('getHistoryStats failed', { message: err.message });
    res.status(500).json({ error: err.message });
  }
}

// ─── DELETE /api/ai/history ───────────────────────────────────────────────────
// Clears all AI history for the current user

async function deleteHistoryHandler(req, res) {
  try {
    const { deletedCount } = await AILog.deleteMany({ userId: req.user.id });
    res.json({ deleted: deletedCount, message: `${deletedCount} log(s) removed.` });
  } catch (err) {
    logger.error('deleteHistory failed', { message: err.message });
    res.status(500).json({ error: err.message });
  }
}

// ─── POST /api/ai/summary ─────────────────────────────────────────────────────

async function generateSummaryHandler(req, res) {
  try {
    const { personalInfo, workExperience, education, skills } = req.body;

    if (!personalInfo?.fullName && !personalInfo?.jobTitle) {
      return res.status(400).json({
        error: 'Please fill in at least your name or job title before generating a summary.',
      });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.generateSummary({
      userId: req.user.id,
      personalInfo, workExperience, education, skills,
    });
    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ summary: result.text, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('generateSummary failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

// ─── POST /api/ai/bullet/enhance ─────────────────────────────────────────────

async function enhanceBulletHandler(req, res) {
  try {
    const { bullet, jobTitle, company } = req.body;

    if (!bullet || bullet.trim().length < 5) {
      return res.status(400).json({ error: 'Please write a description first (minimum 5 characters).' });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.enhanceBullet({
      userId: req.user.id,
      bullet, jobTitle, company,
    });
    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ enhanced: result.text, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('enhanceBullet failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

// ─── POST /api/ai/ats-check ───────────────────────────────────────────────────

async function atsCheckHandler(req, res) {
  try {
    const { resumeData, jobDescription } = req.body;

    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required for ATS analysis.' });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.checkATSScore({
      userId: req.user.id,
      resumeData, jobDescription,
    });
    const parsed = parseJsonResponse(result.text, 'ATS check');

    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ ...parsed, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('atsCheck failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function atsCheckUploadHandler(req, res) {
  try {
    const { jobDescription } = req.body;
    const uploaded = await parseResumeUpload(req.file);

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.checkATSScore({
      userId: req.user.id,
      resumeData: {
        source: 'uploaded-resume',
        fileName: uploaded.fileName,
        mimeType: uploaded.mimeType,
        extractedText: uploaded.text,
      },
      jobDescription,
    });
    const parsed = parseJsonResponse(result.text, 'ATS upload check');

    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({
      ...parsed,
      source: 'upload',
      fileName: uploaded.fileName,
      tokensUsed: result.tokensUsed,
    });
  } catch (err) {
    logger.error('atsCheckUpload failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

// ─── POST /api/ai/job-match ───────────────────────────────────────────────────

async function jobMatchHandler(req, res) {
  try {
    const { resumeData, jobDescription } = req.body;

    if (!jobDescription || jobDescription.trim().length < 50) {
      return res.status(400).json({ error: 'Please paste a job description (minimum 50 characters).' });
    }
    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required.' });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.matchJobDescription({
      userId: req.user.id,
      resumeData, jobDescription,
    });
    const parsed = parseJsonResponse(result.text, 'Job match');

    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ ...parsed, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('jobMatch failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

// ─── POST /api/ai/cover-letter ────────────────────────────────────────────────

async function coverLetterHandler(req, res) {
  try {
    const { personalInfo, workExperience, targetRole, targetCompany, hiringManager, tone } = req.body;

    if (!targetRole || !targetCompany) {
      return res.status(400).json({ error: 'Target role and company name are required.' });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.generateCoverLetter({
      userId: req.user.id,
      personalInfo:   personalInfo   || {},
      workExperience: workExperience || [],
      targetRole,
      targetCompany,
      hiringManager,
      tone: tone || 'friendly',
    });

    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ letter: result.text, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('coverLetter failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

// ─── POST /api/ai/optimize ────────────────────────────────────────────────────

async function optimizeResumeHandler(req, res) {
  try {
    const { resumeData, jobDescription, seniority } = req.body;

    if (!jobDescription || jobDescription.trim().length < 50) {
      return res.status(400).json({ error: 'Please provide a job description (minimum 50 characters).' });
    }
    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required.' });
    }

    await aiService.enforceTokenLimit(req.user.id, req.user.plan || 'free');

    const result = await aiService.optimizeResume({
      userId: req.user.id,
      resumeData, jobDescription, seniority,
    });
    const parsed = parseJsonResponse(result.text, 'Optimize');

    await aiService.trackTokenUsage(req.user.id, result.tokensUsed);

    res.json({ ...parsed, tokensUsed: result.tokensUsed });
  } catch (err) {
    logger.error('optimizeResume failed', { message: err.message });
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = {
  getTokenUsage,
  getHistoryHandler,
  getHistoryByIdHandler,
  getHistoryStatsHandler,
  deleteHistoryHandler,
  generateSummaryHandler,
  enhanceBulletHandler,
  atsCheckHandler,
  atsCheckUploadHandler,
  jobMatchHandler,
  coverLetterHandler,
  optimizeResumeHandler,
};
