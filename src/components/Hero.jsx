import { EMAIL_MAILTO, RESUME_URL } from '../data/links'

const tags = [
  'Software Engineering',
  'AI Automation',
  'Computer Engineering',
  'Data Science',
  'Startups',
]

export default function Hero() {
  return (
    <section className="border-b border-slate-200/80 bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24" aria-labelledby="hero-heading">
      <div className="section-container">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Howard University</p>
        <h1 id="hero-heading" className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
          Diego McCullough
        </h1>
        <p className="mt-2 text-xl font-semibold text-navy-700 sm:text-2xl">
          Computer Engineering Student &amp; Founder
        </p>
        <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-navy-800 sm:text-xl">
          Computer Engineering student building software, AI tools, and student-centered technology.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-600 sm:text-lg">
          I&apos;m a Howard University Computer Engineering student, CollegeSwipe founder, and AI/startup
          builder focused on creating practical technology that expands access to opportunity.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href={RESUME_URL} className="btn-secondary" target="_blank" rel="noopener noreferrer">
            Download Resume
          </a>
          <a href={EMAIL_MAILTO} className="btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="list" aria-label="Focus areas">
          {tags.map((tag) => (
            <span key={tag} className="tag" role="listitem">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
