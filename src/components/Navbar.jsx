import { useState } from 'react'
import { RESUME_URL } from '../data/links'
import { IconClose, IconMenu } from './Icons'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'CollegeSwipe', href: '#collegeswipe' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <nav className="section-container flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#" className="font-display text-lg font-semibold tracking-tight text-navy-900 hover:text-accent">
          Diego McCullough
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="btn-ghost">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={RESUME_URL} className="btn-primary ml-2" target="_blank" rel="noopener noreferrer">
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-navy-700 hover:bg-slate-100 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="section-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="btn-ghost w-full justify-start" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_URL}
                className="btn-primary mt-2 w-full"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  )
}
