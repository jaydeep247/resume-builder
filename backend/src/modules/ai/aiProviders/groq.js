const Groq = require('groq-sdk');
const { env } = require('../../../config/env');
const logger = require('../../../lib/logger');

let client = null;

const DEFAULT_MODELS = [
  'llama-3.3-70b-versatile',          // most capable & widely available
  'llama-3.1-8b-instant',             // fast fallback, always available
  'meta-llama/llama-4-maverick-17b-128e-instruct', // requires Llama 4 access
  'meta-llama/llama-4-scout-17b-16e-instruct',     // requires Llama 4 access
];

function getModelCandidates() {
  return [...new Set([env.GROQ_MODEL, ...DEFAULT_MODELS].filter(Boolean))];
}

function getClient() {
  if (!client) {
    if (!env.GROQ_API_KEY) throw new Error('GROQ_API_KEY is not set in .env');
    client = new Groq({ apiKey: env.GROQ_API_KEY });
  }
  return client;
}

async function generate({ systemPrompt, userPrompt, maxTokens = 800, jsonMode = false }) {
  const groq = getClient();
  let lastError = null;

  for (const model of getModelCandidates()) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user',   content: userPrompt },
        ],
        max_tokens: maxTokens,
        temperature: 0.7,
        ...(jsonMode && { response_format: { type: 'json_object' } }),
      });

      const text = completion.choices[0]?.message?.content?.trim() || '';
      const tokensUsed = completion.usage?.total_tokens || 0;

      logger.debug('Groq generate success', { tokensUsed, model });
      return { text, tokensUsed, provider: 'groq', model };
    } catch (err) {
      lastError = err;
      const status = err.status || err.code;
      const isMissingModel = status === 404 || String(err.message || '').includes('model');
      if (!isMissingModel) break;
      logger.warn(`Groq model ${model} unavailable, trying next Groq model`, { message: err.message });
    }
  }

  logger.error('Groq generate failed', { message: lastError?.message });
  throw lastError;
}

module.exports = {
  name: 'groq',
  isConfigured: () => Boolean(env.GROQ_API_KEY),
  generate,
};
