import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CustomLoggerService } from '../services/logger.service';
import { MetricsService } from '../services/metrics.service';

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  constructor(
    private readonly logger: CustomLoggerService,
    private readonly metrics: MetricsService,
  ) {
    this.logger.setContext('RequestLoggingInterceptor');
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const startTime = Date.now();

    const { method, url, headers, query, params } = request;
    const userAgent = headers['user-agent'] || '';
    const ip = request.ip || request.socket?.remoteAddress;
    const route = this.extractRoute(request);
    const requestSize = this.getRequestSize(request);

    // Generate trace ID for request correlation
    const traceId = this.generateTraceId();
    request['traceId'] = traceId;

    // Log request start (only in debug mode)
    this.logger.logWithMetadata('debug', `Incoming Request: ${method} ${url}`, {
      method,
      url,
      route,
      userAgent: userAgent.substring(0, 100),
      ip,
      query,
      params,
      requestSize,
      traceId,
    });

    return next.handle().pipe(
      tap({
        next: (data) => {
          const duration = Date.now() - startTime;
          const { statusCode } = response;
          const responseSize = this.getResponseSize(data);

          // Record metrics
          this.metrics.recordHttpRequest(
            method,
            route,
            statusCode,
            duration,
            requestSize,
            responseSize,
          );

          // Log successful requests
          this.logger.logWithMetadata(
            'info',
            `${method} ${route} - ${statusCode} - ${duration}ms`,
            {
              method,
              url,
              route,
              statusCode,
              duration,
              ip,
              userAgent: userAgent.substring(0, 100),
              requestSize,
              responseSize,
              traceId,
            },
          );
        },
        error: (error: any) => {
          const duration = Date.now() - startTime;
          const statusCode = Number(error?.status) || 500;

          // Record error metrics
          this.metrics.recordHttpRequest(
            method,
            route,
            statusCode,
            duration,
            requestSize,
          );
          this.metrics.recordError(
            'http_error',
            this.getErrorSeverity(statusCode),
          );

          // Log error requests
          const errorToLog =
            error instanceof Error ? error : new Error(String(error));
          this.logger.logError(errorToLog, 'RequestLoggingInterceptor', {
            method,
            url,
            route,
            statusCode,
            duration,
            ip,
            userAgent: userAgent.substring(0, 100),
            requestSize,
            traceId,
          });
        },
      }),
    );
  }

  private extractRoute(request: Request): string {
    // Extract route pattern from request
    const route = request.route?.path || request.url || '/';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.normalizeRoute(route);
  }

  private normalizeRoute(route: string): string {
    // Normalize route for metrics (replace IDs with placeholders)
    return route
      .replace(/\/\d+/g, '/:id')
      .replace(/\/[a-f0-9-]{36}/g, '/:uuid')
      .replace(/\/[a-f0-9]{24}/g, '/:objectId');
  }

  private getRequestSize(request: Request): number {
    const contentLength = request.headers['content-length'];
    if (contentLength) {
      return parseInt(contentLength, 10);
    }
    return request.body ? JSON.stringify(request.body).length : 0;
  }

  private getResponseSize(data: any): number {
    if (!data) return 0;
    return JSON.stringify(data).length;
  }

  private generateTraceId(): string {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }

  private getErrorSeverity(
    statusCode: number,
  ): 'low' | 'medium' | 'high' | 'critical' {
    if (statusCode >= 500) return 'critical';
    if (statusCode >= 400) return 'high';
    if (statusCode >= 300) return 'medium';
    return 'low';
  }
}
