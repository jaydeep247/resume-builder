import { authFetch } from "./auth";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface TokenStats {
  used: number;
  limit: number;
  plan: string;
  percentUsed: number;
  remaining: number;
  daily: Array<{ date: string; tokens: number }>;
  month: string;
}

export interface ATSCheck {
  ok: boolean;
  label: string;
  note?: string;
}

export interface ATSResult {
  score: number;
  grade: "Excellent" | "Good" | "Needs Work" | "Poor";
  percentile: string;
  checks: ATSCheck[];
  missingKeywords: string[];
  improvements: string[];
  tokensUsed: number;
}

export interface RewrittenBullet {
  section: string;
  company: string;
  original: string;
  rewritten: string;
  keywordsAdded: string[];
}

export interface JobMatchResult {
  matchScore: number;
  matchGrade: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  rewrittenBullets: RewrittenBullet[];
  suggestedSkills: string[];
  summary: string;
  tokensUsed: number;
}

export interface OptimizedExperience {
  index: number;
  company: string;
  originalDescription: string;
  optimizedDescription: string;
  keywordsAdded: string[];
}

export interface OptimizeResult {
  overallScore: number;
  optimizedScore: number;
  optimizedSummary: string;
  optimizedExperience: OptimizedExperience[];
  suggestedSkillsToAdd: string[];
  keywordsIntegrated: string[];
  optimizationSummary: string;
  tokensUsed: number;
}

// ─── Internal helper ──────────────────────────────────────────────────────────

async function aiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await authFetch(`/api/ai${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "AI request failed" }));
    throw new Error(err.error || "AI request failed");
  }
  return res.json();
}

async function aiGet<T>(path: string): Promise<T> {
  const res = await authFetch(`/api/ai${path}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
}

// ─── Exported AI functions ────────────────────────────────────────────────────

export const getTokenUsageAI = () => aiGet<TokenStats>("/usage");

export const generateSummaryAI = (data: {
  personalInfo: Record<string, string>;
  workExperience: unknown[];
  education: unknown[];
  skills: string[];
}) => aiPost<{ summary: string; tokensUsed: number }>("/summary", data);

export const enhanceBulletAI = (data: {
  bullet: string;
  jobTitle?: string;
  company?: string;
}) => aiPost<{ enhanced: string; tokensUsed: number }>("/bullet/enhance", data);

export const checkATSScoreAI = (data: {
  resumeData: unknown;
  jobDescription?: string;
}) => aiPost<ATSResult>("/ats-check", data);

export async function checkATSScoreUploadAI(data: {
  file: File;
  jobDescription?: string;
}) {
  const formData = new FormData();
  formData.append("resume", data.file);
  if (data.jobDescription?.trim()) {
    formData.append("jobDescription", data.jobDescription.trim());
  }

  const res = await authFetch("/api/ai/ats-check/upload", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res
      .json()
      .catch(() => ({ error: "ATS upload check failed" }));
    throw new Error(err.error || "ATS upload check failed");
  }
  return res.json() as Promise<
    ATSResult & { source?: string; fileName?: string }
  >;
}

export const matchJobDescriptionAI = (data: {
  resumeData: unknown;
  jobDescription: string;
}) => aiPost<JobMatchResult>("/job-match", data);

export const generateCoverLetterAI = (data: {
  personalInfo: Record<string, string>;
  workExperience: unknown[];
  targetRole: string;
  targetCompany: string;
  hiringManager?: string;
  tone: string;
}) => aiPost<{ letter: string; tokensUsed: number }>("/cover-letter", data);

export const optimizeResumeAI = (data: {
  resumeData: unknown;
  jobDescription: string;
  seniority?: string;
}) => aiPost<OptimizeResult>("/optimize", data);
