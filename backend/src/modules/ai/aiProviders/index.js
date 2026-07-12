const { env } = require('../../../config/env');
const logger = require('../../../lib/logger');

const providers = {
  gemini: require('./gemini'),
  claude: require('./claude'),
  groq:   require('./groq'),
};

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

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

async function generate(options) {
  const errors = [];

  for (const providerName of getProviderOrder()) {
    const provider = providers[providerName];

    if (!provider.isConfigured()) {
      errors.push(`${providerName}: missing API key`);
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

module.exports = {
  generate,
  getProviderOrder,
};
