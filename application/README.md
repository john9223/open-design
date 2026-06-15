# Open Design Orchestrator - Application Layer

This directory contains the frontend and backend for the Open Design Orchestrator system.

## Directory Structure

```
application/
├── backend/                    # Backend server with multi-agent system
│   ├── src/
│   │   ├── agents/            # AI agents
│   │   │   ├── intentAgent.js    # Intent analysis agent
│   │   │   └── plannerAgent.js   # Resource planning agent
│   │   ├── services/          # Services
│   │   │   └── mcpOrchestrator.js # MCP server integration
│   │   ├── config.js          # Configuration
│   │   └── server.js          # Express server
│   ├── package.json
│   ├── README.md
│   └── .env.example
│
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── PromptForm.jsx    # User input form
│   │   │   └── WorkflowDisplay.jsx # Workflow results
│   │   ├── styles/            # CSS files
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── README.md
│   └── .env.example
│
├── ARCHITECTURE.md            # System architecture documentation
├── SETUP.md                  # Setup and quickstart guide
├── README.md                 # This file
├── quickstart.sh             # Quick start script (Linux/Mac)
└── quickstart.bat            # Quick start script (Windows)
```

## Quick Start

### Using Quickstart Script

**Linux/Mac:**
```bash
chmod +x quickstart.sh
./quickstart.sh
```

**Windows:**
```cmd
quickstart.bat
```

### Manual Setup

1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Open Design Daemon:**
   ```bash
   cd ../open-design
   pnpm --filter @open-design/daemon dev
   ```

4. **Access Application:**
   Open `http://localhost:3000` in your browser

## System Overview

### Multi-Agent Workflow

```
User Prompt
    ↓
Intent Agent (Analyzes artifact type, domain, requirements)
    ↓
Planner Agent (Selects skill, template, design system, crafts)
    ↓
MCP Orchestrator (Sends to Open Design Daemon)
    ↓
Artifact Generation
```

### Key Components

- **Intent Agent**: Analyzes user prompts to determine artifact type and domain
- **Planner Agent**: Selects appropriate resources based on intent
- **MCP Orchestrator**: Manages communication with Open Design daemon
- **Frontend UI**: Beautiful React interface for user interaction
- **Workflow Display**: Shows agent analysis and execution results

## Supported Artifact Types

- Dashboards and Analytics
- Web Prototypes
- E-commerce Stores
- Mobile Apps
- Admin Panels
- Portfolio Sites
- Presentations and Decks
- Images and Banners
- Videos
- Design Systems

## Supported Domains

- Finance
- Healthcare
- E-commerce
- SaaS
- Education
- Marketing
- HR
- Logistics
- Real Estate
- Media

## Configuration

### Environment Variables

Backend (`.env`):
```
PORT=5000
MCP_SERVER_HOST=localhost
MCP_SERVER_PORT=3001
```

Frontend (`.env.local`):
```
VITE_API_BASE_URL=http://localhost:5000
```

Copy `.env.example` files to `.env` and update as needed.

## API Endpoints

### POST /process-prompt
Main endpoint for processing user prompts through the multi-agent system.

**Request:**
```json
{
  "prompt": "Create a financial dashboard..."
}
```

**Response:**
```json
{
  "status": "success",
  "workflow": {
    "intent": { ... },
    "plan": { ... },
    "mcp_execution": { ... }
  }
}
```

### POST /workflow-status
Check workflow execution status.

### GET /health
Server health check.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) - Detailed system architecture
- [SETUP.md](SETUP.md) - Setup instructions and examples
- [backend/README.md](backend/README.md) - Backend documentation
- [frontend/README.md](frontend/README.md) - Frontend documentation

## Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify Node.js is installed: `node --version`
- Check npm dependencies: `npm install`

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check CORS configuration
- Verify API proxy in `vite.config.js`

### MCP daemon not responding
- Check if daemon is running
- Verify port 3001 is available
- Check daemon logs

## Development

### Adding New Artifact Types

Edit `src/agents/intentAgent.js`:
```javascript
ARTIFACT_TYPES = {
  // Add new type
  'my-artifact': 'my-artifact-category'
}
```

### Adding New Domains

Edit `src/agents/intentAgent.js`:
```javascript
DOMAIN_KEYWORDS = {
  'my-domain': ['keyword1', 'keyword2']
}
```

### Adding Resource Mappings

Edit `src/agents/plannerAgent.js`:
```javascript
RESOURCE_MAPPING = {
  'my-artifact': {
    skills: ['skill1'],
    templates: ['template1'],
    systems: ['system1'],
    crafts: ['craft1']
  }
}
```

## License

See LICENSE file in the root directory.

## Support

For questions or issues, refer to the documentation or contact the development team.
