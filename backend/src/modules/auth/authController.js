const authService = require("./authService");

async function register(req, res) {
  try {
    const { user, token } = await authService.register(req.body);
    res.json({ user, token });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message });
  }
}

async function login(req, res) {
  try {
    const { user, token } = await authService.login(req.body);
    res.json({ user, token });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message });
  }
}

async function logout(req, res) {
  try {
    await authService.revokeToken(req.headers.authorization);
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, logout, me };
