# Billiq API Observability Stack

This document describes the comprehensive observability solution for the Billiq NestJS API, including monitoring, logging, metrics, and alerting.

## 🏗️ Architecture Overview

The observability stack consists of:

- **Winston**: Structured logging with daily rotation
- **Prometheus**: Metrics collection and storage
- **Grafana**: Visualization and dashboards
- **Loki**: Log aggregation and querying
- **Promtail**: Log shipping to Loki
- **AlertManager**: Alert handling and routing
- **Node Exporter**: System metrics
- **cAdvisor**: Container metrics

## 🚀 Quick Start

### Development Setup

1. **Setup observability infrastructure:**

   ```bash
   pnpm observability:setup
   ```

2. **Start the observability stack:**

   ```bash
   pnpm observability:start
   ```

3. **Start the API:**

   ```bash
   pnpm dev
   ```

4. **Access the dashboards:**
   - Grafana: http://localhost:3000 (admin/admin123)
   - Prometheus: http://localhost:9090
   - API Metrics: http://localhost:3001/metrics

### Production Deployment

1. **Configure environment:**

   ```bash
   cp .env.production.example .env.production
   # Edit .env.production with your values
   ```

2. **Deploy to production:**
   ```bash
   pnpm deploy:prod
   ```

## 📊 Metrics

### HTTP Metrics

- `billiq_http_requests_total`: Total HTTP requests by method, route, and status code
- `billiq_http_request_duration_seconds`: Request duration histogram
- `billiq_http_request_size_bytes`: Request size histogram
- `billiq_http_response_size_bytes`: Response size histogram

### Application Metrics

- `billiq_active_connections`: Number of active connections
- `billiq_database_connections`: Database connection pool metrics
- `billiq_redis_connections`: Redis connection metrics
- `billiq_memory_usage`: Memory usage by type (RSS, heap, etc.)
- `billiq_event_loop_lag`: Node.js event loop lag

### Business Metrics

- `billiq_queue_jobs`: Queue job counts by state
- `billiq_queue_processing_time_seconds`: Job processing time
- `billiq_cache_operations_total`: Cache hit/miss rates
- `billiq_health_check_status`: Service health status

### Error Metrics

- `billiq_errors_total`: Error counts by type and severity
- `billiq_database_errors_total`: Database error counts

## 📝 Logging

### Log Levels

- `error`: Error conditions
- `warn`: Warning conditions
- `info`: Informational messages
- `debug`: Debug-level messages
- `verbose`: Verbose debug information

### Log Format

Structured JSON logging in production:

```json
{
  "timestamp": "2024-01-15T10:30:00.123Z",
  "level": "info",
  "message": "HTTP Request completed",
  "context": "RequestLoggingInterceptor",
  "method": "GET",
  "url": "/api/v1/users",
  "statusCode": 200,
  "duration": 45,
  "traceId": "abc123def456"
}
```

### Log Files (Production)

- `logs/combined-YYYY-MM-DD.log`: All logs
- `logs/error-YYYY-MM-DD.log`: Error logs only
- `logs/access-YYYY-MM-DD.log`: HTTP access logs
- `logs/exceptions.log`: Uncaught exceptions
- `logs/rejections.log`: Unhandled promise rejections

## 🚨 Alerting

### Alert Rules

- **High Error Rate**: >10% error rate for 2 minutes
- **High Response Time**: 95th percentile >1s for 5 minutes
- **API Down**: Service unavailable for 1 minute
- **High Memory Usage**: >500MB for 5 minutes
- **Database Connection Issues**: >5 connection errors in 5 minutes
- **Queue Processing Delay**: >100 jobs waiting for 5 minutes

### Alert Channels

Configure in `observability/alertmanager/alertmanager.yml`:

- Email notifications
- Webhook integrations
- Slack/Discord notifications

## 📈 Dashboards

### NestJS API Dashboard

Import `observability/grafana/dashboards/nestjs-dashboard.json` into Grafana for:

- HTTP request metrics
- Response time percentiles
- Error rates
- Memory and CPU usage
- Database and Redis metrics
- Queue monitoring
- Health check status

### Custom Dashboards

Create custom dashboards for:

- Business metrics
- User activity
- Feature usage
- Performance trends

## 🔧 Configuration

### Environment Variables

```bash
# Observability
OBSERVABILITY_ENABLED=true
METRICS_ENABLED=true
METRICS_PORT=9091
LOG_LEVEL=info
LOG_FORMAT=json
TRACING_ENABLED=true
LOG_RETENTION_DAYS=30

# Grafana
GRAFANA_ADMIN_USER=admin
GRAFANA_ADMIN_PASSWORD=secure_password
```

### Prometheus Configuration

Edit `observability/prometheus/prometheus.yml` to:

- Add new scrape targets
- Configure retention policies
- Set up recording rules

### Grafana Provisioning

- Datasources: `observability/grafana/provisioning/datasources/`
- Dashboards: `observability/grafana/provisioning/dashboards/`

## 🐳 Docker Services

### Development Stack

```bash
docker-compose -f docker-compose.observability.yml up -d
```

Services:

- prometheus:9090
- grafana:3000
- loki:3100
- alertmanager:9093
- node-exporter:9100
- cadvisor:8080

### Production Stack

```bash
docker-compose -f docker-compose.production.yml up -d
```

Includes all observability services plus:

- API application
- PostgreSQL database
- Redis cache

## 🔍 Troubleshooting

### Common Issues

1. **Metrics not appearing in Prometheus**
   - Check API metrics endpoint: `curl http://localhost:3001/metrics`
   - Verify Prometheus configuration
   - Check network connectivity

2. **Logs not appearing in Loki**
   - Verify Promtail configuration
   - Check log file permissions
   - Ensure Loki is accessible

3. **Grafana dashboards empty**
   - Verify datasource configuration
   - Check Prometheus data retention
   - Ensure metrics are being generated

### Health Checks

```bash
# API Health
curl http://localhost:3001/health

# Prometheus Health
curl http://localhost:9090/-/healthy

# Grafana Health
curl http://localhost:3000/api/health

# Loki Health
curl http://localhost:3100/ready
```

### Log Analysis

```bash
# View API logs
docker-compose logs -f api

# View Prometheus logs
docker-compose logs -f prometheus

# View all observability logs
docker-compose -f docker-compose.observability.yml logs -f
```

## 📚 Best Practices

### Metrics

- Use consistent naming conventions
- Add appropriate labels for filtering
- Monitor both technical and business metrics
- Set up proper retention policies

### Logging

- Use structured logging (JSON)
- Include correlation IDs for tracing
- Log at appropriate levels
- Avoid logging sensitive information

### Alerting

- Set meaningful thresholds
- Avoid alert fatigue
- Include runbook links
- Test alert channels regularly

### Dashboards

- Focus on key metrics
- Use appropriate visualizations
- Include SLA/SLO indicators
- Keep dashboards maintainable

## 🔗 Useful Links

- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [Winston Documentation](https://github.com/winstonjs/winston)
- [Loki Documentation](https://grafana.com/docs/loki/)
- [NestJS Monitoring Best Practices](https://docs.nestjs.com/techniques/logger)

## 🤝 Contributing

When adding new metrics or logs:

1. Follow naming conventions
2. Add appropriate documentation
3. Update dashboards if needed
4. Test in development environment
5. Update alert rules if necessary
