import React from 'react'

/**
 * Single chat bubble: user (right) or model (left). Pill-like, soft shadow only, no borders.
 */
export default function ChatMessage({ role, content, timestamp, onVariantClick }) {
  const isUser = role === 'user'

  // Function to parse markdown-like formatting and file content
  const parseFormattedText = (text) => {
    // Handle file uploads first
    if (text.startsWith('📄 File: ')) {
      const lines = text.split('\n')
      const fileName = lines[0].replace('📄 File: ', '')
      const fileContent = lines.slice(2).join('\n') // Skip the empty line after filename

      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 rounded-lg bg-dark-surface/50 border border-accent-teal/30">
            <svg className="w-5 h-5 text-accent-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14,2 14,8 20,8" />
            </svg>
            <span className="text-sm font-medium text-accent-teal">{fileName}</span>
            <span className="text-xs text-slate-400">uploaded</span>
          </div>
          <div className="max-h-60 overflow-y-auto p-3 rounded-lg bg-dark-bg/30 border border-dark-border/50">
            <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
              {fileContent}
            </pre>
          </div>
        </div>
      )
    }

    const parts = []
    let currentText = text
    let key = 0

    // Handle **bold** text
    const boldRegex = /\*\*(.*?)\*\*/g
    let lastIndex = 0
    let match

    while ((match = boldRegex.exec(currentText)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        parts.push(currentText.slice(lastIndex, match.index))
      }
      // Add the bold text
      parts.push(<strong key={key++} className="font-semibold">{match[1]}</strong>)
      lastIndex = match.index + match[0].length
    }

    // Add remaining text
    if (lastIndex < currentText.length) {
      parts.push(currentText.slice(lastIndex))
    }

    // Now handle *italic* text and • variant lines on the parts
    const processedParts = []
    parts.forEach((part, index) => {
      if (typeof part === 'string') {
        const italicRegex = /\*(.*?)\*/g
        let italicLastIndex = 0
        let italicMatch
        const italicParts = []

        while ((italicMatch = italicRegex.exec(part)) !== null) {
          // Add text before the match
          if (italicMatch.index > italicLastIndex) {
            italicParts.push(part.slice(italicLastIndex, italicMatch.index))
          }
          // Add the italic text
          italicParts.push(<em key={`italic-${key++}`} className="italic">{italicMatch[1]}</em>)
          italicLastIndex = italicMatch.index + italicMatch[0].length
        }

        // Add remaining text
        if (italicLastIndex < part.length) {
          italicParts.push(part.slice(italicLastIndex))
        }

        // Now check for variant lines (• text)
        const finalParts = []
        italicParts.forEach((subPart) => {
          if (typeof subPart === 'string') {
            const lines = subPart.split('\n')
            lines.forEach((line, lineIndex) => {
              if (line.trim().startsWith('• ')) {
                const variantText = line.trim().substring(2)
                finalParts.push(
                  <button
                    key={`variant-${key++}`}
                    className="text-left hover:bg-accent-teal/20 hover:text-accent-teal px-2 py-1 rounded-lg cursor-pointer transition-all duration-200 border border-transparent hover:border-accent-teal/30"
                    onClick={() => onVariantClick && onVariantClick(variantText)}
                  >
                    • {variantText}
                  </button>
                )
              } else {
                finalParts.push(line)
              }
              if (lineIndex < lines.length - 1) {
                finalParts.push('\n')
              }
            })
          } else {
            finalParts.push(subPart)
          }
        })

        processedParts.push(...finalParts)
      } else {
        processedParts.push(part)
      }
    })

    return processedParts.length > 0 ? processedParts : [text]
  }

  const parsedContent = parseFormattedText(content)

  return (
    <div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
      role="article"
      aria-label={isUser ? 'Your message' : 'Assistant message'}
    >
      <div
        className={`
          max-w-[78%] min-w-[100px] rounded-2xl px-4 py-3
          ${isUser
            ? 'bg-gradient-to-r from-accent-teal to-accent-emerald text-white shadow-[0_8px_32px_rgba(34,211,238,0.15),0_4px_16px_rgba(34,211,238,0.07),inset_0_1px_0_rgba(255,255,255,0.1)]'
            : 'bg-gradient-to-r from-dark-surface/90 to-dark-surface/70 text-slate-100 shadow-[0_8px_32px_rgba(0,0,0,0.2),0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm border border-dark-border/20'
          }
        `}
      >
        {React.isValidElement(parsedContent) ? (
          parsedContent
        ) : (
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {parsedContent}
          </p>
        )}
        {timestamp && (
          <p className={`mt-2 text-xs ${isUser ? 'text-white/70' : 'text-slate-400'}`}>{timestamp}</p>
        )}
      </div>
    </div>
  )
}
