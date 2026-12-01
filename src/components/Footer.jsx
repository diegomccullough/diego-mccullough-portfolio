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
    <footer className="border-t border-slate-200 bg-navy-900 py-10 text-slate-300">
      <div className="section-container flex flex-col items-center gap-5 text-center text-sm">
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
        <a
          href={RESUME_URL}
          className="text-slate-200 underline-offset-4 hover:text-white hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download résumé (PDF)
        </a>
        <p>&copy; {new Date().getFullYear()} Diego McCullough. Built with React, Tailwind CSS, and Vite.</p>
      </div>
    </footer>
  )
}
