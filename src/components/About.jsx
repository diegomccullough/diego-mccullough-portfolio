import { ABOUT_PARAGRAPHS } from '../data/profile'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="section-container">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Engineer, builder, and product-minded founder"
          description="A concise snapshot for recruiters and hiring managers evaluating internship fit."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-base leading-relaxed text-navy-700 sm:text-lg">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-semibold text-navy-900">Currently</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-600">
              <li>Building and iterating CollegeSwipe after iOS launch</li>
              <li>Studying Computer Engineering at Howard University</li>
              <li>Seeking software, computer engineering, AI, and technology internships</li>
              <li>Open to teams shipping consumer products, platforms, and creative tech</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
