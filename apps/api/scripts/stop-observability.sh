#!/bin/bash

# Billiq API Observability Stack Shutdown Script
# This script stops the complete observability stack for the Billiq NestJS API

set -e

echo "🛑 Stopping Billiq API Observability Stack..."

# Stop the observability stack
docker-compose -f docker-compose.observability.yml down

echo "✅ Observability stack stopped successfully!"
echo ""
echo "💡 To remove all data volumes, run:"
echo "   docker-compose -f docker-compose.observability.yml down -v"
echo ""
echo "🔄 To restart, run:"
echo "   ./scripts/start-observability.sh"