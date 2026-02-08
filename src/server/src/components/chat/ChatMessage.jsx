/**
 * Single chat bubble: user (right) or model (left). Pill-like, soft shadow only, no borders.
 */
export default function ChatMessage({ role, content, timestamp }) {
  const isUser = role === 'user'

  // Function to parse markdown-like formatting
  const parseFormattedText = (text) => {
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

    // Now handle *italic* text on the parts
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

        processedParts.push(...italicParts)
      } else {
        processedParts.push(part)
      }
    })

    return processedParts.length > 0 ? processedParts : [text]
  }

  return (
    <div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
      role="article"
      aria-label={isUser ? 'Your message' : 'Assistant message'}
    >
      <div
        className={`
          max-w-[78%] min-w-[100px] rounded-2xl px-4 py-2.5
          ${isUser
            ? 'bg-dark-card text-slate-100 shadow-[0_3px_14px_rgba(0,0,0,0.14),0_1px_5px_rgba(0,0,0,0.08)]'
            : 'bg-dark-surface text-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.1),0_1px_4px_rgba(0,0,0,0.06)]'
          }
        `}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {parseFormattedText(content)}
        </p>
        {timestamp && (
          <p className="mt-1 text-xs text-slate-500">{timestamp}</p>
        )}
      </div>
    </div>
  )
}
