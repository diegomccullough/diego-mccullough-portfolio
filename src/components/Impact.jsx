const impactPoints = [
  {
    title: 'College Access Through CollegeSwipe',
    text: 'Building CollegeSwipe to help students discover colleges, compare fit, and access scholarship opportunities through a practical, student-centered platform.',
  },
  {
    title: 'STEM Leadership & Mentorship',
    text: 'Leading and contributing through NSBE, SHPE, and IEEE while supporting mentorship, outreach, and professional development for engineering students.',
  },
  {
    title: 'Supporting Underrepresented Students in STEM',
    text: 'Focused on helping Black and Hispanic students navigate STEM pathways with confidence, community, and access to opportunity.',
  },
  {
    title: 'Technical Skills + Community Impact',
    text: 'Combining software engineering, AI automation, and computer engineering fundamentals with work that creates measurable value for students and communities.',
  },
]

export default function Impact() {
  return (
    <section id="impact" className="py-16 sm:py-20" aria-labelledby="impact-heading">
      <div className="section-container">
        <h2 id="impact-heading" className="section-heading">
          Impact
        </h2>
        <p className="section-subheading">
          Using technology and leadership to expand access and support students in STEM.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {impactPoints.map((point) => (
            <div key={point.title} className="card border-l-4 border-l-accent">
              <h3 className="font-bold text-navy-900">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
