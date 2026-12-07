import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, Github, Linkedin, Instagram } from 'lucide-react'
import { Link } from '../../components/ui/Link'
import { navLinks } from '../../constants/navLinks'
import { cn } from '../../lib/utils'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => {
    const hashIndex = href.indexOf('#')
    if (hashIndex !== -1) {
      const anchor = href.slice(hashIndex)
      return location.pathname === '/' && (location.hash === anchor || location.hash === '')
    }
    return location.pathname === href
  }

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <div className="w-2 h-2 bg-blue-600 rounded-full" />
          <span className="text-xl font-bold tracking-tight text-text">Carlos<span className="text-blue-600"> Goulart</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium transition-colors',
                isActive(link.href)
                  ? 'text-blue-400'
                  : 'text-zinc-400 hover:text-zinc-200',
              )}
              onClick={() => {
                if (link.href.startsWith('#')) setIsOpen(false)
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/CarlosEGoulart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Github size={20} />
          </a>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-zinc-400 hover:text-white"
            aria-label="Abrir menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-zinc-950 z-40 flex flex-col justify-center items-center gap-8 md:hidden"
          onClick={() => setIsOpen(false)}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-3xl font-bold text-text hover:text-blue-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-6">
            <a
              href="https://github.com/CarlosEGoulart"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-blue-400"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/carlosegoulart"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-blue-400"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://www.instagram.com/carlllos.png/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-blue-400"
            >
              <Instagram size={28} />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
