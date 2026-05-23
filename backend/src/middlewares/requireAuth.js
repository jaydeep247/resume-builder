const authService = require('../modules/auth/authService');

async function requireAuth(req, res, next) {
  try {
    const user = await authService.getCurrentUserFromAuthHeader(req.headers.authorization);
    req.user = user;
    next();
  } catch (err) {
    res.status(err.status || 401).json({ error: err.message || 'Unauthorized' });
  }
}

module.exports = { requireAuth };
