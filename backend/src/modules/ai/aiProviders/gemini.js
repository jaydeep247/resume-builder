const { GoogleGenerativeAI } = require('@google/generative-ai');
const { env } = require('../../../config/env');
const logger = require('../../../lib/logger');

let genAI = null;

const DEFAULT_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
];

function getModelCandidates() {
  return [...new Set([env.GEMINI_MODEL, ...DEFAULT_MODELS].filter(Boolean))];
}

function getClient() {
  if (!genAI) {
    if (!env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not set in .env');
    genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  }
  return genAI;
}

async function generate({ systemPrompt, userPrompt, maxTokens = 800, jsonMode = false }) {
  const client = getClient();
  const prompt = `${systemPrompt}\n\n---\n\n${userPrompt}`;
  let lastError = null;

  for (const modelName of getModelCandidates()) {
    const model = client.getGenerativeModel({
      model: modelName,
      generationConfig: { 
        maxOutputTokens: maxTokens, 
        temperature: 0.7,
        ...(jsonMode && { responseMimeType: 'application/json' })
      },
    });

    try {
      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text().trim();
      const tokensUsed =
        response.usageMetadata?.totalTokenCount || Math.ceil((prompt + text).length / 4);

      logger.debug('Gemini generate success', { tokensUsed, model: modelName });
      return { text, tokensUsed, provider: 'gemini', model: modelName };
    } catch (err) {
      lastError = err;
      const isMissingModel = String(err.message || '').includes('404') || String(err.message || '').includes('not found');
      if (!isMissingModel) break;
      logger.warn(`Gemini model ${modelName} unavailable, trying next Gemini model`, { message: err.message });
    }
  }

  logger.error('Gemini generate failed', { message: lastError?.message });
  throw lastError;
}

module.exports = {
  name: 'gemini',
  isConfigured: () => Boolean(env.GEMINI_API_KEY),
  generate,
};
