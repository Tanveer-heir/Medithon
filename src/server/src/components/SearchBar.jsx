import { useState } from 'react'

/**
 * Global search bar: pill-shaped, elevation shadow, soft focus glow.
 */
export default function SearchBar() {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Search:', query)
  }

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 py-5 bg-transparent relative z-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl flex items-center rounded-full bg-dark-surface overflow-hidden shadow-float focus-within:ring-2 focus-within:ring-accent-teal focus-within:ring-offset-2 focus-within:ring-offset-dark-bg"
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
          placeholder="Search by drug name or condition"
          className="flex-1 min-w-0 py-3 px-3 bg-transparent text-slate-100 text-sm placeholder-slate-500 focus:outline-none"
          aria-label="Search by drug name or condition"
        />
        <button
          type="submit"
          className="px-5 py-3 bg-accent-teal text-white text-sm font-medium rounded-r-full hover:bg-accent-emerald transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-surface"
        >
          Search
        </button>
      </form>
    </div>
  )
}
