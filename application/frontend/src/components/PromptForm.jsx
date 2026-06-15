import { useState } from 'react'
import '../styles/PromptForm.css'

function PromptForm({ onSubmit, loading }) {
  const [prompt, setPrompt] = useState('')
  const [characterCount, setCharacterCount] = useState(0)

  const handleChange = (e) => {
    const value = e.target.value
    setPrompt(value)
    setCharacterCount(value.length)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (prompt.trim()) {
      onSubmit(prompt)
      setPrompt('')
      setCharacterCount(0)
    }
  }

  const handleClear = () => {
    setPrompt('')
    setCharacterCount(0)
  }

  return (
    <form className="prompt-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="prompt">Your Prompt</label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={handleChange}
          placeholder="Enter your prompt here..."
          disabled={loading}
          rows={6}
          className="prompt-input"
        />
        <div className="form-footer">
          <span className="character-count">{characterCount} characters</span>
          <div className="button-group">
            <button
              type="button"
              onClick={handleClear}
              disabled={loading || !prompt.trim()}
              className="btn btn-secondary"
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="btn btn-primary"
            >
              {loading ? 'Processing...' : 'Submit'}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PromptForm
