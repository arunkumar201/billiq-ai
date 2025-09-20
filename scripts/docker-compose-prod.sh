#!/bin/bash

set -e

echo "🚀 Starting Billiq AI Production Environment..."

if [ ! -f ".env.prod" ]; then
    echo "❌ Error: .env.prod file not found!"
    echo "Please create .env.prod file with your production environment variables."
    exit 1
fi

docker compose -f docker-compose.prod.yml --env-file .env.prod "$@"
