import { useMemo, useState } from 'react'
import './App.css'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

const DEFAULT_FLAGS = {
  pregnancy: false,
  breastfeeding: false,
  renal: false,
  hepatic: false,
  driving: false,
  alcohol: false,
}

function App() {
  const [query, setQuery] = useState('')
  const [currentMeds, setCurrentMeds] = useState('')
  const [flags, setFlags] = useState(DEFAULT_FLAGS)
  const [safetyFilter, setSafetyFilter] = useState('include_all')
  const [topK, setTopK] = useState(5)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const medsList = useMemo(() => {
    return currentMeds
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean)
  }, [currentMeds])

  const toggleFlag = (key) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const submitQuery = async (evt) => {
    evt.preventDefault()
    const trimmed = query.trim()
    if (!trimmed || loading) return

    setError('')
    setLoading(true)

    const payload = {
      query: trimmed,
      top_k: Number(topK) || 5,
      current_meds: medsList,
      patient_flags: flags,
      safety_filter: safetyFilter,
    }

    try {
      const resp = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!resp.ok) {
        throw new Error(`Request failed with ${resp.status}`)
      }

      const data = await resp.json()
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: trimmed },
        { role: 'assistant', text: data.answer, citations: data.citations || [] },
      ])
      setQuery('')
    } catch (err) {
      setError(err.message || 'Failed to reach the chatbot')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">Medithon LLM Assistant</p>
          <h1>Evidence-first drug answers, grounded in your data.</h1>
          <p className="subhead">
            Ask about indications, mechanisms, interactions, and safety. The bot only
            answers from merged DrugBank and product records.
          </p>
        </div>
        <div className="hero-panel">
          <div className="panel-title">Safety context</div>
          <div className="flag-grid">
            {Object.keys(flags).map((key) => (
              <button
                key={key}
                type="button"
                className={`flag ${flags[key] ? 'active' : ''}`}
                onClick={() => toggleFlag(key)}
              >
                {key}
              </button>
            ))}
          </div>
          <label className="field">
            <span>Current medications (comma-separated)</span>
            <input
              value={currentMeds}
              onChange={(e) => setCurrentMeds(e.target.value)}
              placeholder="metformin, lisinopril"
            />
          </label>
          <div className="row">
            <label className="field">
              <span>Safety filter</span>
              <select value={safetyFilter} onChange={(e) => setSafetyFilter(e.target.value)}>
                <option value="include_all">include all</option>
                <option value="exclude_avoid">exclude avoid</option>
                <option value="exclude_non_safe">safe only</option>
              </select>
            </label>
            <label className="field">
              <span>Top K</span>
              <input
                type="number"
                min="1"
                max="10"
                value={topK}
                onChange={(e) => setTopK(e.target.value)}
              />
            </label>
          </div>
        </div>
      </header>

      <main className="chat-area">
        <form className="composer" onSubmit={submitQuery}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about a drug, indication, or interaction..."
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Thinking...' : 'Ask'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <div className="thread">
          {messages.length === 0 && (
            <div className="empty">
              Try: "What is the mechanism of action for metformin?"
            </div>
          )}
          {messages.map((msg, idx) => (
            <div key={`${msg.role}-${idx}`} className={`bubble ${msg.role}`}>
              <div className="bubble-role">{msg.role}</div>
              <div className="bubble-text">{msg.text}</div>
              {msg.citations && msg.citations.length > 0 && (
                <div className="citations">
                  {msg.citations.map((c, cIdx) => (
                    <div className="citation" key={`${c.drugbank_id}-${cIdx}`}>
                      <div className="citation-title">
                        {c.drug_name || c.brand_name || 'unknown'}
                      </div>
                      <div className="citation-meta">
                        <span>DrugBank ID: {c.drugbank_id || 'n/a'}</span>
                        <span>Safety: {c.safety || 'unknown'}</span>
                      </div>
                      <div className="citation-fields">
                        DrugBank fields: {Array.isArray(c.drugbank_fields) && c.drugbank_fields.length
                          ? c.drugbank_fields.join(', ')
                          : 'none'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
