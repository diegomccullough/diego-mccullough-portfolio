import {
  COLLEGESWIPE_INSTAGRAM_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from '../data/links'
import { IconGithub, IconInstagram, IconLinkedIn } from './Icons'

const socialLinks = [
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: IconLinkedIn },
  { label: 'GitHub', href: GITHUB_URL, icon: IconGithub },
  { label: 'CollegeSwipe on Instagram', href: COLLEGESWIPE_INSTAGRAM_URL, icon: IconInstagram },
]

export default function Footer() {
  return (
    <footer className="border-t border-line/10 py-10">
      <div className="section-container flex flex-col gap-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Diego McCullough. Built with React, Tailwind CSS, and Vite.</p>
        <div className="flex items-center gap-5">
          <a href={RESUME_URL} className="link text-muted" target="_blank" rel="noopener noreferrer">
            Download résumé (PDF)
          </a>
          <span className="h-4 w-px bg-line/20" aria-hidden="true" />
          <div className="flex items-center gap-1">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-white/5 hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <Icon className="h-[1.1rem] w-[1.1rem]" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
