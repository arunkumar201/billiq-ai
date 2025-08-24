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

case $ACTION in
    "up"|"start")
        echo -e "${YELLOW}🚀 Starting development environment...${NC}"
        
        # Create necessary directories
        mkdir -p apps/api/logs
        mkdir -p apps/api/observability/logs
        
        # Start services
        docker-compose -f docker-compose.dev.yml up --build -d
        
        echo -e "${GREEN}✅ Development environment started!${NC}"
        echo -e "${BLUE}📊 Services:${NC}"
        docker-compose -f docker-compose.dev.yml ps
        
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
        docker-compose -f docker-compose.dev.yml down
        echo -e "${GREEN}✅ Development environment stopped${NC}"
        ;;
        
    "restart")
        echo -e "${YELLOW}🔄 Restarting development environment...${NC}"
        docker-compose -f docker-compose.dev.yml down
        docker-compose -f docker-compose.dev.yml up --build -d
        echo -e "${GREEN}✅ Development environment restarted${NC}"
        ;;
        
    "logs")
        SERVICE=${2:-""}
        if [ -n "$SERVICE" ]; then
            docker-compose -f docker-compose.dev.yml logs -f "$SERVICE"
        else
            docker-compose -f docker-compose.dev.yml logs -f
        fi
        ;;
        
    "clean")
        echo -e "${YELLOW}🧹 Cleaning up development environment...${NC}"
        docker-compose -f docker-compose.dev.yml down -v --remove-orphans
        docker system prune -f
        echo -e "${GREEN}✅ Cleanup completed${NC}"
        ;;
        
    "db:migrate")
        echo -e "${YELLOW}🗄️ Running database migrations...${NC}"
        docker-compose -f docker-compose.dev.yml exec billiq-api sh -c "cd packages/database && pnpm exec npx prisma migrate dev"
        echo -e "${GREEN}✅ Database migrations completed${NC}"
        ;;
    "db:push")
        echo -e "${YELLOW}🗄️ Pushing database migrations...${NC}"
        docker-compose -f docker-compose.dev.yml exec billiq-api sh -c "cd packages/database && pnpm exec npx prisma db push"
        echo -e "${GREEN}✅ Database migrations pushed${NC}"
        ;;
        
    "db:seed")
        echo -e "${YELLOW}🌱 Seeding database...${NC}"
        docker-compose -f docker-compose.dev.yml exec billiq-api sh -c "cd packages/database && pnpm exec prisma db seed"
        echo -e "${GREEN}✅ Database seeded${NC}"
        ;;
        
    "db:studio")
        echo -e "${YELLOW}🎨 Opening Prisma Studio...${NC}"
        docker-compose -f docker-compose.dev.yml exec billiq-api sh -c "cd packages/database && pnpm exec prisma studio"
        ;;
        
    *)
        echo -e "${BLUE}Usage: $0 {up|down|restart|logs|clean|db:migrate|db:seed|db:studio}${NC}"
        echo -e "${BLUE}Commands:${NC}"
        echo -e "  up/start    - Start development environment"
        echo -e "  down/stop   - Stop development environment"
        echo -e "  restart     - Restart development environment"
        echo -e "  logs [svc]  - Show logs (optionally for specific service)"
        echo -e "  clean       - Clean up containers and volumes"
        echo -e "  db:migrate  - Run database migrations"
        echo -e "  db:seed     - Seed database with initial data"
        echo -e "  db:studio   - Open Prisma Studio"
        exit 1
        ;;
esac
