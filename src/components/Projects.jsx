import { IconArrowUpRight } from './Icons'
import SectionHeading from './SectionHeading'
import { projectCaseStudies, projectIndex } from '../data/projects'

function Block({ label, children, className = '' }) {
  return (
    <div className={className}>
      <h4 className="case-label">{label}</h4>
      <div className="mt-4">{children}</div>
    </div>
  )
}

function CaseStudy({ project, number }) {
  return (
    <article id={project.id} className="scroll-mt-24 border-t border-line/15 pt-12 sm:pt-16" data-reveal>
      <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
        {/* Left rail: identity, sticky on desktop for easy skimming */}
        <header className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs text-faint">{number}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
            <span className="text-accent">{project.status}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted">{project.oneLiner}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
          {project.links?.length ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="btn-secondary px-4 py-2 text-xs sm:text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <IconArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <div className="space-y-12">
          {project.images?.[0] ? (
            <div className="media-frame">
              <img
                src={project.images[0].src}
                alt={project.images[0].alt}
                width="1440"
                height="900"
                className="h-auto w-full"
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}

          <div className="grid gap-10 sm:grid-cols-2">
            <Block label="Problem">
              <p className="text-[0.95rem] leading-relaxed text-muted">{project.problem}</p>
            </Block>
            <Block label="Approach">
              <p className="text-[0.95rem] leading-relaxed text-muted">{project.solution}</p>
            </Block>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <Block label="My contributions">
              <ul className="bullet-list">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Block>
            {project.implementation ? (
              <Block label="Implementation">
                <ul className="bullet-list [&>li]:before:bg-faint">
                  {project.implementation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Block>
            ) : null}
            {project.outcomes ? (
              <Block label="Outcomes">
                <ul className="bullet-list">
                  {project.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Block>
            ) : null}
          </div>

          {project.implemented ? (
            <Block label="Implemented vs planned">
              <div className="grid gap-px overflow-hidden rounded-frame border border-line/15 bg-line/15 sm:grid-cols-2">
                <div className="bg-surface p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                    Implemented / in build
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-fg/90">
                    {project.implemented.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-bg p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">Planned</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {project.planned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Block>
          ) : null}

          {project.challenges?.length ? (
            <Block label="Trade-offs & challenges">
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {project.challenges.map((item) => (
                  <li
                    key={typeof item === 'string' ? item : item.title}
                    className="border-t border-line/10 py-4 text-sm leading-relaxed text-muted"
                  >
                    {typeof item === 'string' ? (
                      item
                    ) : (
                      <>
                        <p className="font-semibold text-fg">{item.title}</p>
                        <p className="mt-1.5">{item.text}</p>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const index = projectIndex.filter((item) => item.id !== 'collegeswipe')

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="section-container">
        <SectionHeading
          id="projects-heading"
          index="03"
          eyebrow="Selected work"
          title="Additional engineering case studies"
          description="Quality over quantity: each project includes problem, role, stack, implementation notes, and outcomes."
        />

        <nav aria-label="Project index" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {index.map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              className="tile group"
              data-reveal
              style={{ '--reveal-delay': `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">
                  {item.badge}
                </span>
                <IconArrowUpRight className="h-4 w-4 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>
            </a>
          ))}
        </nav>

        <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
          {projectCaseStudies.map((project, i) => (
            <CaseStudy key={project.id} project={project} number={`03.${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
