/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomBytes, randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { CustomLoggerService } from '../services/logger.service';
import { MetricsService } from '../services/metrics.service';

@Injectable()
export class MonitoringMiddleware implements NestMiddleware {
  constructor(
    private readonly logger: CustomLoggerService,
    private readonly metrics: MetricsService,
  ) {
    this.logger.setContext('MonitoringMiddleware');
  }

  use(req: Request, res: Response, next: NextFunction): void {
    const startTime = Date.now();

    // Track active connections
    this.metrics.setActiveConnections(this.getActiveConnections());

    // Add request metadata
    req['startTime'] = startTime;
    req['traceId'] = this.generateTraceId();

    // Monitor response
    res.on('finish', () => {
      const duration = Date.now() - startTime;

      // HTTP metrics are recorded by RequestLoggingInterceptor.metrics.recordHttpRequest.
      // Avoid duplicating emission here; this middleware only handles perf logging and business metrics.

      // Log performance metrics
      if (duration > 1000) {
        // Log slow requests
        this.logger.logWithMetadata('warn', 'Slow request detected', {
          method: req.method,
          url: req.url,
          duration,
          statusCode: res.statusCode,
          traceId: req['traceId'],
        });
      }

      // Record custom business metrics
      this.recordBusinessMetrics(req, res, duration);
    });

    // Monitor for request timeout
    const timeout = setTimeout(() => {
      this.logger.logWithMetadata('error', 'Request timeout', {
        method: req.method,
        url: req.url,
        duration: Date.now() - startTime,
        traceId: req['traceId'],
      });
      this.metrics.recordError('request_timeout', 'high');
    }, 30000); // 30 second timeout

    res.on('finish', () => clearTimeout(timeout));
    res.on('close', () => clearTimeout(timeout));

    next();
  }

  private recordRequestMetrics(
    req: Request,
    res: Response,
    duration: number,
  ): void {
    const route = this.extractRoute(req);
    const method = req.method;
    const statusCode = res.statusCode;

    // Record HTTP metrics
    this.metrics.recordHttpRequest(
      method,
      route,
      statusCode,
      duration,
      this.getRequestSize(req),
      this.getResponseSize(res),
    );

    // Record error metrics
    if (statusCode >= 400) {
      const severity = statusCode >= 500 ? 'critical' : 'high';
      this.metrics.recordError('http_error', severity);
    }

    // Record route-specific metrics
    const routeMetric =
      this.metrics.getCustomMetric(
        `route_${route.replace(/[^a-zA-Z0-9]/g, '_')}_requests`,
      ) ||
      this.metrics.createCounter(
        `route_${route.replace(/[^a-zA-Z0-9]/g, '_')}_requests`,
        `Requests to ${route}`,
        ['method', 'status'],
      );
    if (routeMetric && 'inc' in routeMetric) {
      routeMetric.inc({ method, status: statusCode.toString() });
    }
  }

  private recordBusinessMetrics(
    req: Request,
    _res: Response,
    _duration: number,
  ): void {
    // Record API endpoint usage
    const endpoint = this.extractEndpoint(req);
    if (endpoint) {
      const endpointMetric =
        this.metrics.getCustomMetric('api_endpoint_usage') ||
        this.metrics.createCounter('api_endpoint_usage', 'API endpoint usage', [
          'endpoint',
          'method',
        ]);
      if (endpointMetric && 'inc' in endpointMetric) {
        endpointMetric.inc({ endpoint, method: req.method });
      }
    }

    // Record user agent metrics
    const userAgent = this.extractUserAgent(req);
    if (userAgent) {
      const userAgentMetric =
        this.metrics.getCustomMetric('user_agent_requests') ||
        this.metrics.createCounter(
          'user_agent_requests',
          'Requests by user agent',
          ['user_agent'],
        );
      if (userAgentMetric && 'inc' in userAgentMetric) {
        userAgentMetric.inc({ user_agent: userAgent });
      }
    }

    // Record geographic metrics (if available)
    const country = req.headers['cf-ipcountry'] || req.headers['x-country'];
    if (country) {
      const geoMetric =
        this.metrics.getCustomMetric('requests_by_country') ||
        this.metrics.createCounter(
          'requests_by_country',
          'Requests by country',
          ['country'],
        );
      if (geoMetric && 'inc' in geoMetric) {
        geoMetric.inc({ country: country.toString() });
      }
    }
  }

  private extractRoute(req: Request): string {
    // Extract route pattern from request
    const route = req.route?.path || req.url || '/';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.normalizeRoute(route);
  }

  private normalizeRoute(route: string | undefined): string {
    // Ensure route is a string and provide fallback
    if (!route || typeof route !== 'string') {
      return '/unknown';
    }

    return route
      .replace(/\/\d+/g, '/:id')
      .replace(/\/[a-f0-9-]{36}/g, '/:uuid')
      .replace(/\/[a-f0-9]{24}/g, '/:objectId')
      .replace(/\?.*$/, ''); // Remove query parameters
  }

  private extractEndpoint(req: Request): string | null {
    const path = req.path;
    const segments = path.split('/').filter(Boolean);

    if (segments.length >= 3 && segments[0] === 'api' && segments[1] === 'v1') {
      return segments[2]; // Return the main resource (e.g., 'users', 'auth')
    }

    return null;
  }

  private extractUserAgent(req: Request): string | null {
    const userAgent = req.headers['user-agent'];
    if (!userAgent) return null;

    // Categorize user agents
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome'))
      return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    if (userAgent.includes('curl')) return 'curl';
    if (userAgent.includes('Postman')) return 'Postman';
    if (userAgent.includes('bot') || userAgent.includes('crawler'))
      return 'Bot';

    return 'Other';
  }

  private getRequestSize(req: Request): number {
    const contentLength = req.headers['content-length'];
    if (contentLength) {
      return parseInt(contentLength, 10);
    }
    return req.body ? JSON.stringify(req.body).length : 0;
  }

  private getResponseSize(res: Response): number {
    const contentLength = res.getHeader('content-length');
    if (contentLength) {
      return parseInt(contentLength.toString(), 10);
    }
    return 0;
  }

  private getActiveConnections(): number {
    // This is a simplified implementation
    // In a real application, you might track this more accurately
    return process.listenerCount('connection');
  }

  private generateTraceId(): string {
    if (typeof randomUUID === 'function') {
      return randomUUID();
    }
    return randomBytes(16).toString('hex');
  }
}
