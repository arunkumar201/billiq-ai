#!/bin/bash

# Docker Compose development script for BilliqAI
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

ACTION=${1:-"up"}

echo -e "${BLUE}🐳 BilliqAI Development Environment${NC}"

# Check if .env.dev exists, if not use .env
if [ -f ".env.dev" ]; then
    ENV_FILE=".env.dev"
elif [ -f ".env" ]; then
    ENV_FILE=".env"
else
    echo -e "${YELLOW}⚠️  No environment file found. Using default values.${NC}"
    ENV_FILE=""
fi

case $ACTION in
    "up"|"start")
        echo -e "${YELLOW}🚀 Starting development environment...${NC}"
        
        mkdir -p apps/api/logs
        mkdir -p apps/api/observability/logs
        
        # Start services
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" up 
        else
            docker-compose -f docker-compose.dev.yml up 
        fi
        
        echo -e "${GREEN}✅ Development environment started!${NC}"
        echo -e "${BLUE}📊 Services:${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" ps
        else
            docker-compose -f docker-compose.dev.yml ps
        fi
        
        echo -e "${BLUE}🔗 Available endpoints:${NC}"
        echo -e "  • API: http://localhost:3001/api/v1"
        echo -e "  • Health: http://localhost:3001/api/v1/health"
        echo -e "  • Swagger: http://localhost:3001/docs"
        echo -e "  • Bull Board: http://localhost:3001/api/v1/admin/queues"
        echo -e "  • PostgreSQL: localhost:5432"
        echo -e "  • Redis: localhost:6379"
        ;;
        
    "down"|"stop")
        echo -e "${YELLOW}🛑 Stopping development environment...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" down
        else
            docker-compose -f docker-compose.dev.yml down
        fi
        echo -e "${GREEN}✅ Development environment stopped${NC}"
        ;;
        
    "restart")
        echo -e "${YELLOW}🔄 Restarting development environment...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" down
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" up --build -d
        else
            docker-compose -f docker-compose.dev.yml down
            docker-compose -f docker-compose.dev.yml up --build -d
        fi
        echo -e "${GREEN}✅ Development environment restarted${NC}"
        ;;
        
    "logs")
        SERVICE=${2:-""}
        if [ -n "$SERVICE" ]; then
            if [ -n "$ENV_FILE" ]; then
                docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" logs -f "$SERVICE"
            else
                docker-compose -f docker-compose.dev.yml logs -f "$SERVICE"
            fi
        else
            if [ -n "$ENV_FILE" ]; then
                docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" logs -f
            else
                docker-compose -f docker-compose.dev.yml logs -f
            fi
        fi
        ;;
        
    "clean")
        echo -e "${YELLOW}🧹 Cleaning up development environment...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" down -v --remove-orphans
        else
            docker-compose -f docker-compose.dev.yml down -v --remove-orphans
        fi
        docker system prune -f
        echo -e "${GREEN}✅ Cleanup completed${NC}"
        ;;
        
    "db:migrate")
        echo -e "${YELLOW}🗄️ Running database migrations...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" exec -T billiq-api-dev sh -c "cd packages/database && pnpm exec prisma migrate dev"
        else
            docker-compose -f docker-compose.dev.yml exec -T billiq-api-dev sh -c "cd packages/database && pnpm exec prisma migrate dev"
        fi
        echo -e "${GREEN}✅ Database migrations completed${NC}"
        ;;
        
    "db:push")
        echo -e "${YELLOW}🗄️ Pushing database schema...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" exec -T billiq-api-dev sh -c "cd packages/database && pnpm exec prisma db push"
        else
            docker-compose -f docker-compose.dev.yml exec -T billiq-api-dev sh -c "cd packages/database && pnpm exec prisma db push"
        fi
        echo -e "${GREEN}✅ Database schema pushed${NC}"
        ;;
        
    "db:seed")
        echo -e "${YELLOW}🌱 Seeding database...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" exec billiq-api-dev sh -c "cd packages/database && pnpm exec prisma db seed"
        else
            docker-compose -f docker-compose.dev.yml exec billiq-api-dev sh -c "cd packages/database && pnpm exec prisma db seed"
        fi
        echo -e "${GREEN}✅ Database seeded${NC}"
        ;;
        
    "db:studio")
        echo -e "${YELLOW}🎨 Opening Prisma Studio...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" exec billiq-api-dev sh -c "cd packages/database && pnpm exec prisma studio"
        else
            docker-compose -f docker-compose.dev.yml exec billiq-api-dev sh -c "cd packages/database && pnpm exec prisma studio"
        fi
        ;;
        
    "observability")
        echo -e "${YELLOW}📊 Starting observability stack...${NC}"
        docker-compose -f docker-compose.observability.yml up -d
        echo -e "${GREEN}✅ Observability stack started${NC}"
        echo -e "${BLUE}🔗 Observability endpoints:${NC}"
        echo -e "  • Grafana: http://localhost:3000"
        echo -e "  • Prometheus: http://localhost:9090"
        echo -e "  • Loki: http://localhost:3100"
        echo -e "  • AlertManager: http://localhost:9093"
        ;;
        
    "status")
        echo -e "${BLUE}📊 Development Environment Status:${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" ps
        else
            docker-compose -f docker-compose.dev.yml ps
        fi
        ;;
        
    "health")
        echo -e "${BLUE}🏥 Checking API health...${NC}"
        curl -s http://localhost:3001/api/v1/health | jq . || echo -e "${RED}❌ API is not responding${NC}"
        ;;
        
    "shell"|"bash")
        SERVICE=${2:-"billiq-api-dev"}
        echo -e "${YELLOW}🐚 Opening shell in $SERVICE container...${NC}"
        if [ -n "$ENV_FILE" ]; then
            docker-compose -f docker-compose.dev.yml --env-file "$ENV_FILE" exec "$SERVICE" sh
        else
            docker-compose -f docker-compose.dev.yml exec "$SERVICE" sh
        fi
        ;;
        
    *)
        echo -e "${BLUE}Usage: $0 {up|down|restart|logs|clean|db:migrate|db:push|db:seed|db:studio|observability|status|health|shell}${NC}"
        echo -e "${BLUE}Commands:${NC}"
        echo -e "  up/start      - Start development environment"
        echo -e "  down/stop     - Stop development environment"
        echo -e "  restart       - Restart development environment"
        echo -e "  logs [svc]    - Show logs (optionally for specific service)"
        echo -e "  clean         - Clean up containers and volumes"
        echo -e "  db:migrate    - Run database migrations"
        echo -e "  db:push       - Push database schema"
        echo -e "  db:seed       - Seed database with initial data"
        echo -e "  db:studio     - Open Prisma Studio"
        echo -e "  observability - Start observability stack"
        echo -e "  status        - Show service status"
        echo -e "  health        - Check API health"
        echo -e "  shell [svc]   - Open shell in container (default: billiq-api-dev)"
        exit 1
        ;;
esac
