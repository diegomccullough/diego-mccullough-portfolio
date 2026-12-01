import { useEffect, useState } from 'react'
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
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const closeMenu = () => setMobileOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const solid = scrolled || mobileOpen

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-line/10 bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="section-container flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#" className="group flex items-center gap-2.5 font-display text-[1.05rem] font-semibold tracking-tight text-fg">
          <span
            className="grid h-7 w-7 place-items-center rounded-md border border-line/25 font-mono text-[0.65rem] text-accent transition-colors duration-300 group-hover:border-accent/60"
            aria-hidden="true"
          >
            DM
          </span>
          Diego McCullough
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="btn-ghost nav-link" aria-current={active === link.href ? 'true' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={RESUME_URL} className="btn-secondary ml-3 py-2" target="_blank" rel="noopener noreferrer">
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-fg transition-colors hover:bg-white/5 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-line/10 lg:hidden">
          <ul className="section-container flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex items-center justify-between border-b border-line/10 py-3.5 font-display text-xl font-medium text-fg"
                  onClick={closeMenu}
                >
                  {link.label}
                  <span className={`h-1.5 w-1.5 rounded-full ${active === link.href ? 'bg-accent' : 'bg-transparent'}`} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_URL}
                className="btn-primary mt-5 w-full"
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
