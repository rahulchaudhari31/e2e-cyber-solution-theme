export default function Marquee({ items, className = "" }) {
  const loop = [...items, ...items];

  return (
    <div className={`marquee ${className}`.trim()}>
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <span className="marquee-divider" aria-hidden="true">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
