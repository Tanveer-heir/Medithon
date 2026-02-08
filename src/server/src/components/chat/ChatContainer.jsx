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
      className="flex flex-col h-[600px] min-w-0 max-w-full m-4 rounded-3xl overflow-hidden bg-dark-bg shadow-[0_4px_24px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.04)]"
      aria-label="Chat panel"
    >
      {/* Header: soft surface, no border */}
      <div className="flex-shrink-0 px-6 py-3.5 rounded-t-3xl bg-dark-surface/50">
        <h3 className="text-sm font-medium text-slate-400 tracking-tight">YourPharma Assistant</h3>
      </div>

      {/* Message area: recessed surface via subtle inset shadow, no borders */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto px-6 py-5 space-y-4 flex flex-col bg-dark-bg/50 shadow-[inset_0_2px_10px_rgba(0,0,0,0.08)] chat-messages-scroll"
        aria-label="Chat messages"
      >
        {messages.length === 0 && (
          <div className="flex flex-1 min-h-0 items-center justify-center py-12">
            <p className="text-sm text-slate-500 text-center max-w-[240px] leading-relaxed">
              Ask a question to get started.
            </p>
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
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-2.5 bg-dark-surface text-slate-500 text-sm shadow-[0_2px_10px_rgba(0,0,0,0.1),0_1px_4px_rgba(0,0,0,0.06)]">
              Typing...
            </div>
          </div>
        )}
      </div>

      {/* Input area: floating dock, no hard separator */}
      <div className="flex-shrink-0 px-4 pb-4 pt-3">
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
