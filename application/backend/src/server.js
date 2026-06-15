import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { intentAgent } from './agents/intentAgent.js'
import { plannerAgent } from './agents/plannerAgent.js'
import { mcpOrchestrator } from './services/mcpOrchestrator.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(bodyParser.json())

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() })
})

app.post('/process-prompt', async (req, res) => {
  try {
    const { prompt } = req.body

    if (!prompt || prompt.trim() === '') {
      return res.status(400).json({ error: 'Prompt cannot be empty' })
    }

    console.log('📨 Received prompt:', prompt)

    // Step 1: Intent Analysis
    console.log('🔍 Step 1: Intent Analysis...')
    const intentResult = await intentAgent.analyze(prompt)
    console.log('✅ Intent Analysis Complete:', JSON.stringify(intentResult, null, 2))

    // Step 2: Planning
    console.log('📋 Step 2: Planning...')
    const planResult = await plannerAgent.plan(intentResult)
    console.log('✅ Planning Complete:', JSON.stringify(planResult, null, 2))

    // Step 3: MCP Execution
    console.log('🚀 Step 3: MCP Execution...')
    const mcpResult = await mcpOrchestrator.execute(intentResult, planResult)
    console.log('✅ MCP Execution Complete:', JSON.stringify(mcpResult, null, 2))

    // Step 4: Response
    const response = {
      status: 'success',
      workflow: {
        intent: intentResult,
        plan: planResult,
        mcp_execution: mcpResult,
      },
      message: 'Artifact generation initiated successfully',
      timestamp: new Date().toISOString(),
    }

    res.json(response)
  } catch (error) {
    console.error('❌ Error processing prompt:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
      timestamp: new Date().toISOString(),
    })
  }
})

app.post('/workflow-status', async (req, res) => {
  try {
    const { workflowId } = req.body

    if (!workflowId) {
      return res.status(400).json({ error: 'Workflow ID is required' })
    }

    // TODO: Implement workflow status tracking
    res.json({
      workflowId,
      status: 'processing',
      message: 'Workflow status checking not yet implemented',
    })
  } catch (error) {
    console.error('Error checking workflow status:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('🔴 Server Error:', err.stack)
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message,
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Backend Server running at http://localhost:${PORT}`)
  console.log(`📊 Multi-Agent Orchestration System Ready`)
  console.log(`   - Intent Agent: Active`)
  console.log(`   - Planner Agent: Active`)
  console.log(`   - MCP Server Integration: Ready\n`)
})
