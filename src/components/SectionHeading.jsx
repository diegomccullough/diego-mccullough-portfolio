export default function SectionHeading({ id, eyebrow, index, title, description }) {
  return (
    <div className="max-w-3xl" data-reveal>
      {eyebrow ? (
        <p className="eyebrow flex items-center gap-3">
          {index ? <span className="text-faint">{index}</span> : null}
          <span>{eyebrow}</span>
        </p>
      ) : null}
      <h2 id={id} className="section-heading mt-4">
        {title}
      </h2>
      {description ? <p className="section-subheading">{description}</p> : null}
    </div>
  )
}
