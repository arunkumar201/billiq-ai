#!/bin/bash

# Billiq API Observability Setup Script
# This script sets up the complete observability infrastructure

set -e

echo "🔧 Setting up Billiq API Observability Infrastructure..."

# Create directory structure
echo "📁 Creating directory structure..."
mkdir -p observability/{prometheus/{rules,data},grafana/{provisioning/{datasources,dashboards},dashboards,data},loki/data,promtail,alertmanager/data}
mkdir -p logs

# Set executable permissions for scripts
echo "🔐 Setting script permissions..."
chmod +x scripts/start-observability.sh
chmod +x scripts/stop-observability.sh
chmod +x scripts/setup-observability.sh

# Pull Docker images
echo "🐳 Pulling Docker images..."
docker pull prom/prometheus:v2.48.0
docker pull grafana/grafana:10.2.2
docker pull grafana/loki:2.9.2
docker pull grafana/promtail:2.9.2
docker pull prom/node-exporter:v1.7.0
docker pull gcr.io/cadvisor/cadvisor:v0.47.2
docker pull prom/alertmanager:v0.26.0

echo "✅ Observability infrastructure setup complete!"
echo ""
echo "🚀 Next steps:"
echo "1. Start the observability stack: ./scripts/start-observability.sh"
echo "2. Start your NestJS API: pnpm dev"
echo "3. Access Grafana at http://localhost:3000 (admin/admin123)"
echo "4. Import the NestJS dashboard from observability/grafana/dashboards/"
echo ""
echo "📚 Documentation:"
echo "   - Prometheus: http://localhost:9090"
echo "   - Grafana: http://localhost:3000"
echo "   - API Metrics: http://localhost:3001/metrics"