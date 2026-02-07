/**
 * Custom checkbox for mutually exclusive options (e.g. Sex M/F).
 * Dark theme: dark surface, teal accent when checked.
 */
export default function Checkbox({ id, name, label, checked, onChange, disabled }) {
  return (
    <label
      htmlFor={id}
      className={`
        inline-flex items-center gap-2 cursor-pointer select-none
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="sr-only"
        aria-checked={checked}
      />
      <span
        className={`
          w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors
          ${checked
            ? 'bg-accent-teal border-accent-teal text-white'
            : 'border-dark-border bg-dark-surface text-transparent'
          }
        `}
        aria-hidden="true"
      >
        {checked && (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 12 12">
            <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
          </svg>
        )}
      </span>
      <span className="text-sm text-slate-300">{label}</span>
    </label>
  )
}
