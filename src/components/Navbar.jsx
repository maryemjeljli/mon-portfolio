import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const links = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projets', href: '#projects' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleLinkClick() {
    setMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || menuOpen ? 'bg-bg/70 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#" className="font-display text-lg font-semibold text-text">
          Mariem Jeljli<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-text-secondary hover:text-text transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="text-sm px-4 py-2 rounded-full bg-accent text-white hover:bg-accent-light transition-colors">
            Me contacter
          </a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-10 h-10 flex items-center justify-center text-text" aria-label="Menu">
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-bg/95 backdrop-blur-md border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick} className="text-base text-text-secondary hover:text-text transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={handleLinkClick} className="text-center text-sm px-4 py-3 rounded-full bg-accent text-white hover:bg-accent-light transition-colors">
            Me contacter
          </a>
        </div>
      )}
    </nav>
  )
}