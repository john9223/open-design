/**
 * Configuration for multi-agent orchestration system
 */

export const config = {
  // Intent Agent Configuration
  intentAgent: {
    timeout: 5000,
    retries: 3,
  },

  // Planner Agent Configuration
  plannerAgent: {
    timeout: 5000,
    retries: 3,
  },

  // MCP Server Configuration
  mcpServer: {
    host: process.env.MCP_SERVER_HOST || 'localhost',
    port: process.env.MCP_SERVER_PORT || 3001,
    protocol: process.env.MCP_SERVER_PROTOCOL || 'http',
    timeout: 30000,
    retries: 3,
  },

  // Workflow Configuration
  workflow: {
    maxParallelExecutions: 10,
    requestTimeout: 60000,
    enableLogging: true,
  },

  // Cache Configuration
  cache: {
    enabled: true,
    ttl: 3600, // 1 hour
  },
}

export default config
