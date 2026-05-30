import {
  COLLEGESWIPE_APP_STORE_URL,
  COLLEGESWIPE_WEBSITE_URL,
  DEMO_VIDEO_URL,
  GITHUB_URL,
} from '../data/links'
import { IconExternal } from './Icons'

const projects = [
  {
    title: 'CollegeSwipe',
    role: 'Founder / Developer',
    description:
      'A live college discovery platform that helps students explore schools, compare fit, discover scholarships, and build a smarter college list through a swipe-based experience. Available on the App Store.',
    tags: ['React Native', 'Supabase', 'Product Strategy', 'College Access', 'Startup'],
    links: [
      { label: 'Website', href: COLLEGESWIPE_WEBSITE_URL, external: true },
      { label: 'App Store', href: COLLEGESWIPE_APP_STORE_URL, external: true },
      { label: 'Demo Video', href: DEMO_VIDEO_URL, external: true },
    ],
    featured: true,
  },
  {
    title: 'EzClickAI',
    role: 'Co-Founder / AI Automation Builder',
    description:
      'AI automation and chatbot solutions designed to help businesses improve customer communication, lead capture, and workflow efficiency.',
    tags: ['AI Automation', 'Chatbots', 'Workflow Tools', 'Business Systems'],
    links: [],
  },
  {
    title: 'Technical Engineering Projects',
    role: 'Computer Engineering Student',
    description:
      'Programming and engineering work focused on C++, Python, numerical methods, circuit analysis, differential equations, database-backed apps, and problem-solving.',
    tags: ['C++', 'Python', 'Engineering', 'Data', 'Problem Solving'],
    links: [{ label: 'GitHub', href: GITHUB_URL, external: true }],
  },
  {
    title: 'Civetta LLC',
    role: 'Founder',
    description:
      'An e-commerce and product strategy project focused on store design, product positioning, bundle pricing, upsells, branding, and customer experience.',
    tags: ['Shopify', 'E-commerce', 'Branding', 'Product Strategy'],
    links: [],
  },
  {
    title: 'Booz Allen Summer Games — CodeCraft',
    role: 'Summer Games Participant',
    description:
      'A team-based project focused on comparing AI-generated code with manual development across speed, debugging, quality, and implementation tradeoffs.',
    tags: ['AI Tools', 'Software Development', 'Team Collaboration', 'Technical Analysis'],
    links: [],
  },
]

function ProjectCard({ project }) {
  return (
    <article className={`card flex flex-col ${project.featured ? 'ring-1 ring-accent/20' : ''}`}>
      {project.featured && (
        <span className="mb-3 inline-flex w-fit rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
          Live on App Store
        </span>
      )}
      <h3 className="text-lg font-bold text-navy-900">{project.title}</h3>
      <p className="mt-1 text-sm font-medium text-accent">{project.role}</p>
      <p className="mt-3 flex-grow text-sm leading-relaxed text-navy-600">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      {project.links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="btn-secondary gap-1.5 py-2 text-xs sm:text-sm"
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
              {link.external && <IconExternal className="h-3.5 w-3.5" />}
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-slate-200/80 bg-white py-16 sm:py-20" aria-labelledby="projects-heading">
      <div className="section-container">
        <h2 id="projects-heading" className="section-heading">
          Featured Projects
        </h2>
        <p className="section-subheading">
          Software, AI, engineering, and startup work focused on real-world impact.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
