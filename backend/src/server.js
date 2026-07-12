require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./modules/auth/authRoutes');
const resumeRoutes = require('./modules/resume/resumeRoutes');
const templateRoutes = require('./modules/template/templateRoutes');
const aiRoutes = require('./modules/ai/aiRoutes');
const db = require('./config/db');
const { connectRedis } = require('./config/redis');
const { bootstrapDatabase } = require('./config/bootstrap');
const logger = require('./lib/logger');
const { env } = require('./config/env');
const { globalLimiter } = require('./middlewares/rateLimiter');

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger.request);

// Global rate limiter — 100 requests per 15 minutes per IP
app.use('/api', globalLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'backend',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.use((err, req, res, next) => {
  logger.error('Unhandled request error', {
    method: req.method,
    url: req.originalUrl,
    message: err.message,
  });
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

const PORT = env.PORT;

// Startup sequence: MongoDB → Redis → Bootstrap → Listen
db.connect()
  .then(() => connectRedis())
  .then(() => bootstrapDatabase())
  .then(() => {
    app.listen(PORT, () => {
      logger.banner([
        'NPY BACKEND STARTING - Resume API',
        `Port: ${PORT}`,
        `MongoDB: ${env.MONGODB_URI ? 'configured' : 'default local URI'}`,
        `Redis: ${env.REDIS_HOST}:${env.REDIS_PORT}`,
        `AI Provider: ${env.AI_PROVIDER || 'gemini'}`,
        `Environment: ${env.NODE_ENV}`,
        `Service: ${env.SERVICE_NAME}`,
      ]);
      logger.info(`Backend listening on http://localhost:${PORT}`);
      logger.info('Environment ready', {
        nodeEnv: env.NODE_ENV,
        port: PORT,
      });
    });
  })
  .catch((error) => {
    logger.error('Backend startup failed', {
      message: error.message,
    });
    process.exit(1);
  });

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled promise rejection', {
    reason: reason instanceof Error ? reason.message : String(reason),
  });
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught exception', {
    message: err.message,
  });
  process.exit(1);
});
