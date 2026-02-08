import { useState, useRef, useEffect } from 'react'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'

/**
 * Right-panel chatbot UI: soft container, scrollable messages, fixed input. UI-only; simulated responses.
 */
export default function ChatContainer() {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [sessionId, setSessionId] = useState(() => {
    // Generate a unique session ID for this chat session
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  })
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  // Global keyboard shortcut handler
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      // ⌘K or Ctrl+K to focus chat input
      if ((e.metaKey || e.ctrlKey) && e.key === 'k' && !e.shiftKey) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => document.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const handleSend = async (text) => {
    const userMessage = { id: Date.now(), role: 'user', content: text }
    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    try {
      const response = await fetch('/api/llm/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: text,
          session_id: sessionId,
          top_k: 3
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      let replyContent = 'I couldn\'t find relevant information for your query.'
      
      if (data && data.conclusion) {
        const conclusion = data.conclusion
        const answerType = data.answer_type || 'unknown'
        const disclaimers = data.disclaimers || []
        
        // Helper function to format lists in text
        const formatListsInText = (text) => {
          // Replace array-like strings with bullet points
          return text.replace(/\[[^\]]+\]/g, (match) => {
            try {
              // Try to parse as JSON array first
              const parsed = JSON.parse(match.replace(/'/g, '"'));
              if (Array.isArray(parsed) && parsed.length > 0) {
                return '\n' + parsed.map(item => `• ${item}`).join('\n');
              }
            } catch (e) {
              // Fallback: manual parsing for quoted strings
              const content = match.slice(1, -1); // Remove [ and ]
              const items = content.split(',').map(item => 
                item.trim().replace(/^['"]|['"]$/g, '').trim()
              ).filter(item => item.length > 0);
              
              if (items.length > 1) {
                return '\n' + items.map(item => `• ${item}`).join('\n');
              } else if (items.length === 1) {
                return items[0];
              }
            }
            return match; // fallback to original
          });
        }
        
        if (answerType === 'disambiguation_needed') {
          // Special handling for disambiguation - extract variants and make them clickable
          const lines = conclusion.split('\n')
          const intro = lines[0] || 'Please specify which one you mean:'
          const variants = lines.slice(2).filter(line => line.trim().startsWith('- ')).map(line => line.trim().substring(2))
          
          replyContent = `**${intro}**\n\n${variants.map(variant => `• ${variant}`).join('\n')}`
        } else {
          const formattedConclusion = formatListsInText(conclusion)
          replyContent = `**${answerType.replace('_', ' ').toUpperCase()}**\n\n${formattedConclusion}`
        }
        
        if (disclaimers.length > 0) {
          replyContent += `\n\n*Disclaimer: ${disclaimers.join(' ')}*`
        }
      }

      const modelMessage = { id: Date.now() + 1, role: 'model', content: replyContent }
      setMessages((prev) => [...prev, modelMessage])
    } catch (error) {
      console.error('Error calling LLM API:', error)
      const errorMessage = { 
        id: Date.now() + 1, 
        role: 'model', 
        content: 'Sorry, I encountered an error while processing your request. Please try again.' 
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div
      className="flex flex-col h-full min-w-0 max-w-full m-4 rounded-3xl overflow-hidden bg-gradient-to-b from-dark-surface/90 to-dark-bg/95 backdrop-blur-xl border border-dark-border/30 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]"
      aria-label="AI Assistant"
    >
      {/* AI-themed Header */}
      <div className="flex-shrink-0 px-6 py-4 rounded-t-3xl bg-gradient-to-r from-accent-teal/10 via-accent-emerald/5 to-accent-teal/10 border-b border-dark-border/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent-teal to-accent-emerald flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-200 tracking-tight">AI Assistant</h3>
            <p className="text-xs text-slate-400">Powered by advanced medical intelligence</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" style={{animationDelay: '0.2s'}}></div>
            <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" style={{animationDelay: '0.4s'}}></div>
          </div>
        </div>
      </div>

      {/* Message area: futuristic design with subtle grid pattern */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6 flex flex-col bg-gradient-to-b from-transparent to-dark-bg/30 relative chat-messages-scroll"
        aria-label="Chat messages"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(34, 211, 238, 0.3) transparent'
        }}
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>

        {messages.length === 0 && (
          <div className="flex flex-1 min-h-0 items-center justify-center py-16 relative z-10">
            <div className="text-center max-w-sm">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent-teal/20 to-accent-emerald/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-accent-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-slate-300 mb-2">AI Assistant Ready</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                Ask me anything about medications, drug interactions, or medical information.
              </p>
            </div>
          </div>
        )}

        {messages.length > 0 && messages.map((msg) => (
          <ChatMessage 
            key={msg.id} 
            role={msg.role} 
            content={msg.content} 
            onVariantClick={handleSend}
          />
        ))}

        {isTyping && (
          <div className="flex justify-start relative z-10">
            <div className="rounded-2xl px-5 py-3 bg-gradient-to-r from-accent-teal/10 to-accent-emerald/10 border border-accent-teal/20 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-accent-teal animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-accent-emerald animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 rounded-full bg-accent-teal animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
                <span className="text-sm text-slate-400 font-medium">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input area: futuristic design with glow effects */}
      <div className="flex-shrink-0 px-6 pb-6 pt-4 bg-gradient-to-t from-dark-bg/50 to-transparent">
        <ChatInput ref={inputRef} onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
