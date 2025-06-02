// lib/logger.ts
import { format, transports, createLogger as winstonCreateLogger } from "winston";

const baseLogger = winstonCreateLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.splat(),
    format.metadata({ fillExcept: ["message", "level", "timestamp", "label"] }),
    format.colorize(),
    format.printf(({ level, message, label, timestamp, ...metadata }) => {
      return `${timestamp} [${label}] ${level}: ${message}${
        Object.keys(metadata).length > 0 ? `\n${JSON.stringify(metadata, null, 2)}` : ""
      }`;
    }),
  ),
  transports: [new transports.Console()],
});

export const getLogger = (label: string) => baseLogger.child({ label });
