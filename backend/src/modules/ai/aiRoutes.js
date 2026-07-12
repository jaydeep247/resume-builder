const express = require('express');
const multer = require('multer');
const router  = express.Router();

const { requireAuth }   = require('../../middlewares/requireAuth');
const { createRateLimiter } = require('../../middlewares/rateLimiter');
const {
  getTokenUsage,
  getHistoryHandler,
  getHistoryByIdHandler,
  getHistoryStatsHandler,
  deleteHistoryHandler,
  generateSummaryHandler,
  enhanceBulletHandler,
  atsCheckHandler,
  atsCheckUploadHandler,
  jobMatchHandler,
  coverLetterHandler,
  optimizeResumeHandler,
} = require('./aiController');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6 * 1024 * 1024 },
});

// Stricter rate limit for AI endpoints — 12 calls per minute per IP
const aiLimiter = createRateLimiter({
  windowMs:  60 * 1000,
  max:       12,
  message:   'Too many AI requests. Please wait a moment before trying again.',
  keyPrefix: 'rl:ai:',
});

// All AI routes require a valid JWT
router.use(requireAuth);
router.use(aiLimiter);

// ── Endpoints ────────────────────────────────────────────────────────────────
router.get('/usage',           getTokenUsage);           // token usage stats
router.get('/history',         getHistoryHandler);       // paginated history
router.get('/history/stats',   getHistoryStatsHandler);  // history analytics/stats
router.get('/history/:id',     getHistoryByIdHandler);   // single log entry detail
router.delete('/history',      deleteHistoryHandler);    // clear history

router.post('/summary',        generateSummaryHandler);  // auto-generate summary
router.post('/bullet/enhance', enhanceBulletHandler);    // enhance a single bullet
router.post('/ats-check',      atsCheckHandler);         // ATS score + audit
router.post('/ats-check/upload', upload.single('resume'), atsCheckUploadHandler);
router.post('/job-match',      jobMatchHandler);         // JD keyword match
router.post('/cover-letter',   coverLetterHandler);      // cover letter composer
router.post('/optimize',       optimizeResumeHandler);   // full resume optimizer

module.exports = router;
