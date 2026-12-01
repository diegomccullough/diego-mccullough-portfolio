import ArchitectureDiagram from './ArchitectureDiagram'
import { IconExternal } from './Icons'
import SectionHeading from './SectionHeading'
import VideoDemo, { hasPlayableVideo } from './VideoDemo'
import { collegeswipe } from '../data/projects'

export default function FeaturedCollegeSwipe() {
  const showWalkthrough = hasPlayableVideo(collegeswipe.walkthroughVideo)

  return (
    <section
      id={collegeswipe.id}
      className="border-y border-slate-200/80 bg-white py-16 sm:py-20"
      aria-labelledby="collegeswipe-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="collegeswipe-heading"
          eyebrow={collegeswipe.eyebrow}
          title={collegeswipe.title}
          description={collegeswipe.oneLiner}
        />

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-navy-600">
          <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">
            {collegeswipe.status}
          </span>
          <span>{collegeswipe.role}</span>
          <span aria-hidden="true">·</span>
          <span>{collegeswipe.period}</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {collegeswipe.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={link.primary ? 'btn-primary gap-1.5' : 'btn-secondary gap-1.5'}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <IconExternal className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collegeswipe.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                {metric.label}
              </dt>
              <dd className="mt-2 font-display text-2xl font-semibold text-navy-900">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="case-label">Problem</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-700">{collegeswipe.problem}</p>
            <h3 className="case-label mt-8">Product response</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-700">{collegeswipe.solution}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-sm">
            <img
              src={collegeswipe.images[0].src}
              alt={collegeswipe.images[0].alt}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-12">
          <h3 className="case-label">Application surfaces</h3>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <img
              src={collegeswipe.images[1].src}
              alt={collegeswipe.images[1].alt}
              className="w-full"
              loading="lazy"
            />
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {collegeswipe.functionality.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="case-label">Architecture</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-700">
              Mobile client, managed backend, relational data, and a cleaned public-education dataset
              assembled into a production App Store release.
            </p>
            <div className="mt-5">
              <ArchitectureDiagram />
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-navy-600">
              {collegeswipe.architectureNotes.map((note) => (
                <li key={note} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="case-label">Technology stack</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {collegeswipe.stack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
            <h3 className="case-label mt-8">Engineering challenges</h3>
            <div className="mt-4 space-y-4">
              {collegeswipe.challenges.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h4 className="font-semibold text-navy-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="case-label">Diego&apos;s contributions</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-700">
              {collegeswipe.contributions.diego.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="case-label">Collaborator</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-700">
              {collegeswipe.contributions.collaborator.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-navy-500">
              {collegeswipe.contributions.note}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="case-label">Results &amp; impact</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-700">
              {collegeswipe.impact.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={collegeswipe.images[3].src}
                alt={collegeswipe.images[3].alt}
                className="w-full"
                loading="lazy"
              />
            </div>
          </div>
          <VideoDemo
            src={collegeswipe.promoVideo.src}
            poster={collegeswipe.promoVideo.poster}
            title={collegeswipe.promoVideo.title}
            caption={collegeswipe.promoVideo.caption}
            externalUrl={collegeswipe.promoVideo.externalUrl}
          />
        </div>

        {showWalkthrough ? (
          <div className="mt-12">
            <h3 className="case-label">Technical walkthrough</h3>
            <p className="mt-3 max-w-2xl text-sm text-navy-600">
              {collegeswipe.walkthroughVideo.caption}
            </p>
            <VideoDemo
              className="mt-5 max-w-3xl"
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
