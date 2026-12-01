import ArchitectureDiagram from './ArchitectureDiagram'
import { IconArrowUpRight } from './Icons'
import SectionHeading from './SectionHeading'
import VideoDemo, { hasPlayableVideo } from './VideoDemo'
import { collegeswipe } from '../data/projects'

function Shot({ image, className = '', eager = false }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line/15 ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        className="w-full"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}

export default function FeaturedCollegeSwipe() {
  const showWalkthrough = hasPlayableVideo(collegeswipe.walkthroughVideo)

  return (
    <section
      id={collegeswipe.id}
      className="section border-y border-line/10 bg-surface/40"
      aria-labelledby="collegeswipe-heading"
    >
      {/* Soft cinematic light behind the flagship */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(var(--accent)/0.10),transparent)]"
        aria-hidden="true"
      />
      <div className="section-container relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="collegeswipe-heading"
            index="02"
            eyebrow={collegeswipe.eyebrow}
            title={collegeswipe.title}
            description={collegeswipe.oneLiner}
          />
          <div className="shrink-0 lg:pb-1" data-reveal style={{ '--reveal-delay': '120ms' }}>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-2 text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {collegeswipe.status}
              </span>
              <span>{collegeswipe.role}</span>
              <span aria-hidden="true">·</span>
              <span>{collegeswipe.period}</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {collegeswipe.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={link.primary ? 'btn-primary' : 'btn-secondary'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <IconArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 lg:grid-cols-4" data-reveal>
          {collegeswipe.metrics.map((metric, i) => (
            <div key={metric.label} className={`flex flex-col-reverse justify-end border-l border-line/15 pl-5 ${i === 0 ? 'lg:border-l-accent/70' : ''}`}>
              <dt className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                {metric.label}
              </dt>
              <dd className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="case-label">Problem</h3>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{collegeswipe.problem}</p>
            <h3 className="case-label mt-10">Product response</h3>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{collegeswipe.solution}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line/15 bg-surface shadow-sm">
            <img
              src={collegeswipe.images[0].src}
              alt={collegeswipe.images[0].alt}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 w-full max-w-sm">
            <VideoDemo
              src={collegeswipe.promoVideo.src}
              poster={collegeswipe.promoVideo.poster}
              title={collegeswipe.promoVideo.title}
              caption={collegeswipe.promoVideo.caption}
              externalUrl={collegeswipe.promoVideo.externalUrl}
            />
        </div>

        <div className="mt-24">
          <h3 className="case-label" data-reveal>Application surfaces</h3>
          <Shot image={collegeswipe.images[1]} className="mt-6" />
          <ol className="mt-10 grid gap-x-12 sm:grid-cols-2" data-reveal>
            {collegeswipe.functionality.map((item, i) => (
              <li key={item} className="flex gap-4 border-t border-line/10 py-4 text-[0.95rem] leading-relaxed text-muted">
                <span className="font-mono text-xs leading-7 text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div data-reveal>
              <h3 className="case-label">Architecture</h3>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Mobile client, managed backend, relational data, and a cleaned public-education dataset
                assembled into a production App Store release.
              </p>
            </div>
            <div className="mt-6">
              <ArchitectureDiagram />
            </div>
            <ul className="bullet-list mt-6 text-sm" data-reveal>
              {collegeswipe.architectureNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
          <div>
            <div data-reveal>
              <h3 className="case-label">Technology stack</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {collegeswipe.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <h3 className="case-label mt-12" data-reveal>Engineering challenges</h3>
            <div className="mt-5 divide-y divide-line/10 border-y border-line/10">
              {collegeswipe.challenges.map((item) => (
                <div key={item.title} className="py-5" data-reveal>
                  <h4 className="font-display text-lg font-semibold tracking-tight text-fg">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-line/10 pt-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <h3 className="case-label">Diego&apos;s contributions</h3>
            <ul className="bullet-list mt-5">
              {collegeswipe.contributions.diego.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ '--reveal-delay': '100ms' }}>
            <h3 className="case-label">Collaborator</h3>
            <ul className="bullet-list mt-5 [&>li]:before:bg-faint">
              {collegeswipe.contributions.collaborator.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-faint">{collegeswipe.contributions.note}</p>
          </div>
        </div>

        <div className="mt-24 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div data-reveal>
              <h3 className="case-label">Results &amp; impact</h3>
              <ul className="bullet-list mt-5">
                {collegeswipe.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <Shot image={collegeswipe.images[3]} />
        </div>

        {showWalkthrough ? (
          <div className="mt-24" data-reveal>
            <h3 className="case-label">Technical walkthrough</h3>
            <p className="mt-4 max-w-2xl text-sm text-muted">{collegeswipe.walkthroughVideo.caption}</p>
            <VideoDemo
              className="mt-6 max-w-3xl"
              src={collegeswipe.walkthroughVideo.src}
              poster={collegeswipe.walkthroughVideo.poster}
              title={collegeswipe.walkthroughVideo.title}
              caption="Engineering walkthrough of CollegeSwipe."
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}
