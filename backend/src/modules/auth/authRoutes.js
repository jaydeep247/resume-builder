const express = require("express");
const router = express.Router();
const { register, login, logout, me } = require("./authController");
const { requireAuth } = require("../../middlewares/requireAuth");
const { authLimiter } = require("../../middlewares/rateLimiter");

// Public routes — rate limited to prevent brute-force
router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);

// Protected routes
router.post("/logout", requireAuth, logout);
router.get("/me", requireAuth, me);

module.exports = router;
