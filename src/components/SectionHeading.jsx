export default function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="section-heading mt-2">
        {title}
      </h2>
      {description ? <p className="section-subheading">{description}</p> : null}
    </div>
  )
}
