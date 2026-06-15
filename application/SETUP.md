# Setup Guide

## Quick Start

### Backend Setup

```bash
cd application/backend

# Install dependencies
npm install

# Start development server
npm run dev
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd application/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:3000`

## Complete System Setup

### 1. Start Open Design Daemon

From the `open-design` directory:
```bash
pnpm --filter @open-design/daemon dev
```

The MCP daemon will run on `localhost:3001` (default)

### 2. Configure Backend

Create `.env` in `application/backend`:
```bash
PORT=5000
NODE_ENV=development
MCP_SERVER_HOST=localhost
MCP_SERVER_PORT=3001
MCP_SERVER_PROTOCOL=http
```

### 3. Start Backend

```bash
cd application/backend
npm run dev
```

### 4. Start Frontend

```bash
cd application/frontend
npm run dev
```

### 5. Access the Application

Open `http://localhost:3000` in your browser

## Usage

1. Enter a prompt describing the artifact you want to create
2. Click "Submit"
3. Watch the multi-agent system process your request:
   - Intent Agent analyzes your prompt
   - Planner Agent selects appropriate resources
   - MCP Orchestrator sends to the daemon
4. View the workflow execution results
5. Track progress using the workflow ID

## Example Prompts

- "Create a financial dashboard for investment tracking"
- "Build a patient management portal for healthcare facilities"
- "Design an online store for selling handmade products"
- "Make a sales dashboard for tracking quarterly revenue"
- "Design a mobile app for task management"

## Troubleshooting

### Backend Connection Issues
Check if backend is running:
```bash
curl http://localhost:5000/health
```

### Frontend API Calls Failing
1. Verify backend is running on port 5000
2. Check CORS configuration
3. Check browser console for error details

### MCP Server Not Responding
1. Check if daemon is running: `curl http://localhost:3001/health`
2. Verify port 3001 is not blocked
3. Check daemon logs for errors

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
PORT=5001 npm run dev
```

## Architecture

```
┌─────────────────────────────────┐
│   Frontend (React + Vite)       │
│   http://localhost:3000         │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│   Backend (Node.js + Express)   │
│   http://localhost:5000         │
│                                 │
│  - Intent Agent                 │
│  - Planner Agent                │
│  - MCP Orchestrator             │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│   Open Design Daemon (MCP)      │
│   http://localhost:3001         │
└─────────────────────────────────┘
```

## Next Steps

1. Review the multi-agent architecture in `ARCHITECTURE.md`
2. Explore the agent implementations in `backend/src/agents/`
3. Customize resource mappings in `plannerAgent.js`
4. Add additional artifact types and domains as needed
5. Integrate with your design system and templates
