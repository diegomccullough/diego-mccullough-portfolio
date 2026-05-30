export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="section-container">
        <h2 id="about-heading" className="section-heading">
          About
        </h2>
        <p className="section-subheading">Who I am and what I&apos;m working toward.</p>
        <div className="card mt-8 max-w-4xl">
          <p className="text-base leading-relaxed text-navy-700 sm:text-lg">
            Diego McCullough is a Computer Engineering student at Howard University with interests in
            software engineering, AI automation, data science, computer engineering, and startups. He
            focuses on using technology to expand access to opportunity. As an African American and
            Venezuelan engineer, his background has shaped a commitment to helping underrepresented
            students succeed in STEM. He plans to pursue advanced work in computer engineering while
            continuing to build tools that solve real problems for students and communities.
          </p>
        </div>
      </div>
    </section>
  )
}
