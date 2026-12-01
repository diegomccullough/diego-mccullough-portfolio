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
import { IconDocument, IconExternal, IconGithub, IconInstagram, IconLinkedIn, IconMail } from './Icons'
import SectionHeading from './SectionHeading'

const contactLinks = [
  {
    label: 'Email',
    value: EMAIL,
    href: EMAIL_MAILTO,
    icon: IconMail,
  },
  {
    label: 'LinkedIn',
    value: 'diego-mccullough',
    href: LINKEDIN_URL,
    icon: IconLinkedIn,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'diegomccullough',
    href: GITHUB_URL,
    icon: IconGithub,
    external: true,
  },
  {
    label: 'Résumé',
    value: 'Download PDF',
    href: RESUME_URL,
    icon: IconDocument,
    external: true,
  },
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
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let’s talk internships and building"
          description="Open to software engineering, computer engineering, AI/data, and technology internship opportunities."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {contactLinks.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition-colors hover:border-accent/40"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{item.label}</p>
                  <p className="mt-1 break-all text-sm text-navy-600">{item.value}</p>
                </div>
              </a>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-sm font-semibold text-navy-900">Live products</h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {liveProducts.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="btn-secondary gap-1.5 py-2 text-xs sm:text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                  <IconExternal className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
