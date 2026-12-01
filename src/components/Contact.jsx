import {
  COLLEGESWIPE_APP_STORE_URL,
  COLLEGESWIPE_INSTAGRAM_URL,
  COLLEGESWIPE_WEBSITE_URL,
  EMAIL,
  EMAIL_MAILTO,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from '../data/links'
import { IconArrowUpRight, IconDocument, IconGithub, IconInstagram, IconLinkedIn, IconMail } from './Icons'
import SectionHeading from './SectionHeading'

const contactLinks = [
  { label: 'Email', value: EMAIL, href: EMAIL_MAILTO, icon: IconMail },
  { label: 'LinkedIn', value: 'diego-mccullough', href: LINKEDIN_URL, icon: IconLinkedIn, external: true },
  { label: 'GitHub', value: 'diegomccullough', href: GITHUB_URL, icon: IconGithub, external: true },
  { label: 'Résumé', value: 'Download PDF', href: RESUME_URL, icon: IconDocument, external: true },
  {
    label: 'CollegeSwipe Instagram',
    value: '@collegeswipe1',
    href: COLLEGESWIPE_INSTAGRAM_URL,
    icon: IconInstagram,
    external: true,
  },
]

const liveProducts = [
  { label: 'CollegeSwipe website', href: COLLEGESWIPE_WEBSITE_URL },
  { label: 'CollegeSwipe on the App Store', href: COLLEGESWIPE_APP_STORE_URL },
]

export default function Contact() {
  return (
    <section id="contact" className="section overflow-hidden border-t border-line/10" aria-labelledby="contact-heading">
      <div
        className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.10),transparent)]"
        aria-hidden="true"
      />
      <div className="section-container relative">
        <SectionHeading
          id="contact-heading"
          index="06"
          eyebrow="Contact"
          title="Let’s talk internships and building"
          description="Open to software engineering, computer engineering, AI/data, and technology internship opportunities."
        />

        <div className="mt-10 flex flex-wrap gap-3" data-reveal>
          <a href={EMAIL_MAILTO} className="btn-primary px-6 py-3 text-base">
            <IconMail className="h-4 w-4" />
            {EMAIL}
          </a>
        </div>

        <ul className="mt-16 border-b border-line/15">
          {contactLinks.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label} data-reveal>
                <a
                  href={item.href}
                  className="group flex items-center gap-5 border-t border-line/15 py-5 transition-colors duration-300 sm:gap-8"
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0 text-faint transition-colors duration-300 group-hover:text-accent" />
                  <span className="w-28 shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint sm:w-56">
                    {item.label}
                  </span>
                  <span className="min-w-0 flex-1 break-all font-display text-lg font-medium tracking-tight text-fg transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-2xl">
                    {item.value}
                  </span>
                  <IconArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center" data-reveal>
          <h3 className="case-label">Live products</h3>
          <ul className="flex flex-wrap gap-2.5">
            {liveProducts.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="btn-secondary py-2 text-xs sm:text-sm" target="_blank" rel="noopener noreferrer">
                  {item.label}
                  <IconArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
