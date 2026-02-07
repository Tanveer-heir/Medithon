/**
 * Reusable gradient blur accent. Renders a layer with radial gradient + blur.
 * Place at root level (not inside clipped containers). z-10 so above background, below UI (z-20+).
 */
const variants = {
  card: 'glow-accent-card',
  chat: 'glow-accent-chat',
  ambient: 'glow-accent-ambient',
}

export default function GlowAccent({ variant = 'card', className = '' }) {
  const gradientClass = variants[variant] ?? variants.card

  return (
    <div
      className={`pointer-events-none z-10 blur-glow ${gradientClass} ${className}`}
      aria-hidden="true"
    />
  )
}
