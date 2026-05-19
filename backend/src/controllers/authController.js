const authService = require("../services/authService");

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

module.exports = { register, login };
