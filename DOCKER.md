# 🐳 Docker Setup Guide for BilliqAI Backend

This guide covers building and running the BilliqAI backend using Docker with optimized builds and proper Prisma configuration.

## 🚀 Quick Start

### Development Environment

```bash
# Start the complete development stack
./scripts/docker-compose-dev.sh up

# Or using docker-compose directly
docker-compose -f docker-compose.dev.yml up --build -d
```

### Production Build

```bash
# Build production image
./scripts/docker-build.sh latest production

# Or manually
docker build -f docker/api/Dockerfile.production -t billiq-api:latest .
```

## 📋 Prerequisites

- Docker Desktop or Docker Engine
- Docker Compose v2.0+
- At least 4GB RAM available for Docker
- 10GB free disk space

## 🏗️ Build Configurations

### Development Build (`docker/api/Dockerfile.dev`)
- Multi-stage build with development dependencies
- Optimized layer caching with pnpm cache mounts
- Proper Prisma client generation for Alpine Linux
- Non-root user for security
- Built-in health checks

### Production Build (`docker/api/Dockerfile.production`)
- Minimal distroless runtime image (significantly smaller and more secure)
- Production dependencies only via a dedicated prod-deps stage
- Prisma client generated during build with correct engine targets
- Security hardened (distroless, non-root)

## 🔧 Configuration

### Environment Files

- `.env.dev` - Development configuration
- `.env.example` - Template for production

### Key Environment Variables

```bash
# Database
DATABASE_URL=postgresql://user:password@postgres:5432/billiq

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_CLUSTER_ENABLED=false

# API
NODE_ENV=development
PORT=3001
HOST=0.0.0.0

# Security
CORS_ENABLED=true
HELMET_ENABLED=false
```

## 🗄️ Database & Prisma

### Prisma Configuration
- Binary targets include Linux ARM64 OpenSSL 3 for production
- Generated client path: `packages/database/generated/client`
- Supports both development and production environments

Ensure `packages/database/prisma/schema.prisma` contains:

```prisma
generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["driverAdapters"]
  binaryTargets   = ["native", "linux-musl", "linux-arm64-openssl-3.0.x"]
  output          = "../generated/client"
}
```

### Database Operations

```bash
# Run migrations
./scripts/docker-compose-dev.sh db:migrate

# Seed database
./scripts/docker-compose-dev.sh db:seed

# Open Prisma Studio
./scripts/docker-compose-dev.sh db:studio
```

## 📊 Services & Endpoints

When running the development stack:

| Service | URL | Description |
|---------|-----|-------------|
| API | http://localhost:3001/api/v1 | Main API endpoints |
| Health | http://localhost:3001/api/v1/health | Health check |
| Swagger | http://localhost:3001/docs | API documentation |
| Bull Board | http://localhost:3001/api/v1/admin/queues | Queue management |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache & queues |

## 🛠️ Development Commands

```bash
# Start services
./scripts/docker-compose-dev.sh up

# Stop services
./scripts/docker-compose-dev.sh down

# Restart services
./scripts/docker-compose-dev.sh restart

# View logs
./scripts/docker-compose-dev.sh logs
./scripts/docker-compose-dev.sh logs billiq-api

# Clean up
./scripts/docker-compose-dev.sh clean
```

## 🏭 Production Deployment

### Production Environment Setup

```bash
# Start production stack
./scripts/docker-compose-prod.sh up

# Start with observability stack
./scripts/docker-compose-prod.sh up observability

# Stop production services
./scripts/docker-compose-prod.sh down

# View production logs
./scripts/docker-compose-prod.sh logs
```

### Production Configuration

Create and configure `.env.prod`:

```bash
# Copy from example and customize
cp .env.example .env.prod

# Key production variables
NODE_ENV=production
DATABASE_URL=postgresql://user:password@postgres:5432/billiq
REDIS_HOST=redis
WEB_URL=https://billiq.ai
ALLOWED_ORIGINS=https://billiq.ai,https://www.billiq.ai
HELMET_ENABLED=true
LOG_LEVEL=warn
OBSERVABILITY_ENABLED=true
```

### Build Production Image

```bash
# Build with version tag
./scripts/docker-build.sh v1.0.0 production

# Alternatively using compose
docker compose -f docker-compose.prod.yml build --no-cache billiq-api

# Tag for registry
docker tag billiq-api-prod:v1.0.0 ghcr.io/your-org/billiq-api:v1.0.0

# Push to registry
docker push ghcr.io/your-org/billiq-api:v1.0.0
```

### Production Services & Endpoints

| Service | URL | Description |
|---------|-----|-------------|
| API | https://your-domain.com/api/v1 | Main API endpoints |
| Health | https://your-domain.com/api/v1/health | Health check |
| Metrics | https://your-domain.com/metrics | Prometheus metrics |
| Prometheus | http://localhost:9090 | Metrics collection |
| Grafana | http://localhost:3000 | Dashboards (admin/admin) |
| AlertManager | http://localhost:9093 | Alert management |

### Database Operations (Production)

```bash
# Run migrations
./scripts/docker-compose-prod.sh db:migrate

# Create database backup
./scripts/docker-compose-prod.sh backup

# Restore from backup
./scripts/docker-compose-prod.sh restore backup-file.sql

# Scale services
./scripts/docker-compose-prod.sh scale billiq-api=3
```

### Observability Stack

The production environment includes comprehensive monitoring:

- **Prometheus**: Metrics collection and alerting
- **Grafana**: Visualization dashboards
- **Loki**: Log aggregation
- **Promtail**: Log shipping
- **AlertManager**: Alert routing and notifications
- **Node Exporter**: System metrics
- **cAdvisor**: Container metrics

Enable observability:
```bash
# Start with observability profile
./scripts/docker-compose-prod.sh up observability

# View observability logs
./scripts/docker-compose-prod.sh logs prometheus grafana
```

## 🔍 Troubleshooting

### Common Issues

1. **Prisma Client/Engine Mismatch**
   - Ensure `binaryTargets` in `packages/database/prisma/schema.prisma` include `linux-arm64-openssl-3.0.x`.
   - Rebuild the image to regenerate Prisma client inside Docker:
   ```bash
   docker compose -f docker-compose.prod.yml build --no-cache billiq-api
   ```

2. **Database Connection Issues**
   ```bash
   # Check database connectivity
   docker-compose exec billiq-api sh -c "cd packages/database && pnpm exec prisma db push --skip-generate"
   ```

3. **Build Cache Issues**
   ```bash
   # Clear Docker build cache
   docker builder prune -a
   ```

4. **Permission Issues**
   ```bash
   # Fix log directory permissions
   sudo chown -R $USER:$USER apps/api/logs
   ```

### Health Checks

Production image uses a distroless base (no shell/node tooling). If you need container health checks, prefer external monitoring (Prometheus) or add a lightweight sidecar. Dev compose retains a Node-based health check.

## 📈 Performance Optimization

### Build Optimization
- Multi-stage builds reduce final image size by ~60%
- pnpm cache mounts speed up dependency installation
- Layer caching optimizes rebuild times

### Runtime Optimization
- Non-root user reduces security surface (distroless default)
- Distroless base minimizes attack surface and size

## 🔒 Security Features

- Non-root user execution (distroless `nonroot`)
- Minimal base image (Distroless Node.js 20 Debian 12)
- No shell or package manager in final image
- Security headers (configurable)

## 📝 Logs & Monitoring

Logs are available in:
- Container logs: `docker-compose logs -f docker/api`
- File logs: `./apps/api/logs/`
- Health metrics: `http://localhost:3001/api/v1/health`

## 🤝 Contributing

When making changes to Docker configuration:

1. Test both development and production builds
2. Verify Prisma client generation works
3. Check health endpoints respond correctly
4. Update this documentation if needed

## 📚 Additional Resources

- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [NestJS Docker Guide](https://docs.nestjs.com/recipes/docker)
- [Prisma Docker Guide](https://www.prisma.io/docs/guides/deployment/docker)
