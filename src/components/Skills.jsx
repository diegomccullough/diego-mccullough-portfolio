const skillGroups = [
  {
    title: 'Software',
    skills: ['JavaScript', 'React', 'React Native', 'Python', 'C++', 'Supabase', 'Git', 'GitHub'],
  },
  {
    title: 'AI / Automation',
    skills: [
      'AI chatbots',
      'Workflow automation',
      'Prompt engineering',
      'AI-assisted development',
      'Business automation',
    ],
  },
  {
    title: 'Engineering / Data',
    skills: [
      'Circuit analysis',
      'Differential equations',
      'Numerical methods',
      'Data analysis',
      'Problem solving',
    ],
  },
  {
    title: 'Product / Leadership',
    skills: [
      'Startup building',
      'Product strategy',
      'User research',
      'Outreach',
      'Fundraising',
      'Mentorship',
      'Public speaking',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="border-t border-slate-200/80 bg-white py-16 sm:py-20" aria-labelledby="skills-heading">
      <div className="section-container">
        <h2 id="skills-heading" className="section-heading">
          Skills
        </h2>
        <p className="section-subheading">Technical, analytical, and leadership strengths across engineering and product.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h3 className="text-base font-bold text-navy-900">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <span className="tag">{skill}</span>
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
