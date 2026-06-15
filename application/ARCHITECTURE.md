# MULTI-AGENT ORCHESTRATION SYSTEM

## System Architecture

The application implements a sophisticated multi-agent orchestration system that converts user prompts into Open Design artifact generation workflows.

```
Frontend (React)
    ↓
POST /process-prompt
    ↓
┌─────────────────────────────────────────┐
│  Multi-Agent Orchestration System       │
│  ════════════════════════════════════  │
│                                         │
│  1. INTENT AGENT                       │
│     └─ Analyzes user prompt            │
│     └─ Identifies artifact type        │
│     └─ Detects domain                  │
│     └─ Extracts requirements           │
│                                         │
│  2. PLANNER AGENT                      │
│     └─ Selects skill                   │
│     └─ Selects template                │
│     └─ Selects design system           │
│     └─ Maps craft plugins              │
│                                         │
│  3. MCP ORCHESTRATOR                   │
│     └─ Prepares execution payload      │
│     └─ Communicates with daemon        │
│     └─ Returns workflow status         │
│                                         │
└─────────────────────────────────────────┘
    ↓
Open Design Daemon (MCP Server)
    ↓
Artifact Generation
```

## Components

### Intent Agent (`src/agents/intentAgent.js`)

**Responsibility:** Analyze user prompts and extract intent

**Input:** User prompt string

**Output:** Intent object with:
- `artifact_type`: Type of artifact (dashboard, web-prototype, etc.)
- `artifact_category`: PROTOTYPE, PRESENTATION, IMAGE, VIDEO, DESIGN_SYSTEM
- `domain`: Industry domain (finance, healthcare, ecommerce, etc.)
- `business_context`: Context from the prompt
- `target_audience`: Identified audience (end-users, stakeholders, etc.)
- `requirements`: Extracted requirements (responsive, accessibility, etc.)
- `confidence`: Confidence score (0-1)

**Supported Artifact Types:**
- **Prototypes**: dashboard, analytics-dashboard, admin-panel, web-prototype, mobile-app, saas-landing, ecommerce-store, portfolio-site, blog-layout
- **Presentations**: investor-pitch, startup-deck, sales-deck, product-launch-deck, weekly-update
- **Images**: hero-image, banner-design, social-post, social-carousel, marketing-image, poster-design
- **Videos**: video-hyperframes, promo-video, social-video
- **Design Systems**: design-md, style-guide, color-system, typography-system, component-system

**Supported Domains:**
- finance
- healthcare
- ecommerce
- saas
- education
- marketing
- hr
- logistics
- realestate
- media

### Planner Agent (`src/agents/plannerAgent.js`)

**Responsibility:** Plan artifact generation resources based on intent

**Input:** Intent object from Intent Agent

**Output:** Plan object with:
- `skill`: Open Design skill to use
- `template`: Pre-built template
- `system`: Design system for the domain
- `crafts`: Array of craft plugins for quality enhancement

**Resource Mapping:**
Each artifact type maps to:
- Recommended skills
- Compatible templates
- Domain-specific design systems
- Quality enhancement crafts

**Craft Plugins:** Include features like:
- `accessibility-craft`: WCAG compliance
- `mobile-ux-craft`: Mobile optimization
- `data-visualization-craft`: Charts and graphs
- `conversion-optimization-craft`: Engagement optimization
- `dark-mode-craft`: Theme support
- `animation-craft`: Motion design

### MCP Orchestrator Service (`src/services/mcpOrchestrator.js`)

**Responsibility:** Manage communication with Open Design MCP Server

**Input:** Intent and Plan objects

**Output:** MCP execution result with:
- `status`: Execution status
- `workflow_id`: Unique identifier for tracking
- `message`: Status message
- `artifact_path`: Path to generated artifact
- `estimated_time`: Estimated generation time

**Features:**
- Prepares execution payload for MCP Server
- Handles async communication with daemon
- Provides workflow status tracking
- Manages errors and retries

## Workflow Flow

### Step 1: User Submits Prompt
```
Frontend sends: { prompt: "Create a financial dashboard..." }
```

### Step 2: Intent Analysis
```json
{
  "artifact_type": "dashboard",
  "artifact_category": "PROTOTYPE",
  "domain": "finance",
  "requirements": ["data-visualization", "responsive-design"],
  "target_audience": ["stakeholders"],
  "confidence": 0.85
}
```

### Step 3: Planning
```json
{
  "skill": "analytics-dashboard",
  "template": "finance-dashboard",
  "system": "corporate-finance-system",
  "crafts": [
    "dashboard-ux-craft",
    "accessibility-craft",
    "data-visualization-craft"
  ]
}
```

### Step 4: MCP Execution
```json
{
  "mcp_server": {
    "host": "localhost",
    "port": 3001
  },
  "execution_payload": {
    "artifact_type": "dashboard",
    "domain": "finance",
    "skill": "analytics-dashboard",
    "template": "finance-dashboard",
    "system": "corporate-finance-system",
    "crafts": ["dashboard-ux-craft", "accessibility-craft", "data-visualization-craft"]
  },
  "mcp_response": {
    "status": "success",
    "workflow_id": "wf-1234567890-abc123",
    "estimated_time": "2-5 minutes"
  }
}
```

### Step 5: Response to Frontend
Frontend displays:
1. Intent Analysis section
2. Resource Planning section
3. MCP Execution status
4. Tracking information

## API Reference

### POST /process-prompt

Process a user prompt through the multi-agent system.

**Request:**
```bash
curl -X POST http://localhost:5000/process-prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a financial dashboard for investment tracking"}'
```

**Response (200 OK):**
```json
{
  "status": "success",
  "workflow": {
    "intent": { ... },
    "plan": { ... },
    "mcp_execution": { ... }
  },
  "message": "Artifact generation initiated successfully",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

**Error Response (400):**
```json
{
  "error": "Prompt cannot be empty"
}
```

### POST /workflow-status

Check the status of a workflow.

**Request:**
```bash
curl -X POST http://localhost:5000/workflow-status \
  -H "Content-Type: application/json" \
  -d '{"workflowId": "wf-1234567890-abc123"}'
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

### GET /health

Check server health.

**Request:**
```bash
curl http://localhost:5000/health
```

**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Integration with Open Design MCP Server

### Setup MCP Server Connection

1. **Ensure daemon is running:**
   ```bash
   # From the open-design directory
   pnpm --filter @open-design/daemon dev
   ```

2. **Configure environment variables:**
   ```bash
   MCP_SERVER_HOST=localhost
   MCP_SERVER_PORT=3001
   MCP_SERVER_PROTOCOL=http
   ```

3. **Verify connection:**
   ```bash
   curl http://localhost:3001/health
   ```

### MCP Server Integration Points

1. **Daemon**: Executes artifact generation
2. **Design Systems**: Pre-built UI frameworks
3. **Skills**: Specialized generation capabilities
4. **Templates**: Pre-configured artifact structures
5. **Crafts**: Quality enhancement modules

## Example Workflows

### Example 1: Financial Dashboard

**User Input:**
```
"I need a financial dashboard to track investment portfolios with real-time data visualization"
```

**Intent Analysis:**
```
artifact_type: dashboard
domain: finance
requirements: [responsive-design, data-visualization, real-time-updates]
```

**Planning:**
```
skill: analytics-dashboard
template: finance-dashboard
system: corporate-finance-system
crafts: [dashboard-ux-craft, data-visualization-craft, accessibility-craft]
```

### Example 2: Healthcare Patient Portal

**User Input:**
```
"Build a patient management portal with accessibility features"
```

**Intent Analysis:**
```
artifact_type: admin-panel
domain: healthcare
requirements: [accessibility-compliance, mobile-responsive, user-friendly-interface]
```

**Planning:**
```
skill: admin-panel
template: admin-dashboard-template
system: healthcare-clean-ui
crafts: [accessibility-craft, mobile-ux-craft, dark-mode-craft]
```

### Example 3: E-commerce Store

**User Input:**
```
"Create an online store for selling handmade products with mobile optimization"
```

**Intent Analysis:**
```
artifact_type: ecommerce-store
domain: ecommerce
requirements: [mobile-responsive, conversion-optimized, user-friendly-interface]
```

**Planning:**
```
skill: ecommerce-store
template: ecommerce-template
system: ecommerce-ui-system
crafts: [conversion-optimization-craft, mobile-ux-craft, accessibility-craft]
```

## Configuration

### Environment Variables

```bash
# Backend Server
PORT=5000
NODE_ENV=development

# MCP Server Configuration
MCP_SERVER_HOST=localhost
MCP_SERVER_PORT=3001
MCP_SERVER_PROTOCOL=http

# Frontend Configuration (vite.config.js)
VITE_API_BASE_URL=http://localhost:5000
```

### Agent Configuration

Edit `src/config.js` to adjust:
- Timeout values
- Retry policies
- Cache settings
- Parallel execution limits

## Deployment

### Docker Deployment

```bash
# Build backend
docker build -t open-design-backend ./backend

# Run backend
docker run -p 5000:5000 \
  -e MCP_SERVER_HOST=mcp-daemon \
  -e MCP_SERVER_PORT=3001 \
  open-design-backend
```

### Production Considerations

1. **Error Handling**: Implement comprehensive error logging
2. **Rate Limiting**: Add API rate limiting
3. **Authentication**: Add user authentication
4. **Database**: Store workflow history
5. **Caching**: Cache agent analysis for similar prompts
6. **Monitoring**: Set up workflow monitoring and alerts

## Troubleshooting

### Issue: MCP Server Connection Failed

**Solution:**
1. Check if daemon is running: `curl http://localhost:3001/health`
2. Verify port configuration
3. Check firewall settings
4. Review MCP server logs

### Issue: Intent Analysis Not Detecting Domain

**Solution:**
1. Use more specific domain keywords in prompt
2. Add domain context (e.g., "for finance", "healthcare application")
3. Check intentAgent.js domain keywords list
4. Add custom domain detection if needed

### Issue: Wrong Resources Selected

**Solution:**
1. Review resource mapping in plannerAgent.js
2. Check artifact type detection
3. Verify template availability
4. Add custom mappings for specific use cases

## Future Enhancements

1. **Machine Learning**: Improve intent detection accuracy
2. **User Feedback**: Learn from user preferences
3. **Resource Optimization**: Smart resource caching
4. **Workflow History**: Track and analyze workflows
5. **Custom Agents**: Allow custom agent registration
6. **A/B Testing**: Test different resource combinations
7. **Metrics Dashboard**: Monitor agent performance
8. **API Versioning**: Support multiple API versions

## Support

For issues or questions:
1. Check logs: `npm run dev` (shows detailed output)
2. Review documentation
3. Check Open Design GitHub issues
4. Contact the development team
