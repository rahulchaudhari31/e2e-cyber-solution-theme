import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  className = "",
  arrow = true,
  onClick,
  type = "button",
  ...rest
}) {
  const ref = useRef(null);
  const classes = `ui-btn ui-btn-${variant} ${className}`.trim();

  function onMove(event) {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${(event.clientX - rect.left - rect.width / 2) * 0.2}px`);
    element.style.setProperty("--my", `${(event.clientY - rect.top - rect.height / 2) * 0.2}px`);
  }

  function onLeave() {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--mx", "0px");
    element.style.setProperty("--my", "0px");
  }

  const props = { ref, className: classes, onMouseMove: onMove, onMouseLeave: onLeave, ...rest };
  const content = (
    <>
      {children}
      {arrow && <ArrowUpRight className="btn-arrow" size={16} aria-hidden="true" />}
    </>
  );

  if (to)
    return (
      <Link to={to} {...props}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} {...props}>
        {content}
      </a>
    );
  return (
    <button type={type} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
