import { useState, useRef, useEffect, forwardRef } from 'react'

/**
 * Input + Send in a single rounded container. Soft edges, aligned. Dark theme.
 * Now includes file upload and keyboard shortcuts.
 */
const ChatInput = forwardRef(({ onSend, disabled }, ref) => {
  const [value, setValue] = useState('')
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef(null)
  const fileInputRef = useRef(null)

  // Forward ref to input element
  useEffect(() => {
    if (ref) {
      ref.current = inputRef.current
    }
  }, [ref])

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      // ⌘K or Ctrl+K to focus input
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  const handleFileSelect = async (file) => {
    if (!file || file.type !== 'text/plain') {
      alert('Please select a .txt file only')
      return
    }

    try {
      const text = await file.text()
      const message = `📄 File: ${file.name}\n\n${text}`
      onSend(message)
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
    <form
      onSubmit={handleSubmit}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-dark-surface/80 to-dark-surface/60 backdrop-blur-md border border-dark-border/30 shadow-[0_8px_32px_rgba(0,0,0,0.2),0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.05)] focus-within:border-accent-teal/40 focus-within:shadow-[0_8px_32px_rgba(34,211,238,0.1),0_4px_16px_rgba(34,211,238,0.05),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 ${
        isDragOver ? 'border-accent-teal/60 bg-accent-teal/5' : ''
      }`}
    >
      <div className="flex-1 relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={isDragOver ? "Drop your .txt file here..." : "Ask me anything about medications..."}
          disabled={disabled}
          className="w-full h-11 pl-4 pr-4 rounded-xl border-0 bg-dark-bg/50 backdrop-blur-sm text-slate-100 text-sm placeholder-slate-400 focus:outline-none focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          aria-label="Chat message"
        />
        {!value.trim() && !disabled && !isDragOver && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 text-xs bg-dark-border/50 rounded text-slate-500">⌘</kbd>
            <kbd className="px-1.5 py-0.5 text-xs bg-dark-border/50 rounded text-slate-500">K</kbd>
          </div>
        )}
        {isDragOver && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            <span className="text-xs text-accent-teal font-medium">Drop file to upload</span>
          </div>
        )}
      </div>

      {/* File Upload Button */}
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled}
        className="h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-surface/70 hover:bg-dark-surface/90 text-slate-400 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:ring-offset-2 focus:ring-offset-dark-surface disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        aria-label="Upload file"
        title="Upload .txt file"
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
        aria-label="File upload"
      />

      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-teal to-accent-emerald text-white hover:from-accent-emerald hover:to-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/50 focus:ring-offset-2 focus:ring-offset-dark-surface disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        aria-label="Send message"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </button>
    </form>
  )
})

ChatInput.displayName = 'ChatInput'

export default ChatInput
