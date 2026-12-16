import { Diamond } from "lucide-react";

export default function Marquee({ items, className = "" }) {
  const loop = [...items, ...items];

  return (
    <div className={`marquee ${className}`.trim()} aria-label="Services list">
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span
            className="marquee-item"
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
          >
            {item}
            <Diamond className="marquee-divider" size={10} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
