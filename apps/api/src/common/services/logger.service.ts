/* eslint-disable @typescript-eslint/no-unsafe-call */

import { Injectable, LoggerService } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { EnvVars } from '../../config/env';

@Injectable()
export class CustomLoggerService implements LoggerService {
  private logger: winston.Logger;
  private context?: string;

  constructor(private configService: ConfigService<EnvVars>) {
    this.createLogger();
  }

  private createLogger(): void {
    const logLevel = this.configService.get('LOG_LEVEL') || 'info';
    const logFormat = this.configService.get('LOG_FORMAT') || 'json';
    const nodeEnv = this.configService.get('NODE_ENV');

    // Custom format for structured logging
    const customFormat = winston.format.combine(
      winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss.SSS',
      }),
      winston.format.errors({ stack: true }),
      winston.format.json(),
      winston.format.printf(
        ({ timestamp, level, message, context, trace, ...meta }) => {
          const logEntry = {
            timestamp: String(timestamp),
            level: String(level),
            message: String(message),
            context: String(context || this.context),
            ...(trace && { trace: String(trace) }),
            ...meta,
          };
          return JSON.stringify(logEntry);
        },
      ),
    );

    // Pretty format for development
    const prettyFormat = winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss.SSS',
      }),
      winston.format.printf(
        ({ timestamp, level, message, context, ...meta }) => {
          const ctx = String(context || this.context);
          const metaStr = Object.keys(meta).length
            ? JSON.stringify(meta, null, 2)
            : '';
          return `${String(timestamp)} [${String(level)}] ${ctx ? `[${ctx}] ` : ''}${String(message)} ${metaStr}`;
        },
      ),
    );

    const transports: winston.transport[] = [];

    // Console transport
    transports.push(
      new winston.transports.Console({
        format: logFormat === 'pretty' ? prettyFormat : customFormat,
      }),
    );

    // File transports for production
    if (nodeEnv === 'production') {
      // Error logs
      transports.push(
        new DailyRotateFile({
          filename: 'logs/error-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          level: 'error',
          format: customFormat,
          maxSize: '20m',
          maxFiles: '14d',
          zippedArchive: true,
        }),
      );

      // Combined logs
      transports.push(
        new DailyRotateFile({
          filename: 'logs/combined-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          format: customFormat,
          maxSize: '20m',
          maxFiles: '14d',
          zippedArchive: true,
        }),
      );

      // Access logs
      transports.push(
        new DailyRotateFile({
          filename: 'logs/access-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          level: 'http',
          format: customFormat,
          maxSize: '20m',
          maxFiles: '30d',
          zippedArchive: true,
        }),
      );
    }

    this.logger = winston.createLogger({
      level: logLevel,
      format: customFormat,
      transports,
      exitOnError: false,
    });

    // Handle uncaught exceptions and rejections
    this.logger.exceptions.handle(
      new winston.transports.File({ filename: 'logs/exceptions.log' }),
    );

    this.logger.rejections.handle(
      new winston.transports.File({ filename: 'logs/rejections.log' }),
    );
  }

  setContext(context: string): void {
    this.context = context;
  }

  log(message: any, context?: string): void {
    this.logger.info(String(message), { context: context || this.context });
  }

  error(message: any, trace?: string, context?: string): void {
    this.logger.error(String(message), {
      context: context || this.context,
      trace,
    });
  }

  warn(message: any, context?: string): void {
    this.logger.warn(String(message), { context: context || this.context });
  }

  debug(message: any, context?: string): void {
    this.logger.debug(String(message), { context: context || this.context });
  }

  verbose(message: any, context?: string): void {
    this.logger.verbose(String(message), { context: context || this.context });
  }

  // Custom methods for structured logging
  logWithMetadata(
    level: string,
    message: string,
    metadata: Record<string, any>,
    context?: string,
  ): void {
    this.logger.log(level, message, {
      context: context || this.context,
      ...metadata,
    });
  }

  logRequest(req: any, res: any, responseTime: number): void {
    this.logger.http('HTTP Request', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      responseTime,
      userAgent: req.get ? req.get('User-Agent') : req.headers?.['user-agent'],
      ip: req.ip,
      context: 'HTTP',
    });
  }

  logError(
    error: Error,
    context?: string,
    metadata?: Record<string, any>,
  ): void {
    this.logger.error(error.message, {
      context: context || this.context,
      stack: error.stack,
      name: error.name,
      ...metadata,
    });
  }

  logMetric(
    metricName: string,
    value: number,
    labels?: Record<string, string>,
  ): void {
    this.logger.info('Metric', {
      context: 'METRICS',
      metricName,
      value,
      labels,
    });
  }
}
