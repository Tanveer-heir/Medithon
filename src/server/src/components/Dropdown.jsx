import { useRef, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Custom dropdown: menu rendered in portal so it is never clipped by parents.
 * Only one dropdown should be open at a time (parent controls via openId/onOpen).
 * Supports single-select and multi-select.
 */
export default function Dropdown({
  id,
  label,
  placeholder = 'Select...',
  value,
  onChange,
  options = [],
  multi = false,
  openId,
  onOpen,
  disabled = false,
  error,
}) {
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const isOpen = openId === id
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0, width: 0 })

  const displayValue = multi
    ? (Array.isArray(value) ? value : []).length
      ? options.filter((o) => value.includes(o.value)).map((o) => o.label).join(', ')
      : ''
    : options.find((o) => o.value === value)?.label ?? ''

  const showPlaceholder = multi
    ? !(Array.isArray(value) && value.length)
    : !displayValue

  const handleToggle = () => {
    if (disabled) return
    if (!isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setMenuPosition({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
      })
    }
    onOpen(isOpen ? null : id)
  }

  const handleSelect = (optionValue) => {
    if (multi) {
      const current = Array.isArray(value) ? value : []
      const next = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue]
      onChange(next)
    } else {
      onChange(optionValue)
      onOpen(null)
    }
  }

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      )
        return
      onOpen(null)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onOpen])

  const menuContent = isOpen && (
    <div
      ref={menuRef}
      role="listbox"
      className="fixed py-1 rounded-xl bg-dark-card min-w-[160px] max-h-60 overflow-y-auto z-[9999] shadow-dropdown-soft"
      style={{
        top: menuPosition.top,
        left: menuPosition.left,
        width: menuPosition.width,
        minWidth: 'max-content',
      }}
    >
      {options.length === 0 ? (
        <div className="px-4 py-3 text-sm text-slate-400">No options</div>
      ) : (
        options.map((opt) => {
          const selected = multi
            ? (Array.isArray(value) && value.includes(opt.value))
            : value === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => handleSelect(opt.value)}
              className={`
                w-full px-4 py-2.5 text-left text-sm rounded-lg transition-colors
                hover:bg-dark-surface focus:bg-dark-surface focus:outline-none
                ${selected ? 'bg-dark-surface text-slate-100 font-medium' : 'text-slate-300'}
              `}
            >
              {opt.label}
            </button>
          )
        })
      )}
    </div>
  )

  return (
    <div className="relative w-full overflow-visible">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`
          w-full h-10 flex items-center justify-between gap-2 px-3 rounded-xl
          bg-dark-surface text-left text-sm transition-colors shadow-input-soft
          focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg
          disabled:opacity-50 disabled:cursor-not-allowed
          ${showPlaceholder ? 'text-slate-500' : 'text-slate-400 font-normal'}
          ${error ? 'shadow-[0_0_0_1px_rgba(239,68,68,0.5)]' : ''}
        `}
      >
        <span className="truncate">
          {showPlaceholder ? placeholder : displayValue}
        </span>
        <span className="flex-shrink-0 text-slate-400" aria-hidden="true">
          <svg
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {createPortal(menuContent, document.body)}

      {error && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
