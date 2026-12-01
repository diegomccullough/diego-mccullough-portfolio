import { ABOUT_PARAGRAPHS } from '../data/profile'
import SectionHeading from './SectionHeading'

const currently = [
  'Building and iterating CollegeSwipe after iOS launch',
  'Studying Computer Engineering at Howard University',
  'Seeking software, computer engineering, AI, and technology internships',
  'Open to teams shipping consumer products, platforms, and creative tech',
]

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="section-container">
        <SectionHeading
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Engineer, builder, and product-minded founder"
          description="A concise snapshot for recruiters and hiring managers evaluating internship fit."
        />
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
          <div className="space-y-6 text-base leading-[1.75] text-muted sm:text-lg" data-reveal>
            {ABOUT_PARAGRAPHS.map((paragraph, i) => (
              <p key={paragraph.slice(0, 32)} className={i === 0 ? 'text-fg' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
          <aside className="lg:border-l lg:border-line/15 lg:pl-10" data-reveal style={{ '--reveal-delay': '120ms' }}>
            <h3 className="case-label">Currently</h3>
            <ul className="mt-6">
              {currently.map((item) => (
                <li key={item} className="border-b border-line/10 py-4 text-[0.95rem] leading-relaxed text-fg/90 first:pt-0">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
