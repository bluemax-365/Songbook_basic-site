import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Music2, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/chords', label: 'Chords' },
]

interface NavbarProps {
  isDark: boolean
  onToggle: () => void
}

export function Navbar({ isDark, onToggle }: NavbarProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-white/10 border-b border-white/20 shadow-[0_2px_24px_rgba(0,60,130,0.15)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-lg text-white drop-shadow-sm">
          <Music2 className="h-5 w-5 text-white" />
          <span>GuitarChords</span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                    : 'text-white/75 hover:text-white hover:bg-white/15'
                )
              }
            >
              {label}
            </NavLink>
          ))}

          {/* Theme toggle */}
          <button
            onClick={onToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/80 transition-all duration-200 hover:bg-white/20 hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 sm:hidden">
          <button
            onClick={onToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/80 transition-all duration-200 hover:bg-white/20 hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/15"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="sm:hidden border-t border-white/20 px-4 py-3 flex flex-col gap-1 bg-white/10 backdrop-blur-xl">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white/25 text-white'
                    : 'text-white/75 hover:text-white hover:bg-white/15'
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
