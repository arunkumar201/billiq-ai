#!/bin/bash

# Billiq API Production Deployment Script
# This script deploys the complete production stack with observability

set -e

echo "🚀 Deploying Billiq API to Production..."

# Load environment variables
if [ -f .env.production ]; then
    echo "📄 Loading production environment variables..."
    export $(cat .env.production | grep -v '#' | xargs)
else
    echo "⚠️  Warning: .env.production file not found. Using default values."
fi

# Create necessary directories
echo "📁 Creating production directories..."
mkdir -p logs
mkdir -p observability/{prometheus/data,grafana/data,loki/data,alertmanager/data}

# Set proper permissions
echo "🔐 Setting directory permissions..."
chmod 755 logs
chmod -R 755 observability/

# Build production images
echo "🏗️  Building production Docker images..."
docker-compose -f docker-compose.production.yml build --no-cache

# Pull latest images
echo "📥 Pulling latest Docker images..."
docker-compose -f docker-compose.production.yml pull

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose -f docker-compose.production.yml down

# Start production stack
echo "🐳 Starting production stack..."
docker-compose -f docker-compose.production.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 60

# Health checks
echo "🏥 Performing health checks..."

# Check API
echo "Checking API health..."
for i in {1..30}; do
    if curl -f http://localhost:3001/health > /dev/null 2>&1; then
        echo "✅ API is healthy"
        break
    else
        echo "⏳ Waiting for API... (attempt $i/30)"
        sleep 10
    fi
    if [ $i -eq 30 ]; then
        echo "❌ API health check failed"
        exit 1
    fi
done

# Check Database
echo "Checking database health..."
if docker-compose -f docker-compose.production.yml exec -T postgres pg_isready -U ${POSTGRES_USER:-postgres} > /dev/null 2>&1; then
    echo "✅ Database is healthy"
else
    echo "❌ Database is not responding"
fi

# Check Redis
echo "Checking Redis health..."
if docker-compose -f docker-compose.production.yml exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is healthy"
else
    echo "❌ Redis is not responding"
fi

# Check Prometheus
echo "Checking Prometheus health..."
if curl -f http://localhost:9090/-/healthy > /dev/null 2>&1; then
    echo "✅ Prometheus is healthy"
else
    echo "❌ Prometheus is not responding"
fi

# Check Grafana
echo "Checking Grafana health..."
if curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "✅ Grafana is healthy"
else
    echo "❌ Grafana is not responding"
fi

# Display deployment information
echo ""
echo "🎉 Production deployment completed successfully!"
echo ""
echo "📊 Service URLs:"
echo "   API:          http://localhost:3001"
echo "   API Health:   http://localhost:3001/health"
echo "   API Metrics:  http://localhost:3001/metrics"
echo "   Grafana:      http://localhost:3000 (${GRAFANA_ADMIN_USER:-admin}/${GRAFANA_ADMIN_PASSWORD:-admin123})"
echo "   Prometheus:   http://localhost:9090"
echo "   AlertManager: http://localhost:9093"
echo ""
echo "🔍 Monitoring commands:"
echo "   View logs:    docker-compose -f docker-compose.production.yml logs -f"
echo "   View status:  docker-compose -f docker-compose.production.yml ps"
echo "   Stop stack:   docker-compose -f docker-compose.production.yml down"
echo ""
echo "📈 Next steps:"
echo "1. Import Grafana dashboards from observability/grafana/dashboards/"
echo "2. Configure alerting rules in Prometheus"
echo "3. Set up external monitoring and backup procedures"
echo "4. Configure log retention policies"