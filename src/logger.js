import { appendFileSync } from "node:fs";

export function log(level, message, details = {}) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...details,
  };

  const logLine = JSON.stringify(logEntry);

  console.log(logLine);
  appendFileSync("application.log", `${logLine}\n`);
}