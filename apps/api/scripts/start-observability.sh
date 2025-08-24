#!/bin/bash

# Billiq API Observability Stack Startup Script
# This script starts the complete observability stack for the Billiq NestJS API

set -e

echo "🚀 Starting Billiq API Observability Stack..."

# Prepare environment
echo "🔧 Preparing environment..."
./scripts/prepare-observability.sh

# Start the observability stack
echo "🐳 Starting Docker containers..."
docker-compose -f docker-compose.observability.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check service health
echo "🏥 Checking service health..."

# Check Prometheus
if curl -f http://localhost:9090/-/healthy > /dev/null 2>&1; then
    echo "✅ Prometheus is healthy"
else
    echo "❌ Prometheus is not responding"
fi

# Check Grafana
if curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "✅ Grafana is healthy"
else
    echo "❌ Grafana is not responding"
fi

# Check Loki
if curl -f http://localhost:3100/ready > /dev/null 2>&1; then
    echo "✅ Loki is healthy"
else
    echo "❌ Loki is not responding"
fi

# Check AlertManager
if curl -f http://localhost:9093/-/healthy > /dev/null 2>&1; then
    echo "✅ AlertManager is healthy"
else
    echo "❌ AlertManager is not responding"
fi

echo ""
echo "🎉 Observability stack is running!"
echo ""
echo "📊 Access URLs:"
echo "   Grafana:      http://localhost:3000 (admin/admin123)"
echo "   Prometheus:   http://localhost:9090"
echo "   AlertManager: http://localhost:9093"
echo "   Loki:         http://localhost:3100"
echo ""
echo "📈 Metrics endpoints:"
echo "   API Metrics:  http://localhost:3001/metrics"
echo "   Node Metrics: http://localhost:9100/metrics"
echo "   cAdvisor:     http://localhost:8080/metrics"
echo ""
echo "🔍 To view logs: docker-compose -f docker-compose.observability.yml logs -f"
echo "🛑 To stop: ./scripts/stop-observability.sh"