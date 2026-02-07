import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/recommendations', label: 'Drug Recommendations' },
  { path: '/explorer', label: 'Drug Explorer' },
  { path: '/prescription', label: 'Prescription OCR' },
]

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="brand">
          YourPharma
        </Link>
        <p className="tagline">Drug & Reimbursement Intelligence</p>
        <nav className="nav">
          {navItems.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={location.pathname === path ? 'nav-link active' : 'nav-link'}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="main">{children}</main>
    </div>
  )
}
