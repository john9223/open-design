import { useState } from 'react'
import axios from 'axios'
import './App.css'
import PromptForm from './components/PromptForm'
import WorkflowDisplay from './components/WorkflowDisplay'

function App() {
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmitPrompt = async (prompt) => {
    setLoading(true)
    setError('')
    setResponse(null)

    try {
      const result = await axios.post('/api/process-prompt', { prompt })
      setResponse(result.data)
    } catch (err) {
      setError(`Error: ${err.response?.data?.error || err.message}`)
      console.error('Error details:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎨 Open Design Orchestrator</h1>
        <p>Enter your artifact request to generate designs with AI-powered agents</p>
      </header>

      <main className="app-main">
        <PromptForm onSubmit={handleSubmitPrompt} loading={loading} />

        {error && (
          <div className="error-section">
            <h2>Error</h2>
            <div className="error-box">
              {error}
            </div>
          </div>
        )}

        {response && (
          <WorkflowDisplay workflow={response.workflow} />
        )}

        {loading && (
          <div className="loading-section">
            <div className="spinner"></div>
            <p>Processing your request through the multi-agent system...</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
