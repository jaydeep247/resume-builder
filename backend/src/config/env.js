require('dotenv').config();

const env = {
  // ── Core ───────────────────────────────────────────────
  NODE_ENV:         process.env.NODE_ENV          || 'development',
  PORT:             process.env.PORT              || 4001,
  SERVICE_NAME:     process.env.SERVICE_NAME      || 'backend',
  LOG_LEVEL:        process.env.LOG_LEVEL,

  // ── Database ───────────────────────────────────────────
  MONGODB_DB_NAME:  process.env.MONGODB_DB_NAME   || 'resume-builder',
  MONGODB_URI:      process.env.MONGODB_URI       || 'mongodb://127.0.0.1:27017/resume-builder',

  // ── Auth ───────────────────────────────────────────────
  JWT_SECRET:       process.env.JWT_SECRET        || 'change-this-secret',

  // ── Redis ──────────────────────────────────────────────
  REDIS_HOST:       process.env.REDIS_HOST        || '127.0.0.1',
  REDIS_PORT:       parseInt(process.env.REDIS_PORT, 10) || 6379,

  // ── AI Provider ────────────────────────────────────────
  // Set AI_PROVIDER in root .env to: gemini | claude | groq
  // Optional AI_PROVIDER_ORDER can be comma-separated, e.g. claude,gemini,groq
  AI_PROVIDER:       process.env.AI_PROVIDER       || 'gemini',
  AI_PROVIDER_ORDER: process.env.AI_PROVIDER_ORDER || '',

  // ── Per-task provider overrides (optional) ─────────────
  // Override which provider handles each task. Values: claude | gemini | groq
  // Defaults: writing tasks → claude, analysis tasks → gemini, bulk tasks → groq
  AI_TASK_SUMMARY:      process.env.AI_TASK_SUMMARY      || 'claude',
  AI_TASK_BULLET:       process.env.AI_TASK_BULLET        || 'claude',
  AI_TASK_COVER_LETTER: process.env.AI_TASK_COVER_LETTER  || 'claude',
  AI_TASK_ATS:          process.env.AI_TASK_ATS           || 'gemini',
  AI_TASK_JOB_MATCH:    process.env.AI_TASK_JOB_MATCH     || 'gemini',
  AI_TASK_OPTIMIZE:     process.env.AI_TASK_OPTIMIZE      || 'groq',

  // Google Gemini
  GEMINI_API_KEY:   process.env.GEMINI_API_KEY   || '',
  GEMINI_MODEL:     process.env.GEMINI_MODEL     || '',

  // Anthropic Claude
  CLAUDE_API_KEY:   process.env.CLAUDE_API_KEY   || '',
  CLAUDE_MODEL:     process.env.CLAUDE_MODEL     || '',

  // Groq
  GROQ_API_KEY:     process.env.GROQ_API_KEY     || '',
  GROQ_MODEL:       process.env.GROQ_MODEL       || '',

  // ── AI Token Limits ────────────────────────────────────
  AI_FREE_TOKEN_LIMIT:        parseInt(process.env.AI_FREE_TOKEN_LIMIT,        10) || 5000,
  AI_PRO_TOKEN_LIMIT:         parseInt(process.env.AI_PRO_TOKEN_LIMIT,         10) || 20000,
  AI_ENTERPRISE_TOKEN_LIMIT:  parseInt(process.env.AI_ENTERPRISE_TOKEN_LIMIT,  10) || 999999,
};

module.exports = { env };
