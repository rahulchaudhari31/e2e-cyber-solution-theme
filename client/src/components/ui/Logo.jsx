import { brand } from "../../data/site.js";

export default function Logo({ className = "", showWordmark = true }) {
  return (
    <span className={`logo-lockup ${className}`.trim()} aria-label={brand}>
      <svg
        className="logo-mark"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="7"
          y="7"
          width="18"
          height="18"
          rx="2.5"
          transform="rotate(45 16 16)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect
          x="11.5"
          y="11.5"
          width="9"
          height="9"
          rx="1.5"
          transform="rotate(45 16 16)"
          stroke="var(--orange)"
          strokeWidth="1.2"
        />
        <circle cx="16" cy="16" r="2" fill="var(--green)" />
      </svg>
      {showWordmark && (
        <span className="logo-wordmark">
          <span className="logo-wordmark-e">e</span>
          <span className="logo-wordmark-2">2</span>
          <span className="logo-wordmark-e2">e</span>
          <span className="logo-wordmark-rest"> Cyber</span>
        </span>
      )}
    </span>
  );
}
