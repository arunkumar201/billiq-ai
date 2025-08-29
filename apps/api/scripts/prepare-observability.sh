#!/bin/bash

# Prepare directories and permissions for observability stack

set -e

echo "🔧 Preparing observability environment..."

# Create all necessary directories
echo "📁 Creating directories..."
mkdir -p logs
mkdir -p observability/prometheus/data
mkdir -p observability/grafana/data
mkdir -p observability/loki/data
mkdir -p observability/alertmanager/data

# Set proper permissions (for macOS/Linux)
echo "🔐 Setting permissions..."
chmod 755 logs
chmod -R 755 observability/

# Create a sample log file to ensure the directory is not empty
touch logs/.gitkeep

echo "✅ Environment prepared successfully!"
echo ""
echo "📝 Created directories:"
echo "   - logs/"
echo "   - observability/prometheus/data/"
echo "   - observability/grafana/data/"
echo "   - observability/loki/data/"
echo "   - observability/alertmanager/data/"
echo ""
echo "🚀 You can now run: ./scripts/start-observability.sh"