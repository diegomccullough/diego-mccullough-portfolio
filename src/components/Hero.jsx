import { EMAIL_MAILTO, RESUME_URL } from '../data/links'
import { HERO_HIGHLIGHTS, PROFILE } from '../data/profile'
import { IconArrowDown } from './Icons'

function PhoneShot({ name, alt, sizes = '280px', eager = false, className = '' }) {
  const base = `/images/collegeswipe/${name}`
  return (
    <div className={`phone ${className}`}>
      <img
        src={`${base}-720.webp`}
        srcSet={`${base}-360.webp 360w, ${base}-720.webp 720w`}
        sizes={sizes}
        width="720"
        height="1280"
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </div>
  )
}

function ProductPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem]">
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
      <div className="group relative aspect-[4/5]">
        <PhoneShot
          name="matches"
          alt="CollegeSwipe matches screen comparing schools by admit chance and tuition"
          sizes="(min-width: 640px) 192px, 160px"
          className="absolute right-[3%] top-0 w-[46%] rotate-[7deg] opacity-90 transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:rotate-[9deg]"
        />
        <PhoneShot
          name="swipe"
          alt="CollegeSwipe swipe screen showing a college card with acceptance rate, tuition, and size"
          sizes="(min-width: 640px) 216px, 184px"
          eager
          className="absolute left-[8%] top-[7%] z-10 w-[52%] -rotate-[4deg] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:-rotate-[5deg]"
        />
        <div className="absolute bottom-[3%] left-0 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d1730]/90 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-24px_rgba(13,23,48,0.35)] backdrop-blur">
          <img src="/images/collegeswipe/logo-96.webp" alt="" width="40" height="40" className="h-10 w-10 rounded-xl" />
          <div className="leading-tight">
            <p className="font-display text-sm font-semibold text-white">CollegeSwipe</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Live on the App Store
            </p>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Screens from the CollegeSwipe iOS app.</figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16" aria-labelledby="hero-heading">
      {/* Atmosphere: one soft light source + a faint engineering grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-[20%] -top-[30%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.16),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(var(--line)/0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)/0.07) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="section-container relative pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div className="min-w-0">
            <p className="eyebrow hero-rise" style={{ '--d': '0ms' }}>
              {PROFILE.school} · {PROFILE.degree} · {PROFILE.graduation}
            </p>
            <h1
              id="hero-heading"
              className="hero-rise mt-6 font-display text-[clamp(3.1rem,10vw,7.25rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-fg"
              style={{ '--d': '80ms' }}
            >
              Diego
              <br />
              McCullough<span className="text-accent">.</span>
            </h1>
            <p
              className="hero-rise mt-8 max-w-xl font-display text-xl font-medium leading-snug tracking-[-0.01em] text-fg sm:text-2xl"
              style={{ '--d': '180ms' }}
            >
              {PROFILE.headline}
            </p>
            <p
              className="hero-rise mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]"
              style={{ '--d': '260ms' }}
            >
              {PROFILE.summary} Co-founder of CollegeSwipe, former Booz Allen Hamilton Data Science
              Intern, and BisonHacks Ticketmaster track winner.
            </p>

            <div className="hero-rise mt-10 flex flex-wrap gap-3" style={{ '--d': '340ms' }}>
              <a href="#collegeswipe" className="btn-primary">
                View CollegeSwipe
                <IconArrowDown className="btn-arrow h-4 w-4" />
              </a>
              <a href={RESUME_URL} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                Download résumé
              </a>
              <a href={EMAIL_MAILTO} className="btn-secondary">
                Contact
              </a>
            </div>
          </div>

          <ProductPreview />
        </div>

        <dl className="hero-rise mt-20 grid grid-cols-2 gap-y-8 border-t border-line/15 pt-8 lg:grid-cols-4" style={{ '--d': '460ms' }}>
          {HERO_HIGHLIGHTS.map((item, i) => (
            <div key={item.label} className={`pr-4 ${i % 2 ? 'pl-4 sm:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-line/15 lg:pl-6' : ''}`}>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">{item.label}</dt>
              <dd className="mt-2 font-display text-lg font-semibold tracking-tight text-fg">{item.value}</dd>
              <p className="mt-1 text-sm leading-snug text-muted">{item.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
