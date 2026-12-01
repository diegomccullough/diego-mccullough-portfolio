import { IconExternal } from './Icons'
import SectionHeading from './SectionHeading'
import { projectCaseStudies, projectIndex } from '../data/projects'

function CaseStudy({ project }) {
  return (
    <article
      id={project.id}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy-700">
          {project.status}
        </span>
        <p className="text-sm text-navy-500">{project.role}</p>
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">{project.title}</h3>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-navy-700">{project.oneLiner}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h4 className="case-label">Problem</h4>
          <p className="mt-3 text-sm leading-relaxed text-navy-600">{project.problem}</p>
          <h4 className="case-label mt-6">Approach</h4>
          <p className="mt-3 text-sm leading-relaxed text-navy-600">{project.solution}</p>
        </div>
        <div>
          <h4 className="case-label">Stack</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
          {project.images?.[0] ? (
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={project.images[0].src}
                alt={project.images[0].alt}
                className="w-full"
                loading="lazy"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <h4 className="case-label">My contributions</h4>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-700">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          {project.implementation ? (
            <div>
              <h4 className="case-label">Implementation</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-700">
                {project.implementation.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {project.implemented ? (
            <div>
              <h4 className="case-label">Implemented vs planned</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Implemented / in build
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-navy-700">
                    {project.implemented.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-dashed border-slate-300 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">Planned</p>
                  <ul className="mt-3 space-y-2 text-sm text-navy-600">
                    {project.planned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}
          {project.outcomes ? (
            <div>
              <h4 className="case-label">Outcomes</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-navy-700">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {project.challenges?.length ? (
        <div className="mt-8">
          <h4 className="case-label">Trade-offs &amp; challenges</h4>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.challenges.map((item) => (
              <li key={typeof item === 'string' ? item : item.title} className="rounded-xl border border-slate-200 p-4 text-sm text-navy-700">
                {typeof item === 'string' ? item : (
                  <>
                    <p className="font-semibold text-navy-900">{item.title}</p>
                    <p className="mt-2 text-navy-600">{item.text}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.links?.length ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="btn-secondary gap-1.5 py-2 text-xs sm:text-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <IconExternal className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      ) : null}

    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20" aria-labelledby="projects-heading">
      <div className="section-container">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected work"
          title="Additional engineering case studies"
          description="Quality over quantity: each project includes problem, role, stack, implementation notes, and outcomes."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectIndex
            .filter((item) => item.id !== 'collegeswipe')
            .map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-accent/40"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {item.badge}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.blurb}</p>
              </a>
            ))}
        </div>

        <div className="mt-10 space-y-8">
          {projectCaseStudies.map((project) => (
            <CaseStudy key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
