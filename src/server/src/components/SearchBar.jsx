import { useMemo, useState, useRef } from 'react'
import brandNamesRaw from '../../../data/front_end_usage/brand_names.txt?raw'

/**
 * Global search bar: pill-shaped, elevation shadow, soft focus glow.
 * Now supports multi-drug search via .txt file upload.
 */
export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const brandNames = useMemo(() => {
    if (!brandNamesRaw) return []
    const seen = new Set()
    return brandNamesRaw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .filter((line) => {
        const key = line.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
  }, [])

  const suggestions = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) {
      setShowSuggestions(false)
      return []
    }
    const matches = brandNames.filter((name) => name.toLowerCase().startsWith(normalized))
    setShowSuggestions(matches.length > 0)
    return matches.slice(0, 3)
  }, [brandNames, query])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim() && onSearch) {
      onSearch(query.trim())
      setShowSuggestions(false)
    }
  }

  const handleFileSelect = async (file) => {
    if (!file || file.type !== 'text/plain') {
      alert('Please select a .txt file only')
      return
    }

    try {
      const text = await file.text()
      const lines = text.split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0)
      
      if (lines.length === 0) {
        alert('The file appears to be empty or contains no valid queries.')
        return
      }

      // Process each line as a separate search query with a small delay between each
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (line && onSearch) {
          // Add a small delay between each search to ensure they process in order
          setTimeout(() => {
            onSearch(line)
          }, i * 200) // 200ms delay between each search
        }
      }
    } catch (error) {
      console.error('Error reading file:', error)
      alert('Error reading file. Please try again.')
    }
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelect(file)
    }
    // Reset input
    e.target.value = ''
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    const txtFile = files.find(file => file.type === 'text/plain')

    if (txtFile) {
      handleFileSelect(txtFile)
    } else if (files.length > 0) {
      alert('Please drop a .txt file only')
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-6">
      <div className="relative">
        <form
          onSubmit={handleSubmit}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`w-full flex items-center rounded-2xl bg-dark-surface/80 backdrop-blur-md border border-dark-border/60 overflow-hidden shadow-2xl focus-within:ring-2 focus-within:ring-accent-teal/40 focus-within:border-accent-teal/60 transition-all duration-300 ${
            isDragOver ? 'border-accent-teal/60 bg-accent-teal/5' : ''
          }`}
          role="search"
        >
          <div className="pl-6 pr-3 flex items-center">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              const normalized = query.trim().toLowerCase()
              if (normalized) {
                const matches = brandNames.filter((name) => name.toLowerCase().startsWith(normalized))
                setShowSuggestions(matches.length > 0)
              }
            }}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} // Delay to allow click on suggestions
            placeholder={isDragOver ? "Drop your .txt file here..." : "Search for drugs, conditions, or ask questions..."}
            className="flex-1 min-w-0 py-4 px-6 bg-transparent text-slate-100 text-base placeholder-slate-400 focus:outline-none"
            aria-label="Search by drug name"
          />
          
          {/* File Upload Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-4 flex items-center justify-center text-slate-400 hover:text-accent-teal transition-colors duration-200"
            aria-label="Upload .txt file for multi-drug search"
            title="Upload .txt file for multi-drug search"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14,2 14,8 20,8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10,9 9,9 8,9" />
            </svg>
          </button>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt"
            onChange={handleFileInputChange}
            className="hidden"
            aria-label="File upload for multi-drug search"
          />

          <button
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-accent-teal to-accent-emerald text-white text-base font-semibold rounded-r-2xl hover:from-accent-emerald hover:to-accent-teal transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-surface shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Search
          </button>
        </form>
        {showSuggestions && suggestions.length > 0 && (
          <div className="z-90 absolute left-0 right-0 top-full mt-3 rounded-2xl bg-dark-surface/95 backdrop-blur-md shadow-2xl overflow-hidden border border-dark-border/60 max-h-[200px] overflow-y-auto">
            {suggestions.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setQuery(name)
                  setShowSuggestions(false)
                }}
                className="w-full px-6 py-3 text-left text-slate-200 hover:bg-accent-teal/10 hover:text-accent-teal transition-colors duration-200 border-b border-dark-border/30 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  {name}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
