export default function SectionHeading({
  label,
  title,
  accent,
  intro,
  className = "",
  headingClassName = "",
  as: Tag = "h2",
}) {
  return (
    <div className={`section-heading-wrap ${className}`.trim()}>
      {label && <p className="section-label">{label}</p>}
      <Tag className={`section-heading ${headingClassName}`.trim()}>
        {title}
        {accent && (
          <>
            {" "}
            <span className="serif-accent text-gradient">{accent}</span>
          </>
        )}
      </Tag>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
