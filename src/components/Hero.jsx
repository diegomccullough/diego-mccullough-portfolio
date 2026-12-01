import { EMAIL_MAILTO, RESUME_URL } from '../data/links'
import { HERO_HIGHLIGHTS, PROFILE } from '../data/profile'

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-slate-200/80"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(16,42,67,0.08),_transparent_50%)]"
        aria-hidden="true"
      />
      <div className="section-container relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {PROFILE.school} · {PROFILE.degree} · {PROFILE.graduation}
            </p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-navy-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>
            <p className="mt-3 max-w-2xl text-xl font-medium text-navy-700 sm:text-2xl">
              {PROFILE.headline}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg">
              {PROFILE.summary} Co-founder of CollegeSwipe, former Booz Allen Hamilton Data Science
              Intern, and BisonHacks Ticketmaster track winner.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#collegeswipe" className="btn-primary">
                View CollegeSwipe
              </a>
              <a href={RESUME_URL} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                Download résumé
              </a>
              <a href={EMAIL_MAILTO} className="btn-secondary">
                Contact
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-navy-900 shadow-lg shadow-navy-900/10">
              <img
                src="/projects/collegeswipe/phone-swipe.jpg"
                alt="CollegeSwipe iOS swipe card interface"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-center text-sm text-navy-500 lg:text-left">
              Flagship product: CollegeSwipe on iOS
            </p>
          </div>
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                {item.label}
              </dt>
              <dd className="mt-2 font-display text-lg font-semibold text-navy-900">{item.value}</dd>
              <p className="mt-1 text-sm leading-snug text-navy-600">{item.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
