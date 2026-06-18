const { redis } = require('../config/redis');
const logger = require('./logger');

/**
 * Check if Redis is connected and responsive.
 */
function isRedisReady() {
  return redis.status === 'ready';
}

/**
 * Get-or-set cache pattern with graceful fallback.
 * If Redis is down, silently falls through to the provided function.
 *
 * @param {string} key   - Redis key
 * @param {number} ttl   - Time-to-live in seconds
 * @param {Function} fn  - Async function to call on cache miss
 * @returns {Promise<*>} - Cached or freshly-fetched data
 */
async function cached(key, ttl, fn) {
  // Try reading from cache
  if (isRedisReady()) {
    try {
      const hit = await redis.get(key);
      if (hit) {
        logger.debug('Cache HIT', { key });
        return JSON.parse(hit);
      }
      logger.debug('Cache MISS', { key });
    } catch (err) {
      logger.error('Redis read error, falling back to DB', { key, message: err.message });
    }
  }

  // Cache miss or Redis down — call the original function
  const result = await fn();

  // Write result to cache (non-blocking, fire-and-forget)
  if (isRedisReady()) {
    redis.set(key, JSON.stringify(result), 'EX', ttl).catch((err) => {
      logger.error('Redis write error', { key, message: err.message });
    });
  }

  return result;
}

/**
 * Invalidate a single cache key.
 * @param {string} key
 */
async function invalidate(key) {
  if (!isRedisReady()) return;
  try {
    await redis.del(key);
    logger.debug('Cache invalidated', { key });
  } catch (err) {
    logger.error('Redis invalidate error', { key, message: err.message });
  }
}

/**
 * Invalidate all keys matching a pattern (e.g., "cache:templates*").
 * Uses SCAN to avoid blocking Redis.
 * @param {string} pattern - Glob-style pattern
 */
async function invalidatePattern(pattern) {
  if (!isRedisReady()) return;
  try {
    const stream = redis.scanStream({ match: pattern, count: 100 });
    stream.on('data', (keys) => {
      if (keys.length) {
        const pipeline = redis.pipeline();
        keys.forEach((key) => pipeline.del(key));
        pipeline.exec();
      }
    });
  } catch (err) {
    logger.error('Redis pattern invalidate error', { pattern, message: err.message });
  }
}

module.exports = { cached, invalidate, invalidatePattern, isRedisReady };
