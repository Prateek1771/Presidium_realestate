import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, User, Menu, X, Building2 } from 'lucide-react'
import useScrollPosition from '../../hooks/useScrollPosition'
import Button from '../ui/Button'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Properties', path: '/properties' },
  { label: 'About', path: '#' },
  { label: 'Contact', path: '#' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrollY = useScrollPosition()
  const location = useLocation()
  const scrolled = scrollY > 20

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Building2 size={28} className="text-accent" />
          <span className="text-xl font-bold font-heading text-text-primary">Presidium</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'text-accent'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors cursor-pointer" aria-label="Search">
            <Search size={20} />
          </button>
          <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors cursor-pointer" aria-label="Profile">
            <User size={20} />
          </button>
          <Button size="sm">Post Property</Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-text-primary cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-bg-primary border-t border-border-subtle">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-accent bg-accent/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button fullWidth size="md">Post Property</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
