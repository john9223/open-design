# Multi-Agent Orchestration Backend

This backend implements a multi-agent architecture for Open Design artifact generation:

## Architecture

```
┌─────────────────┐
│  Frontend (UI)  │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│   API Endpoint              │
│   /process-prompt           │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  1. Intent Agent            │
│  - Analyzes user prompt     │
│  - Detects artifact type    │
│  - Identifies domain        │
│  - Extracts requirements    │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  2. Planner Agent           │
│  - Selects skill            │
│  - Selects template         │
│  - Selects design system    │
│  - Maps craft plugins       │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  3. MCP Orchestrator        │
│  - Prepares execution plan  │
│  - Communicates with daemon │
│  - Returns workflow status  │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Open Design Daemon         │
│  (MCP Server)               │
└─────────────────────────────┘
```

## Installation

```bash
npm install
```

## Running

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server runs on `http://localhost:5000` by default.

## API Endpoints

### POST /process-prompt
Main endpoint for artifact generation workflow.

**Request:**
```json
{
  "prompt": "Create a financial dashboard for investment tracking"
}
```

**Response:**
```json
{
  "status": "success",
  "workflow": {
    "intent": {
      "artifact_type": "dashboard",
      "artifact_category": "PROTOTYPE",
      "domain": "finance",
      "requirements": ["responsive-design", "data-visualization"],
      "target_audience": ["stakeholders"],
      "confidence": 0.85
    },
    "plan": {
      "skill": "analytics-dashboard",
      "template": "finance-dashboard",
      "system": "corporate-finance-system",
      "crafts": ["dashboard-ux-craft", "accessibility-craft", "data-visualization-craft"]
    },
    "mcp_execution": {
      "status": "executing",
      "workflow_id": "wf-1234567890-abc123",
      "message": "Artifact generation queued on MCP Server"
    }
  }
}
```

### POST /workflow-status
Check the status of a workflow.

**Request:**
```json
{
  "workflowId": "wf-1234567890-abc123"
}
```

**Response:**
```json
{
  "workflowId": "wf-1234567890-abc123",
  "status": "processing",
  "progress": 50,
  "message": "Artifact generation in progress"
}
```

## Agent Details

### Intent Agent
Analyzes the user prompt to determine:
- **Artifact Type**: dashboard, web-prototype, ecommerce-store, mobile-app, etc.
- **Domain**: finance, healthcare, ecommerce, saas, education, marketing, etc.
- **Requirements**: responsive-design, mobile-responsive, data-visualization, etc.
- **Target Audience**: end-users, stakeholders, internal-team, general-public

Supported artifact types:
- **Prototypes**: dashboard, analytics-dashboard, admin-panel, web-prototype, mobile-app, saas-landing, ecommerce-store, portfolio-site, blog-layout
- **Presentations**: investor-pitch, startup-deck, sales-deck, product-launch-deck, weekly-update
- **Images**: hero-image, banner-design, social-post, social-carousel, marketing-image, poster-design
- **Videos**: video-hyperframes, promo-video, social-video
- **Design Systems**: design-md, style-guide, color-system, typography-system, component-system

### Planner Agent
Based on intent analysis, selects:
- **Skill**: The most appropriate Open Design skill
- **Template**: Pre-built template matching the artifact type
- **Design System**: Domain-specific design system
- **Craft Plugins**: Quality improvement plugins (accessibility, mobile UX, data visualization, etc.)

### MCP Orchestrator
Prepares and sends the execution plan to the Open Design MCP Server daemon.
- Formats the payload for MCP consumption
- Manages communication with the daemon
- Returns workflow ID and status
- Provides status tracking

## Environment Variables

```bash
# MCP Server Configuration
MCP_SERVER_HOST=localhost
MCP_SERVER_PORT=3001
MCP_SERVER_PROTOCOL=http

# Server Configuration
PORT=5000
NODE_ENV=development
```

## Example Workflows

### Financial Dashboard
```
Prompt: "Create a financial dashboard for investment tracking"

Intent:
  - Artifact Type: dashboard
  - Domain: finance
  - Requirements: data-visualization, real-time-updates

Plan:
  - Skill: analytics-dashboard
  - Template: finance-dashboard
  - System: corporate-finance-system
  - Crafts: dashboard-ux-craft, data-visualization-craft, accessibility-craft
```

### Healthcare Portal
```
Prompt: "Build a patient management portal for healthcare facilities"

Intent:
  - Artifact Type: admin-panel
  - Domain: healthcare
  - Requirements: accessibility-compliance, mobile-responsive

Plan:
  - Skill: admin-panel
  - Template: admin-dashboard-template
  - System: healthcare-clean-ui
  - Crafts: accessibility-craft, mobile-ux-craft, data-visualization-craft
```

### E-commerce Store
```
Prompt: "Design an online store for selling handmade products"

Intent:
  - Artifact Type: ecommerce-store
  - Domain: ecommerce
  - Requirements: mobile-responsive, conversion-optimized

Plan:
  - Skill: ecommerce-store
  - Template: ecommerce-template
  - System: ecommerce-ui-system
  - Crafts: conversion-optimization-craft, mobile-ux-craft, accessibility-craft
```

## Integration with Open Design

This backend integrates with:
- **Open Design Daemon**: Multi-agent execution engine
- **MCP Server**: Model Context Protocol server for artifact generation
- **Design Systems**: Pre-built design systems for different domains
- **Skills**: Specialized generation capabilities
- **Templates**: Pre-configured artifact templates
- **Craft Plugins**: Quality enhancement modules

## Troubleshooting

### MCP Server Connection Issues
Ensure the MCP daemon is running on the configured host and port.

```bash
# Check if daemon is running
curl http://localhost:3001/health
```

### Agent Timeouts
Increase timeout values in `config.js` if agents need more processing time.

### Workflow Not Processing
Check the server logs for error messages:
```bash
npm run dev  # Shows detailed logs
```
