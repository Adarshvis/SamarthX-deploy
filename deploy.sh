#!/bin/bash

# SamX Production Deployment Script
# Run this script on your production server

set -e  # Exit on any error

echo "🚀 Starting SamX Deployment..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f .env ]; then
    echo -e "${RED}❌ Error: .env file not found!${NC}"
    echo "Please create .env file with production values"
    echo "You can copy from .env.production.example"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Error: Node.js version must be 18 or higher${NC}"
    echo "Current version: $(node -v)"
    exit 1
fi

echo -e "${GREEN}✅ Node.js version check passed: $(node -v)${NC}"

# Install dependencies
echo -e "${YELLOW}📦 Installing dependencies...${NC}"
if command -v pnpm &> /dev/null; then
    pnpm install --production
else
    npm install --production
fi

echo -e "${GREEN}✅ Dependencies installed${NC}"

# Build application
echo -e "${YELLOW}🔨 Building application...${NC}"
if command -v pnpm &> /dev/null; then
    pnpm run build
else
    npm run build
fi

echo -e "${GREEN}✅ Build completed${NC}"

# Check if PM2 is installed
if command -v pm2 &> /dev/null; then
    echo -e "${YELLOW}🔄 Restarting application with PM2...${NC}"
    
    # Check if app is already running
    if pm2 list | grep -q "samx"; then
        pm2 restart samx
        echo -e "${GREEN}✅ Application restarted${NC}"
    else
        pm2 start npm --name "samx" -- start
        pm2 save
        echo -e "${GREEN}✅ Application started${NC}"
    fi
    
    echo -e "${YELLOW}📊 Application Status:${NC}"
    pm2 status samx
    
    echo -e "${YELLOW}📝 View logs with: pm2 logs samx${NC}"
else
    echo -e "${YELLOW}⚠️  PM2 not found. Starting application directly...${NC}"
    echo -e "${YELLOW}Note: Install PM2 for production: npm install -g pm2${NC}"
    npm start &
fi

echo ""
echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo ""
echo "Next steps:"
echo "1. Visit your admin dashboard: http://localhost:3000/admin"
echo "2. Create your first admin user if not already created"
echo "3. Configure site settings and upload content"
echo ""
echo "If using PM2, useful commands:"
echo "  pm2 status        - Check app status"
echo "  pm2 logs samx     - View logs"
echo "  pm2 restart samx  - Restart app"
echo ""
