const { env } = require('../../../config/env');
const logger = require('../../../lib/logger');

const providers = {
  gemini: require('./gemini'),
  claude: require('./claude'),
  groq:   require('./groq'),
};

// ─── Task → Provider mapping ──────────────────────────────────────────────────
// Each task type has a preferred provider, read from env (with smart defaults).
// Fallback: if the preferred provider fails or is unconfigured, tries the others.

const TASK_PROVIDER_MAP = {
  summary:      () => env.AI_TASK_SUMMARY,
  bullet:       () => env.AI_TASK_BULLET,
  'cover-letter': () => env.AI_TASK_COVER_LETTER,
  ats:          () => env.AI_TASK_ATS,
  'job-match':  () => env.AI_TASK_JOB_MATCH,
  optimize:     () => env.AI_TASK_OPTIMIZE,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

/**
 * Build an ordered list of providers to try for a given task.
 * Priority: task-preferred → then the remaining two in alphabetical order.
 */
function getProviderOrderForTask(taskType) {
  const preferred = TASK_PROVIDER_MAP[taskType]?.()?.toLowerCase?.();
  const all = ['claude', 'gemini', 'groq'];
  const rest = all.filter((p) => p !== preferred);
  const ordered = preferred ? [preferred, ...rest] : all;
  return ordered.filter((name) => providers[name]);
}

/** Legacy fallback order used by the generic generate() function. */
function getProviderOrder() {
  const configuredOrder = env.AI_PROVIDER_ORDER
    ? env.AI_PROVIDER_ORDER.split(',').map((name) => name.trim().toLowerCase())
    : [];
  return uniq([env.AI_PROVIDER || 'gemini', ...configuredOrder, 'claude', 'gemini', 'groq'])
    .filter((name) => providers[name]);
}

function isProviderFallbackError(err) {
  const status = Number(err?.status || err?.code || err?.response?.status || 0);
  const message = String(err?.message || '').toLowerCase();

  return (
    status === 401 ||
    status === 402 ||
    status === 403 ||
    status === 404 ||
    status === 408 ||
    status === 409 ||
    status === 429 ||
    status >= 500 ||
    message.includes('quota') ||
    message.includes('rate limit') ||
    message.includes('billing') ||
    message.includes('credit') ||
    message.includes('model')
  );
}

// ─── Core generate logic ──────────────────────────────────────────────────────

async function tryProviders(providerOrder, options) {
  const errors = [];

  for (const providerName of providerOrder) {
    const provider = providers[providerName];

    if (!provider.isConfigured()) {
      errors.push(`${providerName}: missing API key`);
      logger.debug(`AI provider ${providerName} skipped — API key not configured`);
      continue;
    }

    try {
      const result = await provider.generate(options);
      return {
        ...result,
        provider: result.provider || providerName,
      };
    } catch (err) {
      errors.push(`${providerName}: ${err.message}`);

      if (!isProviderFallbackError(err)) {
        throw err;
      }

      logger.warn(`AI provider ${providerName} failed, trying next provider`, {
        status: err.status || err.code,
        message: err.message,
      });
    }
  }

  const err = new Error(`All configured AI providers failed: ${errors.join(' | ')}`);
  err.status = 502;
  throw err;
}

/**
 * Task-aware generate — routes to the best provider for the given task type,
 * with automatic fallback to the others.
 *
 * @param {string} taskType  One of: summary | bullet | cover-letter | ats | job-match | optimize
 * @param {object} options   { systemPrompt, userPrompt, maxTokens }
 */
async function generateFor(taskType, options) {
  const order = getProviderOrderForTask(taskType);
  const preferred = order[0];

  logger.debug(`AI task '${taskType}' → preferred provider: ${preferred}`, { order });
  return tryProviders(order, options);
}

/**
 * Generic generate — uses the legacy AI_PROVIDER / AI_PROVIDER_ORDER env vars.
 * Kept for backwards compatibility.
 */
async function generate(options) {
  return tryProviders(getProviderOrder(), options);
}

module.exports = {
  generate,
  generateFor,
  getProviderOrder,
  getProviderOrderForTask,
};
