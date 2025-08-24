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
PROFILE=${2:-""}

echo -e "${BLUE}🚀 BilliqAI Production Environment${NC}"

case $ACTION in
    "up"|"start")
        echo -e "${YELLOW}🚀 Starting production environment...${NC}"
        
        # Create necessary directories
        mkdir -p apps/api/logs
        mkdir -p apps/api/observability/logs
        mkdir -p observability/{prometheus,grafana/provisioning,grafana/dashboards}
        
        # Check if .env.prod exists
        if [ ! -f ".env.prod" ]; then
            echo -e "${YELLOW}⚠️  .env.prod not found, copying from .env.example${NC}"
            cp .env.example .env.prod
            echo -e "${YELLOW}📝 Please update .env.prod with production values${NC}"
        fi
        
        # Start services with optional observability
        if [ "$PROFILE" = "observability" ]; then
            echo -e "${BLUE}📊 Starting with observability stack...${NC}"
            docker-compose -f docker-compose.prod.yml --profile observability up --build -d
        else
            docker-compose -f docker-compose.prod.yml up --build -d
        fi
        
        echo -e "${GREEN}✅ Production environment started!${NC}"
        echo -e "${BLUE}📊 Services:${NC}"
        docker-compose -f docker-compose.prod.yml ps
        
        echo -e "${BLUE}🔗 Available endpoints:${NC}"
        echo -e "  • API: http://localhost:3001/api/v1"
        echo -e "  • Health: http://localhost:3001/api/v1/health"
        echo -e "  • Swagger: http://localhost:3001/docs"
        echo -e "  • Bull Board: http://localhost:3001/api/v1/admin/queues"
        echo -e "  • PostgreSQL: localhost:5432"
        echo -e "  • Redis: localhost:6379"
        
        if [ "$PROFILE" = "observability" ]; then
            echo -e "${BLUE}📊 Observability endpoints:${NC}"
            echo -e "  • Prometheus: http://localhost:9090"
            echo -e "  • Grafana: http://localhost:3000 (admin/admin)"
            echo -e "  • Jaeger: http://localhost:16686"
        fi
        ;;
        
    "down"|"stop")
        echo -e "${YELLOW}🛑 Stopping production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --profile observability down
        echo -e "${GREEN}✅ Production environment stopped${NC}"
        ;;
        
    "restart")
        echo -e "${YELLOW}🔄 Restarting production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --profile observability down
        if [ "$PROFILE" = "observability" ]; then
            docker-compose -f docker-compose.prod.yml --profile observability up --build -d
        else
            docker-compose -f docker-compose.prod.yml up --build -d
        fi
        echo -e "${GREEN}✅ Production environment restarted${NC}"
        ;;
        
    "logs")
        SERVICE=${2:-""}
        if [ -n "$SERVICE" ]; then
            docker-compose -f docker-compose.prod.yml logs -f "$SERVICE"
        else
            docker-compose -f docker-compose.prod.yml logs -f
        fi
        ;;
        
    "clean")
        echo -e "${YELLOW}🧹 Cleaning up production environment...${NC}"
        docker-compose -f docker-compose.prod.yml --profile observability down -v --remove-orphans
        docker system prune -f
        echo -e "${GREEN}✅ Cleanup completed${NC}"
        ;;
        
    "db:migrate")
        echo -e "${YELLOW}🗄️ Running database migrations...${NC}"
        docker-compose -f docker-compose.prod.yml exec billiq-api sh -c "cd packages/database && pnpm exec npx prisma migrate deploy"
        echo -e "${GREEN}✅ Database migrations completed${NC}"
        ;;
        
    "db:push")
        echo -e "${YELLOW}🗄️ Pushing database schema...${NC}"
        docker-compose -f docker-compose.prod.yml exec billiq-api sh -c "cd packages/database && pnpm exec npx prisma db push"
        echo -e "${GREEN}✅ Database schema pushed${NC}"
        ;;
        
    "db:seed")
        echo -e "${YELLOW}🌱 Seeding database...${NC}"
        docker-compose -f docker-compose.prod.yml exec billiq-api sh -c "cd packages/database && pnpm exec prisma db seed"
        echo -e "${GREEN}✅ Database seeded${NC}"
        ;;
        
    "db:studio")
        echo -e "${YELLOW}🎨 Opening Prisma Studio...${NC}"
        docker-compose -f docker-compose.prod.yml exec billiq-api sh -c "cd packages/database && pnpm exec prisma studio"
        ;;
        
    "backup")
        echo -e "${YELLOW}💾 Creating database backup...${NC}"
        BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"
        docker-compose -f docker-compose.prod.yml exec postgres pg_dump -U user billiq > "./backups/$BACKUP_FILE"
        echo -e "${GREEN}✅ Database backup created: ./backups/$BACKUP_FILE${NC}"
        ;;
        
    "restore")
        BACKUP_FILE=${2:-""}
        if [ -z "$BACKUP_FILE" ]; then
            echo -e "${RED}❌ Please specify backup file: $0 restore <backup_file>${NC}"
            exit 1
        fi
        echo -e "${YELLOW}🔄 Restoring database from $BACKUP_FILE...${NC}"
        docker-compose -f docker-compose.prod.yml exec -T postgres psql -U user -d billiq < "./backups/$BACKUP_FILE"
        echo -e "${GREEN}✅ Database restored from $BACKUP_FILE${NC}"
        ;;
        
    "scale")
        REPLICAS=${2:-2}
        echo -e "${YELLOW}📈 Scaling API to $REPLICAS replicas...${NC}"
        docker-compose -f docker-compose.prod.yml up --scale billiq-api=$REPLICAS -d
        echo -e "${GREEN}✅ API scaled to $REPLICAS replicas${NC}"
        ;;
        
    *)
        echo -e "${BLUE}Usage: $0 {up|down|restart|logs|clean|db:migrate|db:push|db:seed|db:studio|backup|restore|scale} [options]${NC}"
        echo -e "${BLUE}Commands:${NC}"
        echo -e "  up [observability]  - Start production environment (optionally with observability)"
        echo -e "  down/stop           - Stop production environment"
        echo -e "  restart [observ.]   - Restart production environment"
        echo -e "  logs [service]      - Show logs (optionally for specific service)"
        echo -e "  clean               - Clean up containers and volumes"
        echo -e "  db:migrate          - Run database migrations (production)"
        echo -e "  db:push             - Push database schema"
        echo -e "  db:seed             - Seed database with initial data"
        echo -e "  db:studio           - Open Prisma Studio"
        echo -e "  backup              - Create database backup"
        echo -e "  restore <file>      - Restore database from backup"
        echo -e "  scale <replicas>    - Scale API service (default: 2)"
        echo -e ""
        echo -e "${BLUE}Examples:${NC}"
        echo -e "  $0 up observability  # Start with monitoring stack"
        echo -e "  $0 scale 3           # Scale to 3 API replicas"
        echo -e "  $0 restore backup_20231201_120000.sql"
        exit 1
        ;;
esac
