const Anthropic = require('@anthropic-ai/sdk');
const { env } = require('../../../config/env');
const logger = require('../../../lib/logger');

let client = null;

const DEFAULT_MODELS = [
  'claude-sonnet-4-6',
  'claude-opus-4-6',
  'claude-haiku-4-5',
  'claude-sonnet-4-5',
];

function getModelCandidates() {
  return [...new Set([env.CLAUDE_MODEL, ...DEFAULT_MODELS].filter(Boolean))];
}

function getClient() {
  if (!client) {
    if (!env.CLAUDE_API_KEY) throw new Error('CLAUDE_API_KEY is not set in .env');
    client = new Anthropic({ apiKey: env.CLAUDE_API_KEY });
  }
  return client;
}

async function generate({ systemPrompt, userPrompt, maxTokens = 800, jsonMode = false }) {
  const anthropic = getClient();
  const models = getModelCandidates();
  let lastError = null;

  for (const model of models) {
    try {
      const message = await anthropic.messages.create({
        model,
        max_tokens: maxTokens,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      });

      const text = message.content[0]?.text?.trim() || '';
      const tokensUsed =
        (message.usage?.input_tokens || 0) + (message.usage?.output_tokens || 0);

      logger.debug('Claude generate success', { tokensUsed, model: message.model || model });
      return { text, tokensUsed, provider: 'claude', model: message.model || model };
    } catch (err) {
      lastError = err;
      const status = err.status || err.code;
      const notFound = status === 404 || String(err.message || '').includes('not_found_error');
      if (!notFound) break;
      logger.warn(`Claude model ${model} unavailable, trying next Claude model`, { message: err.message });
    }
  }

  logger.error('Claude generate failed', { message: lastError?.message });
  throw lastError;
}

module.exports = {
  name: 'claude',
  isConfigured: () => Boolean(env.CLAUDE_API_KEY),
  generate,
};
