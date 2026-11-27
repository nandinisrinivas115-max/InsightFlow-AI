
import { useState } from 'react'
import './App.css'

const API_URL = 'https://insightflow-ai-backend-lu09.onrender.com'
function App() {
  const [file, setFile] = useState(null)
  const [document, setDocument] = useState(null)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [uploading, setUploading] = useState(false)
  const [asking, setAsking] = useState(false)
  const [summarizing, setSummarizing] = useState(false)
  const [summary, setSummary] = useState('')
  const [error, setError] = useState('')

  // Upload PDF
  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF file first.')
      return
    }

    setUploading(true)
    setSummary('')
    setError('')
    setMessages([])
    setDocument(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${API_URL}/upload-pdf`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'PDF upload failed.')
      }

      setDocument(data)
    } catch (err) {
      setError(err.message || 'Could not connect to the backend.')
    } finally {
      setUploading(false)
    }
  }

  // Ask questions about PDF
  const handleAsk = async (e) => {
    e.preventDefault()

    if (!document || !question.trim()) return

    const currentQuestion = question.trim()

    setMessages(prev => [
      ...prev,
      { role: 'user', text: currentQuestion }
    ])

    setQuestion('')
    setAsking(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          document_id: document.document_id,
          question: currentQuestion
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Could not get an answer.')
      }

      setMessages(prev => [
        ...prev,
        { role: 'assistant', text: data.answer }
      ])
    } catch (err) {
      setError(err.message || 'Could not connect to Gemini.')
    } finally {
      setAsking(false)
    }
  }

  // Generate document summary
  const handleSummarize = async () => {
    if (!document) return

    setSummarizing(true)
    setSummary('')
    setError('')

    try {
      const response = await fetch(`${API_URL}/summarize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          document_id: document.document_id
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Could not generate summary.')
      }

      setSummary(data.summary)
    } catch (err) {
      setError(err.message || 'Could not connect to the backend.')
    } finally {
      setSummarizing(false)
    }
  }

  // Remove document and reset workspace
  const handleReset = () => {
    setFile(null)
    setDocument(null)
    setMessages([])
    setQuestion('')
    setSummary('')
    setError('')
  }

  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">I</div>
          <span>InsightFlow <strong>AI</strong></span>
        </div>

        <div className="status">
          <span className="status-dot"></span>
          AI Workspace
        </div>
      </header>

      <main className="main-content">

        <section className="hero-section">
          <div className="eyebrow">
            DOCUMENT INTELLIGENCE PLATFORM
          </div>

          <h1>
            Understand your documents.<br />
            <span>Unlock insights with AI.</span>
          </h1>

          <p>
            Upload your PDF and ask questions. Let AI help you
            understand information faster.
          </p>
        </section>

        <section className="workspace">

          {/* Document Upload Section */}
          <div className="upload-card">

            <div className="section-heading">
              <div>
                <h2>Your document</h2>
                <p>Upload a PDF to get started</p>
              </div>
              <span className="step-number">01</span>
            </div>

            <label className="drop-zone">
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => {
                  setFile(e.target.files[0] || null)
                  setError('')
                }}
              />

              <div className="upload-icon">↑</div>

              <h3>
                {file ? file.name : 'Choose your PDF file'}
              </h3>

              <p>
                {file
                  ? 'File selected successfully'
                  : 'Click here to browse your files'}
              </p>

              <span className="file-hint">
                PDF format · Maximum 10 MB
              </span>
            </label>

            <button
              className="primary-button"
              onClick={handleUpload}
              disabled={!file || uploading}
            >
              {uploading ? 'Processing document...' : 'Upload and analyze'}
              {!uploading && <span>→</span>}
            </button>

            {document && (
              <div className="document-info">
                <div className="success-icon">✓</div>

                <div className="document-details">
                  <strong>{document.filename}</strong>

                  <span>
                    {document.total_pages} pages · {document.total_characters} characters
                  </span>

                  <span className="success-text">
                    Document processed successfully
                  </span>
                </div>

                <button
                  className="reset-button"
                  onClick={handleReset}
                >
                  Remove
                </button>
              </div>
            )}

            {/* Summary Button */}
            {document && (
              <button
                className="primary-button"
                onClick={handleSummarize}
                disabled={summarizing}
              >
                {summarizing
                  ? 'Generating summary...'
                  : 'Generate Summary'}
              </button>
            )}

            {/* Summary Display */}
            {summary && (
              <div className="summary-card">
                <h2>Document Summary</h2>
                <div className="summary-text">
                  {summary}
                </div>
              </div>
            )}

          </div>

          {/* AI Chat Section */}
          <div className="chat-card">

            <div className="section-heading">
              <div>
                <h2>Ask your document</h2>
                <p>Get answers powered by Gemini AI</p>
              </div>

              <span className="step-number">02</span>
            </div>

            <div className="chat-area">

              {!document ? (
                <div className="empty-state">
                  <div className="chat-icon">✧</div>
                  <h3>Your AI assistant is ready</h3>
                  <p>
                    Upload a PDF first, then ask anything about its contents.
                  </p>
                </div>

              ) : messages.length === 0 ? (
                <div className="empty-state">
                  <div className="chat-icon">✧</div>
                  <h3>Document ready!</h3>
                  <p>
                    Ask your first question about {document.filename}.
                  </p>
                </div>

              ) : (
                <div className="messages">

                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`message ${message.role}`}
                    >
                      <div className="message-label">
                        {message.role === 'user'
                          ? 'You'
                          : 'InsightFlow AI'}
                      </div>

                      <div className="message-text">
                        {message.text}
                      </div>
                    </div>
                  ))}

                  {asking && (
                    <div className="message assistant">
                      <div className="message-label">
                        InsightFlow AI
                      </div>
                      <div className="message-text">
                        Thinking...
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>

            <form
              className="question-form"
              onSubmit={handleAsk}
            >
              <input
                type="text"
                placeholder={
                  document
                    ? 'Ask something about your document...'
                    : 'Upload a document to start asking...'
                }
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={!document || asking}
              />

              <button
                type="submit"
                disabled={!document || !question.trim() || asking}
              >
                ↑
              </button>
            </form>

            <p className="chat-note">
              AI answers are based on your uploaded document.
            </p>

          </div>

        </section>

        {/* Error Display */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <footer>
          <span>InsightFlow AI</span>
          <span>
            Powered by Gemini · Built with React and FastAPI
          </span>
        </footer>

      </main>
    </div>
  )
}

export default App
