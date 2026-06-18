const Redis = require('ioredis');
const logger = require('../lib/logger');
const { env } = require('./env');

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
  lazyConnect: true, // Don't connect until explicitly called
});

redis.on('connect', () => {
  logger.info('Connected to Redis', { host: env.REDIS_HOST, port: env.REDIS_PORT });
});

redis.on('error', (err) => {
  logger.error('Redis connection error', { message: err.message });
});

redis.on('close', () => {
  logger.warn('Redis connection closed');
});

/**
 * Connect to Redis. Called from server.js during startup.
 * Non-fatal — the app will work without Redis (cache misses fall through to MongoDB).
 */
async function connectRedis() {
  try {
    await redis.connect();
    await redis.ping();
    logger.info('Redis PING successful — cache layer is active');
  } catch (err) {
    logger.warn('Redis unavailable — running without cache', { message: err.message });
  }
}

module.exports = { redis, connectRedis };
