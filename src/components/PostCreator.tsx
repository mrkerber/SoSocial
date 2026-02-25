import { useState } from 'react'
import { templates, platformLimits, generatePost } from '../utils/postGenerator'

export function PostCreator() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0].id)
  const [input, setInput] = useState('')
  const [generatedPost, setGeneratedPost] = useState('')
  const [copied, setCopied] = useState(false)

  const currentTemplate = templates.find((t) => t.id === selectedTemplate)!

  function handleGenerate() {
    if (!input.trim()) return
    setGeneratedPost(generatePost(selectedTemplate, input))
    setCopied(false)
  }

  function handleCopy() {
    if (!generatedPost) return
    navigator.clipboard.writeText(generatedPost).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleGenerate()
    }
  }

  const charCount = generatedPost.length

  return (
    <div className="post-creator">
      <header className="app-header">
        <h1>SoSocial</h1>
        <p className="tagline">Create the perfect social post in seconds</p>
      </header>

      <section className="template-section" aria-label="Post type">
        <h2>What do you want to post?</h2>
        <div className="template-grid" role="radiogroup" aria-label="Post type">
          {templates.map((template) => (
            <button
              key={template.id}
              className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
              onClick={() => {
                setSelectedTemplate(template.id)
                setGeneratedPost('')
                setCopied(false)
              }}
              aria-pressed={selectedTemplate === template.id}
            >
              <span className="template-emoji">{template.emoji}</span>
              <span className="template-label">{template.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="input-section">
        <label htmlFor="post-input" className="input-label">
          {currentTemplate.prompt}
        </label>
        <textarea
          id="post-input"
          className="post-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type here..."
          rows={3}
          aria-label={currentTemplate.prompt}
        />
        <p className="input-hint">Tip: Press Ctrl+Enter to generate</p>
        <button
          className="generate-button"
          onClick={handleGenerate}
          disabled={!input.trim()}
        >
          ✨ Generate Post
        </button>
      </section>

      {generatedPost && (
        <section className="output-section" aria-label="Generated post">
          <h2>Your Post</h2>
          <div className="generated-post" aria-live="polite">
            {generatedPost}
          </div>

          <div className="platform-limits">
            {platformLimits.map((platform) => {
              const remaining = platform.limit - charCount
              const isOver = remaining < 0
              const percentage = Math.min((charCount / platform.limit) * 100, 100)
              return (
                <div
                  key={platform.name}
                  className={`platform-badge ${isOver ? 'over-limit' : ''}`}
                  title={`${platform.name}: ${charCount}/${platform.limit} characters`}
                >
                  <span className="platform-name">{platform.name}</span>
                  <div className="char-bar">
                    <div
                      className="char-bar-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: isOver ? '#ef4444' : platform.color,
                      }}
                    />
                  </div>
                  <span className={`char-count ${isOver ? 'over' : ''}`}>
                    {isOver ? `${Math.abs(remaining)} over` : `${remaining} left`}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="action-buttons">
            <button
              className={`copy-button ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
              aria-label="Copy post to clipboard"
            >
              {copied ? '✅ Copied!' : '📋 Copy to Clipboard'}
            </button>
            <button
              className="reset-button"
              onClick={() => {
                setGeneratedPost('')
                setInput('')
                setCopied(false)
              }}
            >
              🔄 Start Over
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
