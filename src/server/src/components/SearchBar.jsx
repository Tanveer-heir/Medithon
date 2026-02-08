import { useMemo, useState } from 'react'
import brandNamesRaw from '../../../data/front_end_usage/brand_names.txt?raw'

/**
 * Global search bar: pill-shaped, elevation shadow, soft focus glow.
 */
export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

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

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 py-5 bg-transparent relative z-30">
      <div className="w-full max-w-2xl relative z-[99999]">
        <form
          onSubmit={handleSubmit}
          className="w-full flex items-center rounded-full bg-dark-surface overflow-hidden shadow-float focus-within:ring-2 focus-within:ring-accent-teal focus-within:ring-offset-2 focus-within:ring-offset-dark-bg"
          role="search"
        >
          <span className="pl-4 pr-2 text-slate-500" aria-hidden="true">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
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
            placeholder="Search by drug name"
            className="flex-1 min-w-0 py-3 px-3 bg-transparent text-slate-100 text-sm placeholder-slate-500 focus:outline-none"
            aria-label="Search by drug name"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-accent-teal text-white text-sm font-medium rounded-r-full hover:bg-accent-emerald transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-surface"
          >
            Search
          </button>
        </form>
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-dark-card shadow-dropdown-soft overflow-hidden z-[99999] max-h-[132px] overflow-y-auto">
            {suggestions.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setQuery(name)
                  setShowSuggestions(false)
                }}
                className="w-full px-4 py-2 text-left text-sm text-slate-200 hover:bg-dark-surface"
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
