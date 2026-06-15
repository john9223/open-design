import React from 'react'
import '../styles/WorkflowDisplay.css'

function WorkflowDisplay({ workflow }) {
  const { intent, plan, mcp_execution } = workflow

  return (
    <div className="workflow-container">
      <div className="workflow-header">
        <h2>🚀 Workflow Execution</h2>
        <p className="workflow-status">✅ Successfully processed through multi-agent system</p>
      </div>

      {/* Intent Analysis */}
      <div className="workflow-section">
        <div className="section-header">
          <span className="step-badge">1</span>
          <h3>Intent Analysis</h3>
        </div>
        <div className="section-content">
          <div className="info-grid">
            <div className="info-item">
              <label>Artifact Type</label>
              <value className="badge badge-primary">{intent.artifact_type}</value>
            </div>
            <div className="info-item">
              <label>Category</label>
              <value className="badge badge-secondary">{intent.artifact_category}</value>
            </div>
            <div className="info-item">
              <label>Domain</label>
              <value className="badge badge-info">{intent.domain}</value>
            </div>
            <div className="info-item">
              <label>Confidence</label>
              <value className="badge badge-success">{(intent.confidence * 100).toFixed(0)}%</value>
            </div>
          </div>

          <div className="details-section">
            <h4>Requirements Detected</h4>
            <div className="requirement-list">
              {intent.requirements.map((req, idx) => (
                <span key={idx} className="requirement-tag">
                  ✓ {req}
                </span>
              ))}
            </div>
          </div>

          <div className="details-section">
            <h4>Target Audience</h4>
            <div className="audience-list">
              {intent.target_audience.map((audience, idx) => (
                <span key={idx} className="audience-tag">
                  👥 {audience}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Planning */}
      <div className="workflow-section">
        <div className="section-header">
          <span className="step-badge">2</span>
          <h3>Resource Planning</h3>
        </div>
        <div className="section-content">
          <div className="resource-grid">
            <div className="resource-item">
              <div className="resource-label">Skill</div>
              <div className="resource-value">{plan.skill}</div>
            </div>
            <div className="resource-item">
              <div className="resource-label">Template</div>
              <div className="resource-value">{plan.template}</div>
            </div>
            <div className="resource-item">
              <div className="resource-label">Design System</div>
              <div className="resource-value">{plan.system}</div>
            </div>
          </div>

          <div className="details-section">
            <h4>Craft Plugins Applied</h4>
            <div className="craft-list">
              {plan.crafts.map((craft, idx) => (
                <div key={idx} className="craft-item">
                  <span className="craft-icon">🎨</span>
                  <span className="craft-name">{craft}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MCP Execution */}
      <div className="workflow-section">
        <div className="section-header">
          <span className="step-badge">3</span>
          <h3>MCP Execution</h3>
        </div>
        <div className="section-content">
          <div className="execution-info">
            <div className="execution-item">
              <span className="label">Status</span>
              <span className="value status-executing">
                ⚙️ {mcp_execution.status}
              </span>
            </div>
            <div className="execution-item">
              <span className="label">Workflow ID</span>
              <code className="workflow-id">{mcp_execution.mcp_response?.workflow_id}</code>
            </div>
            <div className="execution-item">
              <span className="label">Message</span>
              <span className="value">{mcp_execution.mcp_response?.message}</span>
            </div>
            <div className="execution-item">
              <span className="label">Estimated Time</span>
              <span className="value">⏱️ {mcp_execution.mcp_response?.estimated_time}</span>
            </div>
          </div>

          <div className="server-info">
            <h4>Connected to MCP Server</h4>
            <div className="server-details">
              <span>🖥️ {mcp_execution.mcp_server.host}:{mcp_execution.mcp_server.port}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="workflow-summary">
        <div className="summary-icon">✨</div>
        <h3>Artifact Generation In Progress</h3>
        <p>Your request has been successfully processed through the multi-agent orchestration system and sent to the Open Design MCP Server for artifact generation.</p>
        <div className="summary-details">
          <strong>Next Steps:</strong>
          <ul>
            <li>The daemon will generate your artifact based on the selected skill, template, and design system</li>
            <li>Craft plugins will enhance accessibility, responsiveness, and visual quality</li>
            <li>You can track the progress using the workflow ID above</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default WorkflowDisplay
