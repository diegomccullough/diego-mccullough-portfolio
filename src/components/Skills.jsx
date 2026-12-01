import { skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section-container">
        <SectionHeading
          id="skills-heading"
          index="05"
          eyebrow="Skills"
          title="Technical toolkit"
          description="Grouped by how I actually use them—no arbitrary percentages."
        />
        <div className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className="border-t border-line/15 py-7"
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
            >
              <h3 className="font-display text-lg font-semibold tracking-tight text-fg">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="tag transition-colors duration-300 hover:border-accent/50 hover:text-fg">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
