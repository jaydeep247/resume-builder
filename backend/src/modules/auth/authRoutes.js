const express = require("express");
const router = express.Router();
const { register, login, me } = require("./authController");
const { requireAuth } = require("../../middlewares/requireAuth");

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, me);

module.exports = router;
