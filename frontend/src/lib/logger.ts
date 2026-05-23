type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

const SEPARATOR_LENGTH = 84;

const ansi = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  blue: "\x1b[34m",
};

function timestamp() {
  return new Date().toISOString().replace("T", " ").slice(0, 19);
}

function canUseAnsi() {
  return typeof window === "undefined";
}

function colorize(level: LogLevel, value: string) {
  if (!canUseAnsi()) {
    return value;
  }

  const color =
    level === "ERROR" ? ansi.red : level === "WARN" ? ansi.yellow : level === "DEBUG" ? ansi.blue : ansi.green;

  return `${color}${value}${ansi.reset}`;
}

function serializeMeta(meta: unknown) {
  if (meta === undefined) {
    return "";
  }

  if (meta instanceof Error) {
    return ` ${meta.stack ?? meta.message}`;
  }

  if (typeof meta === "string") {
    return ` ${meta}`;
  }

  try {
    return ` ${JSON.stringify(meta)}`;
  } catch {
    return ` ${String(meta)}`;
  }
}

function serviceName() {
  return (import.meta.env.VITE_SERVICE_NAME as string | undefined) ?? "frontend";
}

function shouldPrefixService() {
  return import.meta.env.VITE_LOG_PREFIX_SERVICE !== "false";
}

function output(level: LogLevel, message: string, meta?: unknown) {
  const service = serviceName();
  const servicePrefix = shouldPrefixService() ? `${service} | ` : "";
  const line = `${servicePrefix}${timestamp()} [${service}] ${level.toLowerCase()}: ${message}${serializeMeta(meta)}`;
  return colorize(level, line);
}

export function info(message: string, meta?: unknown) {
  console.log(output("INFO", message, meta));
}

export function warn(message: string, meta?: unknown) {
  console.warn(output("WARN", message, meta));
}

export function error(message: string, meta?: unknown) {
  console.error(output("ERROR", message, meta));
}

export function debug(message: string, meta?: unknown) {
  if (import.meta.env.DEV) {
    console.debug(output("DEBUG", message, meta));
  }
}

export function separator(length = SEPARATOR_LENGTH) {
  return "=".repeat(length);
}

export function banner(lines: string[] = []) {
  const outputLines = [separator()];
  outputLines.push(...lines);
  outputLines.push(separator());

  for (const line of outputLines) {
    info(line);
  }
}
