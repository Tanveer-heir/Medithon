/**
 * Professional header: clean, minimal branding with subtle accent.
 */
export default function Header() {
  return (
    <header className="w-full bg-dark-bg/95 backdrop-blur-sm border-b border-dark-border/50 relative z-30">
      <div className="relative flex items-center justify-center gap-3 px-6 py-4 max-w-[1400px] mx-auto">
        <img
          src="/logo.png"
          alt="YourPharma"
          className="h-10 w-auto object-contain object-center flex-shrink-0"
        />
        <span className="text-2xl font-semibold text-slate-200 tracking-tight">
          YourPharma
        </span>
        <div className="ml-4 text-xs text-slate-400 font-medium tracking-wider uppercase">
          Drug Intelligence Platform
        </div>
      </div>
    </header>
  )
}
