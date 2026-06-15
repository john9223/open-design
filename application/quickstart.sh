#!/bin/bash
# Quick start script for the application

echo "🚀 Starting Open Design Orchestrator..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if backend directory exists
if [ ! -d "backend" ]; then
    echo "❌ Backend directory not found!"
    exit 1
fi

# Check if frontend directory exists
if [ ! -d "frontend" ]; then
    echo "❌ Frontend directory not found!"
    exit 1
fi

echo -e "${BLUE}1. Installing backend dependencies...${NC}"
cd backend
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo -e "${BLUE}2. Installing frontend dependencies...${NC}"
cd frontend
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo ""
echo -e "${BLUE}Terminal 1 - Start Backend:${NC}"
echo "  cd backend && npm run dev"
echo ""
echo -e "${BLUE}Terminal 2 - Start Frontend:${NC}"
echo "  cd frontend && npm run dev"
echo ""
echo -e "${BLUE}Terminal 3 - Start Open Design Daemon:${NC}"
echo "  cd ../open-design && pnpm --filter @open-design/daemon dev"
echo ""
echo -e "${GREEN}Then open http://localhost:3000 in your browser${NC}"
echo ""
