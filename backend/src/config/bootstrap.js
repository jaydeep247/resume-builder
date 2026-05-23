const logger = require('../lib/logger');
const { ensureDefaultResume } = require('../modules/resume/resumeService');
const { seedTemplates } = require('../modules/template/templateService');

async function bootstrapDatabase() {
  try {
    await Promise.all([ensureDefaultResume(), seedTemplates()]);
    logger.info('Database bootstrap complete', {
      collections: ['resumes', 'templates'],
    });
  } catch (error) {
    logger.error('Database bootstrap failed', {
      message: error.message,
    });
    throw error;
  }
}

module.exports = { bootstrapDatabase };