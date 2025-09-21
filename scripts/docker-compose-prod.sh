#!/bin/bash

# Docker Compose production script for BilliqAI
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

ACTION=${1:-"up"}

echo -e "${BLUE}🐳 BilliqAI Production Environment${NC}"

# Check if .env.prod exists
if [ -f ".env.prod" ]; then
    ENV_FILE=".env.prod"
else
    echo -e "${RED}❌ Error: .env.prod file not found!${NC}"
    echo -e "${YELLOW}Please create a .env.prod file with your production environment variables.${NC}"
    exit 1
fi

case $ACTION in
    "up"|"start")
        echo -e "${YELLOW}🚀 Starting production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" up --build -d
        echo -e "${GREEN}✅ Production environment started!${NC}"
        echo -e "${BLUE}📊 Services:${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" ps
        ;;
        
    "down"|"stop")
        echo -e "${YELLOW}🛑 Stopping production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" down
        echo -e "${GREEN}✅ Production environment stopped${NC}"
        ;;
        
    "restart")
        echo -e "${YELLOW}🔄 Restarting production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" down
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" up --build -d
        echo -e "${GREEN}✅ Production environment restarted${NC}"
        ;;
        
    "logs")
        SERVICE=${2:-}
        if [ -n "$SERVICE" ]; then
            docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" logs -f "$SERVICE"
        else
            docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" logs -f
        fi
        ;;
        
    "clean")
        echo -e "${YELLOW}🧹 Cleaning up production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" down -v --remove-orphans
        docker system prune -af
        echo -e "${GREEN}✅ Cleanup completed${NC}"
        ;;
        
    "db:migrate")
        echo -e "${YELLOW}🗄️ Running database migrations for production...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" run --rm migrate
        echo -e "${GREEN}✅ Database migrations completed${NC}"
        ;;
        
    "observability")
        echo -e "${YELLOW}📊 Starting observability stack...${NC}"
        docker-compose -f docker-compose.prod.yml --profile observability up -d
        echo -e "${GREEN}✅ Observability stack started${NC}"
        ;;
        
    "status")
        echo -e "${BLUE}📊 Production Environment Status:${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" ps
        ;;
        
    "health")
        echo -e "${BLUE}🏥 Checking API health...${NC}"
        curl -s http://localhost:3001/api/v1/health | jq . || echo -e "${RED}❌ API is not responding${NC}"
        ;;
        
    "shell"|"bash")
        SERVICE=${2:-"billiq-api-prod"}
        echo -e "${YELLOW}🐚 Opening shell in $SERVICE container...${NC}"
        docker-compose -f docker-compose.prod.yml --env-file "$ENV_FILE" exec "$SERVICE" sh
        ;;
        
    *)
        echo -e "${BLUE}Usage: $0 {up|down|restart|logs|clean|db:migrate|observability|status|health|shell}${NC}"
        exit 1
        ;;
esac
