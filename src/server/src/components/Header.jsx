/**
 * Header bar: dark background with subtle gradient, logo + YourPharma (larger, brand anchor).
 */
export default function Header() {
  return (
    <header className="w-full bg-dark-bg border-b border-dark-border relative overflow-hidden">
      {/* Very subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/30 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="relative flex items-center gap-3 px-6 py-3 max-w-[1400px] mx-auto">
        <img
          src="/logo.png"
          alt="YourPharma"
          className="h-9 w-auto object-contain object-center flex-shrink-0"
        />
        <span className="text-xl font-semibold text-slate-100 tracking-tight">
          YourPharma
        </span>
      </div>
    </header>
  )
}
