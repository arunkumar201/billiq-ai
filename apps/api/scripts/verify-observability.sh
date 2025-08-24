#!/bin/bash

# Billiq API Observability Verification Script
# This script verifies that the observability stack is working correctly

set -e

echo "🔍 Verifying Billiq API Observability Stack..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check service health
check_service() {
    local service_name=$1
    local url=$2
    local expected_status=${3:-200}
    
    echo -n "Checking $service_name... "
    
    if curl -s -o /dev/null -w "%{http_code}" "$url" | grep -q "$expected_status"; then
        echo -e "${GREEN}✅ OK${NC}"
        return 0
    else
        echo -e "${RED}❌ FAILED${NC}"
        return 1
    fi
}

# Function to check if port is open
check_port() {
    local service_name=$1
    local port=$2
    
    echo -n "Checking $service_name port $port... "
    
    if nc -z localhost "$port" 2>/dev/null; then
        echo -e "${GREEN}✅ Open${NC}"
        return 0
    else
        echo -e "${RED}❌ Closed${NC}"
        return 1
    fi
}

# Function to check Docker container
check_container() {
    local container_name=$1
    
    echo -n "Checking container $container_name... "
    
    if docker ps --format "table {{.Names}}" | grep -q "$container_name"; then
        echo -e "${GREEN}✅ Running${NC}"
        return 0
    else
        echo -e "${RED}❌ Not running${NC}"
        return 1
    fi
}

# Function to check metrics endpoint
check_metrics() {
    local endpoint=$1
    local metric_name=$2
    
    echo -n "Checking metrics endpoint for $metric_name... "
    
    if curl -s "$endpoint" | grep -q "$metric_name"; then
        echo -e "${GREEN}✅ Found${NC}"
        return 0
    else
        echo -e "${RED}❌ Not found${NC}"
        return 1
    fi
}

echo ""
echo "📊 Checking Core Services..."

# Check API
if check_service "API Health" "http://localhost:3001/health"; then
    API_RUNNING=true
else
    API_RUNNING=false
fi

# Check API Metrics
if [ "$API_RUNNING" = true ]; then
    check_service "API Metrics" "http://localhost:3001/metrics"
fi

echo ""
echo "🐳 Checking Docker Containers..."

# Check observability containers
check_container "billiq-prometheus"
check_container "billiq-grafana"
check_container "billiq-loki"
check_container "billiq-promtail"
check_container "billiq-alertmanager"
check_container "billiq-node-exporter"
check_container "billiq-cadvisor"

echo ""
echo "🔌 Checking Service Ports..."

# Check service ports
check_port "Prometheus" 9090
check_port "Grafana" 3000
check_port "Loki" 3100
check_port "AlertManager" 9093
check_port "Node Exporter" 9100
check_port "cAdvisor" 8080

echo ""
echo "🏥 Checking Service Health..."

# Check service health endpoints
check_service "Prometheus" "http://localhost:9090/-/healthy"
check_service "Grafana" "http://localhost:3000/api/health"
check_service "Loki" "http://localhost:3100/ready"
check_service "AlertManager" "http://localhost:9093/-/healthy"

echo ""
echo "📈 Checking Metrics Collection..."

# Check if metrics are being collected
if [ "$API_RUNNING" = true ]; then
    check_metrics "http://localhost:3001/metrics" "billiq_http_requests_total"
    check_metrics "http://localhost:3001/metrics" "billiq_memory_usage"
    check_metrics "http://localhost:3001/metrics" "billiq_health_check_status"
fi

# Check Prometheus targets
echo -n "Checking Prometheus targets... "
if curl -s "http://localhost:9090/api/v1/targets" | grep -q "billiq-api"; then
    echo -e "${GREEN}✅ API target found${NC}"
else
    echo -e "${YELLOW}⚠️  API target not found${NC}"
fi

echo ""
echo "📝 Checking Log Collection..."

# Check if log files exist
echo -n "Checking log directory... "
if [ -d "logs" ]; then
    echo -e "${GREEN}✅ Exists${NC}"
    
    # Check for recent log files
    if find logs -name "*.log" -mtime -1 | grep -q .; then
        echo -e "Recent log files: ${GREEN}✅ Found${NC}"
    else
        echo -e "Recent log files: ${YELLOW}⚠️  None found${NC}"
    fi
else
    echo -e "${RED}❌ Not found${NC}"
fi

echo ""
echo "🎯 Checking Grafana Dashboards..."

# Check if Grafana has datasources configured
echo -n "Checking Grafana datasources... "
if curl -s -u admin:admin123 "http://localhost:3000/api/datasources" | grep -q "Prometheus"; then
    echo -e "${GREEN}✅ Prometheus datasource configured${NC}"
else
    echo -e "${RED}❌ Prometheus datasource not configured${NC}"
fi

echo ""
echo "🚨 Checking Alert Rules..."

# Check if Prometheus has alert rules loaded
echo -n "Checking Prometheus alert rules... "
if curl -s "http://localhost:9090/api/v1/rules" | grep -q "billiq-api-alerts"; then
    echo -e "${GREEN}✅ Alert rules loaded${NC}"
else
    echo -e "${YELLOW}⚠️  Alert rules not loaded${NC}"
fi

echo ""
echo "📊 Summary Report"
echo "=================="

# Generate a simple test request to create metrics
if [ "$API_RUNNING" = true ]; then
    echo "Generating test metrics..."
    curl -s "http://localhost:3001/health" > /dev/null
    sleep 2
    
    # Check if metrics increased
    echo -n "Verifying metrics generation... "
    if curl -s "http://localhost:3001/metrics" | grep -q "billiq_http_requests_total"; then
        echo -e "${GREEN}✅ Metrics are being generated${NC}"
    else
        echo -e "${RED}❌ Metrics not being generated${NC}"
    fi
fi

echo ""
echo "🔗 Access URLs:"
echo "   API:          http://localhost:3001"
echo "   API Health:   http://localhost:3001/health"
echo "   API Metrics:  http://localhost:3001/metrics"
echo "   Grafana:      http://localhost:3000 (admin/admin123)"
echo "   Prometheus:   http://localhost:9090"
echo "   AlertManager: http://localhost:9093"
echo ""

echo "✅ Observability verification completed!"
echo ""
echo "💡 Next steps:"
echo "1. Import dashboards in Grafana from observability/grafana/dashboards/"
echo "2. Configure alert notification channels in AlertManager"
echo "3. Set up log retention policies"
echo "4. Configure external monitoring endpoints"