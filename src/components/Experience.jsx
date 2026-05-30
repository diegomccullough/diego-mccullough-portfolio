const experiences = [
  {
    title: 'Founder / Developer',
    org: 'CollegeSwipe',
    period: 'Present',
    description:
      'Built and launched a college discovery platform helping students explore schools, compare fit, and access scholarship opportunities.',
  },
  {
    title: 'Co-Founder',
    org: 'EzClickAI',
    period: 'Present',
    description:
      'Develop AI automation and chatbot solutions that improve customer communication, lead capture, and business workflows.',
  },
  {
    title: 'Founder',
    org: 'Civetta LLC',
    period: 'Present',
    description:
      'Led e-commerce strategy including store design, product positioning, pricing, branding, and customer experience.',
  },
  {
    title: 'Summer Games Participant',
    org: 'Booz Allen — CodeCraft: AI vs. Human Development',
    period: 'Summer',
    description:
      'Collaborated on a team project analyzing tradeoffs between AI-generated and manually written code across quality and implementation.',
  },
  {
    title: 'Computer Engineering Student',
    org: 'Howard University',
    period: 'Present',
    description:
      'Coursework and projects spanning programming, circuits, differential equations, numerical methods, and engineering problem-solving.',
  },
  {
    title: 'Vice President / Student Leader',
    org: 'National Society of Black Engineers (NSBE)',
    period: 'Present',
    description:
      'Support chapter programming, mentorship, and professional development for students in engineering and technology.',
  },
  {
    title: 'Member',
    org: 'Society of Hispanic Professional Engineers (SHPE)',
    period: 'Present',
    description:
      'Engage in STEM community building, networking, and professional growth opportunities.',
  },
  {
    title: 'Involvement',
    org: 'IEEE',
    period: 'Present',
    description:
      'Participate in engineering community activities and technical learning opportunities.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20" aria-labelledby="experience-heading">
      <div className="section-container">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <p className="section-subheading">Building, leading, and learning across engineering and startups.</p>

        <div className="relative mt-10">
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-0.5 bg-slate-200 sm:block" aria-hidden="true" />
          <ul className="space-y-6">
            {experiences.map((item) => (
              <li key={`${item.org}-${item.title}`} className="relative sm:pl-10">
                <span
                  className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-2 border-accent bg-white sm:block"
                  aria-hidden="true"
                />
                <div className="card">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-bold text-navy-900">{item.title}</h3>
                      <p className="text-sm font-medium text-accent">{item.org}</p>
                    </div>
                    <span className="text-sm font-medium text-navy-500">{item.period}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
