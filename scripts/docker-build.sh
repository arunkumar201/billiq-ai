#!/bin/bash

# Docker build script for BilliqAI API
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
BASE_IMAGE_NAME="billiq-api"
REGISTRY="ghcr.io/your-org" # Update with your registry
VERSION=${1:-"latest"}
BUILD_TYPE=${2:-"development"} # development or production

# Add suffix based on build type
if [ "$BUILD_TYPE" = "production" ]; then
    IMAGE_NAME="${BASE_IMAGE_NAME}-prod"
    DOCKERFILE="Dockerfile.production"
    TARGET="production"
else
    IMAGE_NAME="${BASE_IMAGE_NAME}-dev"
    DOCKERFILE="Dockerfile.dev"
    TARGET="production"
fi

echo -e "${BLUE}🐳 Building BilliqAI API Docker Image${NC}"
echo -e "${BLUE}Image: ${IMAGE_NAME}:${VERSION}${NC}"
echo -e "${BLUE}Build Type: ${BUILD_TYPE}${NC}"

echo -e "${YELLOW}📋 Pre-build checks...${NC}"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker and try again.${NC}"
    exit 1
fi

# Check if required files exist
if [ ! -f "$DOCKERFILE" ]; then
    echo -e "${RED}❌ $DOCKERFILE not found${NC}"
    exit 1
fi

if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ package.json not found. Run from project root.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Pre-build checks passed${NC}"

# Build the image
echo -e "${YELLOW}🔨 Building Docker image...${NC}"

docker build \
    --file "$DOCKERFILE" \
    --target "$TARGET" \
    --tag "${IMAGE_NAME}:${VERSION}" \
    --tag "${IMAGE_NAME}:latest" \
    --build-arg NODE_ENV="$BUILD_TYPE" \
    .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Docker image built successfully!${NC}"
    
    # Show image info
    echo -e "${BLUE}📊 Image Information:${NC}"
    docker images "${IMAGE_NAME}:${VERSION}" --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}"
    
    echo -e "${GREEN}🚀 Ready to run with:${NC}"
    echo -e "${BLUE}docker run -p 3001:3001 ${IMAGE_NAME}:${VERSION}${NC}"
    
    if [ "$BUILD_TYPE" = "production" ]; then
        echo -e "${YELLOW}📦 To push to registry:${NC}"
        echo -e "${BLUE}docker tag ${IMAGE_NAME}:${VERSION} ${REGISTRY}/${IMAGE_NAME}:${VERSION}${NC}"
        echo -e "${BLUE}docker push ${REGISTRY}/${IMAGE_NAME}:${VERSION}${NC}"
    fi
else
    echo -e "${RED}❌ Docker build failed${NC}"
    exit 1
fi
