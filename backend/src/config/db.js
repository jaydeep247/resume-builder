const mongoose = require('mongoose');
const logger = require('../lib/logger');
const { env } = require('./env');

const MONGODB_URI = env.MONGODB_URI;

async function connect() {
  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: env.MONGODB_DB_NAME,
      serverSelectionTimeoutMS: 5000,
      // useNewUrlParser/useUnifiedTopology not required in mongoose >=6
    });
    logger.info('Connected to MongoDB', {
      uri: MONGODB_URI.replace(/:\/\/[^@]*@/, '://***:***@'),
      dbName: env.MONGODB_DB_NAME,
    });
  } catch (err) {
    logger.error('MongoDB connection error', {
      message: err.message,
    });
    process.exit(1);
  }
}

module.exports = { connect };
