import { useEffect, useRef } from 'react'
import { EMAIL_MAILTO, RESUME_URL } from '../data/links'
import { HERO_HIGHLIGHTS, PROFILE } from '../data/profile'
import { IconArrowDown } from './Icons'

/** Subtle layered depth: phone drifts with pointer + scroll. Disabled for reduced motion. */
function useParallax(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let px = 0
    let py = 0
    let frame = 0
    const apply = () => {
      frame = 0
      const scroll = Math.min(window.scrollY, 800)
      el.style.setProperty('--tx', `${px * 10}px`)
      el.style.setProperty('--ty', `${py * 10 - scroll * 0.08}px`)
      el.style.setProperty('--rx', `${-py * 4}deg`)
      el.style.setProperty('--ry', `${px * 5}deg`)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onPointer = (e) => {
      if (e.pointerType !== 'mouse') return
      px = e.clientX / window.innerWidth - 0.5
      py = e.clientY / window.innerHeight - 0.5
      schedule()
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

export default function Hero() {
  const visualRef = useRef(null)
  useParallax(visualRef)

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
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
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

          <figure className="hero-rise relative mx-auto w-full max-w-[19rem] sm:max-w-sm" style={{ '--d': '220ms' }}>
            <div
              ref={visualRef}
              className="relative will-change-transform"
              style={{
                transform:
                  'perspective(1200px) translate3d(var(--tx,0),var(--ty,0),0) rotateX(var(--rx,0)) rotateY(var(--ry,0))',
                transition: 'transform 600ms var(--ease-out)',
              }}
            >
              <div
                className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.22),transparent)] blur-2xl"
                aria-hidden="true"
              />
              <div className="media-frame rounded-[2rem] p-1.5">
                <img
                  src="/projects/collegeswipe/phone-swipe.jpg"
                  alt="CollegeSwipe iOS swipe card interface"
                  className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-top"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="mt-5 flex items-center justify-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint lg:justify-start">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Flagship product: CollegeSwipe on iOS
            </figcaption>
          </figure>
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
