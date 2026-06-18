const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./userModel');
const { redis } = require('../../config/redis');
const { cached, invalidate, isRedisReady } = require('../../lib/cache');
const logger = require('../../lib/logger');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';
const JWT_EXPIRY = '7d';
const JWT_EXPIRY_SECONDS = 7 * 24 * 60 * 60; // 604800 seconds

// ─── Cache Keys ─────────────────────────────────────────────────────
const CACHE_KEYS = {
  user: (userId) => `cache:user:${userId}`,
  revokedToken: (jti) => `revoked:jwt:${jti}`,
};

// ─── Auth Functions ─────────────────────────────────────────────────

async function register({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
  return { user: { id: user._id.toString(), name: user.name, email: user.email }, token };
}

async function login({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
  return { user: { id: user._id.toString(), name: user.name, email: user.email }, token };
}

// ─── Token Parsing & Verification ───────────────────────────────────

function parseBearerToken(authorizationHeader) {
  if (!authorizationHeader || typeof authorizationHeader !== 'string') {
    return null;
  }

  const [scheme, token] = authorizationHeader.split(' ');
  if (!scheme || !token || scheme.toLowerCase() !== 'bearer') {
    return null;
  }

  return token;
}

// ─── JWT Revocation (Logout) ────────────────────────────────────────

/**
 * Revoke a JWT by storing it in Redis until it naturally expires.
 * Uses the token's last 16 chars as a compact identifier (jti).
 */
async function revokeToken(authorizationHeader) {
  const token = parseBearerToken(authorizationHeader);
  if (!token) return;

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    // Calculate remaining TTL until the token's natural expiry
    const now = Math.floor(Date.now() / 1000);
    const remainingTtl = payload.exp ? payload.exp - now : JWT_EXPIRY_SECONDS;

    if (remainingTtl > 0 && isRedisReady()) {
      const jti = token.slice(-16); // Use last 16 chars as compact ID
      await redis.set(CACHE_KEYS.revokedToken(jti), '1', 'EX', remainingTtl);
      logger.info('Token revoked', { userId: payload.id, ttl: remainingTtl });
    }

    // Also invalidate user cache on logout
    if (payload.id) {
      await invalidate(CACHE_KEYS.user(payload.id));
    }
  } catch {
    // Token was already invalid/expired — nothing to revoke
    logger.debug('Attempted to revoke an already-invalid token');
  }
}

/**
 * Check if a token has been revoked.
 * @param {string} token - The raw JWT string
 * @returns {Promise<boolean>}
 */
async function isTokenRevoked(token) {
  if (!isRedisReady()) return false; // If Redis is down, allow tokens through

  try {
    const jti = token.slice(-16);
    const revoked = await redis.get(CACHE_KEYS.revokedToken(jti));
    return revoked !== null;
  } catch (err) {
    logger.error('Redis error checking token revocation', { message: err.message });
    return false; // Fail-open: allow the request if Redis is unreachable
  }
}

// ─── User Lookup with Caching ───────────────────────────────────────

async function getCurrentUserFromAuthHeader(authorizationHeader) {
  const token = parseBearerToken(authorizationHeader);
  if (!token) {
    const err = new Error('Missing or invalid authorization header');
    err.status = 401;
    throw err;
  }

  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch {
    const err = new Error('Invalid or expired token');
    err.status = 401;
    throw err;
  }

  // Check if token has been revoked (logout)
  const revoked = await isTokenRevoked(token);
  if (revoked) {
    const err = new Error('Token has been revoked');
    err.status = 401;
    throw err;
  }

  // Cache user profile for 15 minutes to avoid hitting MongoDB on every request
  return cached(CACHE_KEYS.user(payload.id), 900, async () => {
    const user = await User.findById(payload.id);
    if (!user) {
      const err = new Error('User not found');
      err.status = 401;
      throw err;
    }
    return { id: user._id.toString(), name: user.name, email: user.email };
  });
}

module.exports = {
  register,
  login,
  getCurrentUserFromAuthHeader,
  revokeToken,
  isTokenRevoked,
};
