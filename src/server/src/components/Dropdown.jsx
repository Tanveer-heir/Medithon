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
  maxVisibleOptions = 6,
}) {
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const isOpen = openId === id
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0, width: 0 })
  const [menuMaxHeight, setMenuMaxHeight] = useState(240)
  const [searchValue, setSearchValue] = useState('')
  const [selectionError, setSelectionError] = useState('')

  const displayValue = multi
    ? options
      .filter((o) => Array.isArray(value) && value.includes(o.value))
      .map((o) => o.label)
      .join(', ')
    : options.find((o) => o.value === value)?.label ?? ''

  const showPlaceholder = multi
    ? !(Array.isArray(value) && value.length)
    : !displayValue

  const selectedOptions = multi
    ? options.filter((o) => Array.isArray(value) && value.includes(o.value))
    : []

  const activeSearch = multi
    ? (searchValue.trim() === displayValue.trim()
      ? ''
      : (searchValue.split(',').pop() ?? ''))
    : searchValue
  const normalizedSearch = activeSearch.trim().toLowerCase()
  const filteredOptions = normalizedSearch
    ? options.filter((opt) => opt.label.toLowerCase().includes(normalizedSearch))
    : options

  const sortedOptions = multi
    ? [...filteredOptions].sort((a, b) => {
        const aSelected = Array.isArray(value) && value.includes(a.value)
        const bSelected = Array.isArray(value) && value.includes(b.value)
        if (aSelected === bSelected) return 0
        return aSelected ? -1 : 1
      })
    : filteredOptions.filter((o) => o.value !== value)

  const maxSelections = 5

  const openMenu = () => {
    if (disabled) return
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      const availableHeight = Math.max(120, window.innerHeight - rect.bottom - 12)
      setMenuPosition({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
      })
      setMenuMaxHeight(availableHeight)
    }
    if (multi && searchValue.trim() === displayValue.trim()) {
      setSearchValue('')
    }
    onOpen(id)
  }


  const handleSelect = (optionValue) => {
    if (multi) {
      const current = Array.isArray(value) ? value : []
      if (!current.includes(optionValue) && current.length >= maxSelections) {
        setSelectionError(`You can select up to ${maxSelections} options.`)
        return
      }
      const next = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue]
      onChange(next)
      setSelectionError('')
      const nextLabels = options
        .filter((o) => next.includes(o.value))
        .map((o) => o.label)
        .join(', ')
      setSearchValue(nextLabels)
    } else {
      if (value === optionValue) {
        onChange('') // Deselect if already selected
      } else {
        onChange(optionValue)
      }
      onOpen(null)
    }
  }

  const applyMultiFromInput = () => {
    if (!multi) return
    const tokens = searchValue
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0)

    const lowerToValue = new Map(
      options.map((opt) => [opt.label.toLowerCase(), opt.value])
    )

    const nextValues = []
    for (const token of tokens) {
      const match = lowerToValue.get(token.toLowerCase())
      if (match && !nextValues.includes(match)) {
        nextValues.push(match)
        if (nextValues.length >= maxSelections) break
      }
    }

    onChange(nextValues)
    if (nextValues.length >= maxSelections) {
      setSelectionError(`You can select up to ${maxSelections} options.`)
    } else {
      setSelectionError('')
    }
    setSearchValue(nextValues.length
      ? options.filter((o) => nextValues.includes(o.value)).map((o) => o.label).join(', ')
      : ''
    )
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

  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (!isOpen && multi) {
      if (searchValue.trim() && searchValue.trim() !== displayValue.trim()) {
        applyMultiFromInput()
      }
      return
    }
    if (!isOpen && searchValue !== displayValue) {
      setSearchValue(displayValue)
    }
    wasOpenRef.current = isOpen
  }, [isOpen, displayValue, multi, searchValue])

  const menuContent = isOpen && (
    <div
      ref={menuRef}
      role="listbox"
      className="fixed py-1 rounded-xl bg-dark-card min-w-[160px] overflow-y-auto z-[9999] shadow-dropdown-soft flex flex-col dropdown-menu"
      style={{
        top: menuPosition.top,
        left: menuPosition.left,
        width: menuPosition.width,
        minWidth: menuPosition.width,
        maxWidth: menuPosition.width,
        maxHeight: menuMaxHeight,
      }}
    >
      {sortedOptions.length === 0 ? (
        <div className="px-4 py-3 text-sm text-slate-400">No options</div>
      ) : (
        sortedOptions.map((opt) => {
          const selected = multi
            ? (Array.isArray(value) && value.includes(opt.value))
            : value === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              aria-selected={selected}
              title={opt.label}
              onClick={() => handleSelect(opt.value)}
              className={`
                block w-full px-4 py-2.5 text-left text-sm rounded-lg transition-colors
                hover:bg-dark-surface focus:bg-dark-surface focus:outline-none
                ${selected ? 'bg-dark-surface text-slate-100 font-medium' : 'text-slate-300'}
              `}
            >
              <span className="block truncate whitespace-nowrap">{opt.label}</span>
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
      <div className="relative">
        <input
          ref={triggerRef}
          id={id}
          type="text"
          value={isOpen ? searchValue : (showPlaceholder ? '' : displayValue)}
          onChange={(e) => {
            setSearchValue(e.target.value)
            if (!isOpen) openMenu()
          }}
          onFocus={() => openMenu()}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              applyMultiFromInput()
              if (!multi) onOpen(null)
            }
          }}
          placeholder={placeholder}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`
            w-full h-10 px-3 pr-10 rounded-xl
            bg-dark-surface text-left text-sm text-white placeholder-slate-500 transition-colors shadow-input-soft
            focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-dark-bg
            disabled:opacity-50 disabled:cursor-not-allowed
            font-normal
            ${error ? 'shadow-[0_0_0_1px_rgba(239,68,68,0.5)]' : ''}
          `}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400" aria-hidden="true">
          <svg
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
        {!multi && value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange('')
              setSearchValue('')
            }}
            className="absolute inset-y-0 right-8 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
            aria-label="Clear selection"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {createPortal(menuContent, document.body)}

      {error && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
      {!error && selectionError && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {selectionError}
        </p>
      )}
    </div>
  )
}
