import { affiliations, experiences } from '../data/experience'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="section border-t border-line/10 bg-surface/40"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Professional and engineering experience"
          description="Internship, founder, mentoring, and campus leadership roles—with confidential client details omitted."
        />

        <ol className="mt-14 border-b border-line/10">
          {experiences.map((item) => (
            <li
              key={`${item.org}-${item.title}`}
              className="group grid gap-4 border-t border-line/10 py-10 transition-colors duration-500 md:grid-cols-[13rem_1fr] md:gap-12"
              data-reveal
            >
              <p className="font-mono text-xs leading-6 text-faint transition-colors duration-500 group-hover:text-accent">
                {item.period}
              </p>
              <article>
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {item.org}
                  {item.location ? <span className="font-normal text-faint"> · {item.location}</span> : null}
                </p>
                <ul className="bullet-list mt-5 max-w-3xl">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-6 md:grid-cols-[13rem_1fr] md:gap-12" data-reveal>
          <h3 className="case-label">Affiliations &amp; programs</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            {affiliations.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
