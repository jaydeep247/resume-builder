const rateLimit = require('express-rate-limit');
const { RedisStore } = require('rate-limit-redis');
const { redis } = require('../config/redis');
const { isRedisReady } = require('../lib/cache');
const logger = require('../lib/logger');

/**
 * Create a rate limiter with Redis store (falls back to in-memory if Redis is down).
 *
 * @param {object} options
 * @param {number} options.windowMs   - Time window in milliseconds (default: 15 min)
 * @param {number} options.max        - Max requests per window (default: 100)
 * @param {string} options.message    - Error message on limit exceeded
 * @param {string} options.keyPrefix  - Redis key prefix for this limiter
 */
function createRateLimiter({
  windowMs = 15 * 60 * 1000,
  max = 100,
  message = 'Too many requests, please try again later.',
  keyPrefix = 'rl:general:',
} = {}) {
  const config = {
    windowMs,
    max,
    message: { error: message },
    standardHeaders: true,  // Return rate limit info in `RateLimit-*` headers
    legacyHeaders: false,   // Disable `X-RateLimit-*` headers
    handler: (req, res) => {
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        path: req.originalUrl,
        keyPrefix,
      });
      res.status(429).json({ error: message });
    },
  };

  // Use Redis store when available, otherwise fall back to built-in memory store
  if (isRedisReady()) {
    config.store = new RedisStore({
      sendCommand: (...args) => redis.call(...args),
      prefix: keyPrefix,
    });
    logger.info('Rate limiter initialized with Redis store', { keyPrefix });
  } else {
    logger.warn('Rate limiter using in-memory store (Redis unavailable)', { keyPrefix });
  }

  return rateLimit(config);
}

/**
 * Global API rate limiter: 100 requests per 15 minutes per IP.
 */
const globalLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.',
  keyPrefix: 'rl:global:',
});

/**
 * Strict auth rate limiter: 10 attempts per 15 minutes per IP.
 * Applied to login/register endpoints to prevent brute-force.
 */
const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many authentication attempts, please try again in 15 minutes.',
  keyPrefix: 'rl:auth:',
});

module.exports = { createRateLimiter, globalLimiter, authLimiter };
