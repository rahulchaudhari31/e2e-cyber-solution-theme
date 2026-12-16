import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";

export default function ServiceCard({ title, description, href, index = 0, id }) {
  const ref = useRef(null);

  function onMove(event) {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty("--rx", `${-y * 12}deg`);
    element.style.setProperty("--ry", `${x * 12}deg`);
  }

  function onLeave() {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
  }

  return (
    <Link
      ref={ref}
      id={id}
      to={href}
      className="service-card-tilt"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span className="tilt-layer tilt-index">{String(index + 1).padStart(2, "0")}</span>
      <span className="tilt-layer tilt-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </span>
      <span className="tilt-layer tilt-arrow" aria-hidden="true">
        <ArrowUpRight size={22} />
      </span>
    </Link>
  );
}
