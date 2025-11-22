import { Injectable, LoggerService, Scope } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

/**
 * PinoLoggerService - Drop-in replacement for CustomLoggerService
 *
 * This service wraps the Pino logger from nestjs-pino and provides
 * the same API as the old CustomLoggerService for backward compatibility.
 *
 * Features:
 * - Context-aware logging
 * - Structured logging with metadata
 * - HTTP request/response logging
 * - Error logging with stack traces
 * - Metric logging
 */
@Injectable({ scope: Scope.TRANSIENT })
export class PinoLoggerService implements LoggerService {
  private context?: string;

  constructor(private readonly logger: PinoLogger) {}

  /**
   * Set the context for all subsequent log calls
   */
  setContext(context: string): void {
    this.context = context;
    this.logger.setContext(context);
  }

  /**
   * Log an informational message
   */
  log(message: any, context?: string): void {
    const ctx = context || this.context;
    if (ctx) {
      this.logger.info({ context: ctx }, String(message));
    } else {
      this.logger.info(String(message));
    }
  }

  /**
   * Log an error message with optional stack trace
   */
  error(message: any, trace?: string, context?: string): void {
    const ctx = context || this.context;
    const logObject: any = { context: ctx };

    if (trace) {
      logObject.trace = trace;
    }

    this.logger.error(logObject, String(message));
  }

  /**
   * Log a warning message
   */
  warn(message: any, context?: string): void {
    const ctx = context || this.context;
    if (ctx) {
      this.logger.warn({ context: ctx }, String(message));
    } else {
      this.logger.warn(String(message));
    }
  }

  /**
   * Log a debug message
   */
  debug(message: any, context?: string): void {
    const ctx = context || this.context;
    if (ctx) {
      this.logger.debug({ context: ctx }, String(message));
    } else {
      this.logger.debug(String(message));
    }
  }

  /**
   * Log a verbose message (mapped to trace in Pino)
   */
  verbose(message: any, context?: string): void {
    const ctx = context || this.context;
    if (ctx) {
      this.logger.trace({ context: ctx }, String(message));
    } else {
      this.logger.trace(String(message));
    }
  }

  /**
   * Log a message with custom level and metadata
   */
  logWithMetadata(
    level: string,
    message: string,
    metadata: Record<string, any>,
    context?: string,
  ): void {
    const ctx = context || this.context;
    const logObject = {
      context: ctx,
      ...metadata,
    };

    // Map level to Pino method
    switch (level.toLowerCase()) {
      case 'error':
        this.logger.error(logObject, message);
        break;
      case 'warn':
        this.logger.warn(logObject, message);
        break;
      case 'info':
        this.logger.info(logObject, message);
        break;
      case 'debug':
        this.logger.debug(logObject, message);
        break;
      case 'verbose':
      case 'trace':
        this.logger.trace(logObject, message);
        break;
      default:
        this.logger.info(logObject, message);
    }
  }

  /**
   * Log HTTP request/response details
   */
  logRequest(req: any, res: any, responseTime: number): void {
    this.logger.info(
      {
        context: 'HTTP',
        method: req.method,
        url: req.url,
        statusCode: res.statusCode,
        responseTime,
        userAgent: req.get ? req.get('User-Agent') : req.headers?.['user-agent'],
        ip: req.ip,
      },
      `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`,
    );
  }

  /**
   * Log error with full details including stack trace
   */
  logError(error: Error, context?: string, metadata?: Record<string, any>): void {
    const ctx = context || this.context;
    this.logger.error(
      {
        context: ctx,
        stack: error.stack,
        name: error.name,
        ...metadata,
      },
      error.message,
    );
  }

  /**
   * Log metric information
   */
  logMetric(metricName: string, value: number, labels?: Record<string, string>): void {
    this.logger.info(
      {
        context: 'METRICS',
        metricName,
        value,
        labels,
      },
      'Metric',
    );
  }
}
