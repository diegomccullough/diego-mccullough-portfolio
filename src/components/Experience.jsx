import { affiliations, experiences } from '../data/experience'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Professional and engineering experience"
          description="Internship, founder, mentoring, and campus leadership roles—with confidential client details omitted."
        />

        <ol className="relative mt-10 space-y-6">
          <div
            className="absolute left-[7px] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-slate-200 sm:block"
            aria-hidden="true"
          />
          {experiences.map((item) => (
            <li key={`${item.org}-${item.title}`} className="relative sm:pl-10">
              <span
                className="absolute left-0 top-2.5 hidden h-4 w-4 rounded-full border-2 border-accent bg-white sm:block"
                aria-hidden="true"
              />
              <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                    <p className="text-sm font-medium text-accent">{item.org}</p>
                    {item.location ? (
                      <p className="mt-1 text-sm text-navy-500">{item.location}</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-sm font-medium text-navy-500">{item.period}</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-navy-700">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-500">
            Affiliations &amp; programs
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {affiliations.map((name) => (
              <li key={name} className="tag">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
