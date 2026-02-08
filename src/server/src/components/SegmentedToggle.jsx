/**
 * Two-segment toggle: one sliding active background, labels fixed.
 * Active pill moves underneath; labels do not move. iOS/macOS-style.
 */
export default function SegmentedToggle({ value, onChange }) {
  const segments = [
    { id: 'patient', label: 'Patient Details' },
    { id: 'medicine', label: 'Drug Details' },
  ]

  return (
    <div
      className="relative flex w-full rounded-xl bg-dark-surface/80 backdrop-blur-sm border border-dark-border/50 p-0.5 shadow-lg"
      role="tablist"
      aria-label="Details view"
    >
      {/* Sliding active background — single element, moves via transform */}
      <div
        className={`
          absolute left-0 top-0 bottom-0 w-1/2 rounded-lg bg-gradient-to-r from-accent-teal to-accent-emerald shadow-md
          transition-transform duration-300 ease-in-out
          ${value === 'medicine' ? 'translate-x-full' : 'translate-x-0'}
        `}
        aria-hidden="true"
      />

      {/* Fixed labels above the slider */}
      {segments.map((seg) => {
        const isActive = value === seg.id
        return (
          <button
            key={seg.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={seg.label}
            onClick={() => onChange(seg.id)}
            className={`
              relative z-10 flex-1 min-w-0 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap
              transition-colors duration-200 ease-out
              outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0
              ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'}
            `}
          >
            {seg.label}
          </button>
        )
      })}
    </div>
  )
}
