import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RequestLoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const startTime = Date.now();

    const { method, url, headers, body, query, params } = request;
    const userAgent = headers['user-agent'] || '';
    const ip = request.ip || request.connection.remoteAddress;

    // Log request start (only in debug mode)
    if (process.env.LOG_LEVEL === 'debug') {
      this.logger.debug(
        `Incoming Request: ${method} ${url}`,
        JSON.stringify({
          method,
          url,
          userAgent,
          ip,
          query,
          params,
          bodySize: JSON.stringify(body || {}).length,
        }),
      );
    }

    return next.handle().pipe(
      tap({
        next: (data) => {
          const duration = Date.now() - startTime;
          const { statusCode } = response;

          // Log successful requests
          this.logger.log(`${method} ${url} - ${statusCode} - ${duration}ms`, {
            method,
            url,
            statusCode,
            duration,
            ip,
            userAgent: userAgent.substring(0, 100), // Truncate long user agents
            responseSize: JSON.stringify(data || {}).length,
          });
        },
        error: (error) => {
          const duration = Date.now() - startTime;
          const statusCode = error.status || 500;

          // Log error requests
          this.logger.error(
            `${method} ${url} - ${statusCode} - ${duration}ms - ${error.message}`,
            {
              method,
              url,
              statusCode,
              duration,
              ip,
              userAgent: userAgent.substring(0, 100),
              error: error.message,
              stack: error.stack,
            },
          );
        },
      }),
    );
  }
}
