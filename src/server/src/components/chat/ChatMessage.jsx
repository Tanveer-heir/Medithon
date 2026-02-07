/**
 * Single chat bubble: user (right) or model (left). Pill-like, soft shadow only, no borders.
 */
export default function ChatMessage({ role, content, timestamp }) {
  const isUser = role === 'user'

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
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{content}</p>
        {timestamp && (
          <p className="mt-1 text-xs text-slate-500">{timestamp}</p>
        )}
      </div>
    </div>
  )
}
