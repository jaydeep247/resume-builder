require('dotenv').config();

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 4001,
  MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || 'resume-builder',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resume-builder',
  JWT_SECRET: process.env.JWT_SECRET || 'change-this-secret',
  LOG_LEVEL: process.env.LOG_LEVEL,
  SERVICE_NAME: process.env.SERVICE_NAME || 'backend',
  REDIS_HOST: process.env.REDIS_HOST || '127.0.0.1',
  REDIS_PORT: parseInt(process.env.REDIS_PORT, 10) || 6379,
};

module.exports = { env };
