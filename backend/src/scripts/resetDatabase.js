require('dotenv').config();
const mongoose = require('mongoose');
const { env } = require('../config/env');
const logger = require('../lib/logger');

async function resetDatabase() {
  const uri = env.MONGODB_URI;

  try {
    logger.warn('Resetting MongoDB database', {
      uri: uri.replace(/:\/\/[^@]*@/, '://***:***@'),
      dbName: env.MONGODB_DB_NAME,
    });

    await mongoose.connect(uri, {
      dbName: env.MONGODB_DB_NAME,
      serverSelectionTimeoutMS: 5000,
    });

    await mongoose.connection.dropDatabase();
    logger.info('MongoDB database reset complete', { dbName: env.MONGODB_DB_NAME });
  } catch (error) {
    logger.error('MongoDB reset failed', {
      message: error.message,
    });
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

resetDatabase();