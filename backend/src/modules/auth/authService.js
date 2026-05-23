const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

async function register({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '7d' });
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
  const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  return { user: { id: user._id.toString(), name: user.name, email: user.email }, token };
}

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

  const user = await User.findById(payload.id);
  if (!user) {
    const err = new Error('User not found');
    err.status = 401;
    throw err;
  }

  return { id: user._id.toString(), name: user.name, email: user.email };
}

module.exports = { register, login, getCurrentUserFromAuthHeader };
