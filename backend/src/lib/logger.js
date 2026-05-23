const winston = require('winston');
const { env } = require('../config/env');

const SERVICE_NAME = env.SERVICE_NAME || 'backend';
const IS_DEVELOPMENT = env.NODE_ENV === 'development';
const SEPARATOR_LENGTH = 84;
const PREFIX_SERVICE = process.env.LOG_PREFIX_SERVICE !== 'false';

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'cyan',
  debug: 'blue',
};

winston.addColors(colors);

function serializeMeta(meta) {
  if (meta == null || (typeof meta === 'object' && Object.keys(meta).length === 0)) {
    return '';
  }

  if (meta instanceof Error) {
    return ` ${meta.stack || meta.message}`;
  }

  if (typeof meta === 'string') {
    return ` ${meta}`;
  }

  try {
    return ` ${JSON.stringify(meta)}`;
  } catch {
    return ` ${String(meta)}`;
  }
}

function buildLine({ timestamp, level, message, ...meta }) {
  const servicePrefix = PREFIX_SERVICE ? `${SERVICE_NAME} | ` : '';
  return `${servicePrefix}${timestamp} [${SERVICE_NAME}] ${level}: ${message}${serializeMeta(meta)}`;
}

const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.printf((info) => buildLine(info)),
  winston.format.colorize({ all: true })
);

const fileFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.printf((info) => buildLine(info))
);

const baseLogger = winston.createLogger({
  level: env.LOG_LEVEL || (IS_DEVELOPMENT ? 'debug' : 'info'),
  levels,
  transports: [
    new winston.transports.Console({ format: consoleFormat }),
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: fileFormat,
    }),
    new winston.transports.File({
      filename: 'logs/all.log',
      format: fileFormat,
    }),
  ],
});

function separator(length = SEPARATOR_LENGTH) {
  return '='.repeat(length);
}

function banner(lines = []) {
  baseLogger.info(separator());
  for (const line of lines) {
    baseLogger.info(line);
  }
  baseLogger.info(separator());
}

function request(req, res, next) {
  const startedAt = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'http';
    baseLogger.log(level, `${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`);
  });

  next();
}

module.exports = {
  error: baseLogger.error.bind(baseLogger),
  warn: baseLogger.warn.bind(baseLogger),
  info: baseLogger.info.bind(baseLogger),
  http: baseLogger.http.bind(baseLogger),
  debug: baseLogger.debug.bind(baseLogger),
  log: baseLogger.log.bind(baseLogger),
  banner,
  request,
  separator,
};
