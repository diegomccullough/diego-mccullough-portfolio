import { EMAIL, EMAIL_MAILTO, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../data/links'
import { IconDocument, IconGithub, IconLinkedIn, IconMail } from './Icons'

const contactLinks = [
  {
    label: 'Email',
    value: EMAIL,
    href: EMAIL_MAILTO,
    icon: IconMail,
  },
  {
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: LINKEDIN_URL,
    icon: IconLinkedIn,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'View repositories',
    href: GITHUB_URL,
    icon: IconGithub,
    external: true,
  },
  {
    label: 'Resume',
    value: 'Download PDF',
    href: RESUME_URL,
    icon: IconDocument,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="border-t border-slate-200/80 bg-white py-16 sm:py-20" aria-labelledby="contact-heading">
      <div className="section-container">
        <h2 id="contact-heading" className="section-heading">
          Let&apos;s Connect
        </h2>
        <p className="section-subheading max-w-3xl">
          I&apos;m open to software engineering, AI automation, computer engineering, data science,
          startup, scholarship, and networking opportunities.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactLinks.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                className="card group flex flex-col items-start gap-3 transition-colors hover:border-accent/40"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{item.label}</p>
                  <p className="mt-1 text-sm text-navy-600">{item.value}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
