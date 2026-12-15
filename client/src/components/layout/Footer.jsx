import { Link } from "react-router-dom";
import { useLenis } from "../../hooks/useLenis.jsx";
import { address, email, footer, logo, nav, phone, socials } from "../../data/site.js";
import { serviceGroups } from "../../data/services.js";

function SocialIcon({ label }) {
  if (label === "Facebook") {
    return <path d="M14 8h3V4.5h-3c-2 0-3.5 1.6-3.5 3.6V11H7.5v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />;
  }
  if (label === "Twitter") {
    return <path d="M21.5 6c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a3.8 3.8 0 0 0-6.6 3.4A10.8 10.8 0 0 1 4 5a3.8 3.8 0 0 0 1.2 5.1c-.6 0-1.2-.2-1.7-.5v.1a3.8 3.8 0 0 0 3 3.7c-.5.2-1.1.2-1.7.1a3.8 3.8 0 0 0 3.5 2.6A7.7 7.7 0 0 1 2 17.1a10.9 10.9 0 0 0 5.9 1.7c7.1 0 11-5.9 11-11v-.5c.8-.6 1.4-1.2 1.9-2z" />;
  }
  if (label === "YouTube") {
    return <path d="M22.5 12s0-3.4-.4-5a2.5 2.5 0 0 0-1.7-1.8C19 4.8 12 4.8 12 4.8s-7 0-8.4.4A2.5 2.5 0 0 0 1.9 7c-.4 1.6-.4 5-.4 5s0 3.4.4 5a2.5 2.5 0 0 0 1.7 1.8c1.4.4 8.4.4 8.4.4s7 0 8.4-.4a2.5 2.5 0 0 0 1.7-1.8c.4-1.6.4-5 .4-5zM10 15V9l5.2 3L10 15z" />;
  }
  return <path d="M6.4 8.3H3.2V21h3.2V8.3zM4.8 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.8 13.6c0-3.2-1.7-4.7-4-4.7-1.9 0-2.7 1-3.1 1.7V8.3h-3.2V21h3.2v-6.7c0-.4 0-.8.1-1.1.3-.8.9-1.5 1.9-1.5 1.3 0 1.9 1 1.9 2.6V21h3.2v-6.8z" />;
}

const quickLinks = [
  { to: "/", label: nav.home },
  { to: "/about", label: nav.about },
  { to: "/services", label: nav.services },
  { to: "/contact", label: nav.contact },
];

export default function Footer() {
  const lenis = useLenis();

  function toTop() {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label={`${logo} home`}>
            <span className="brand-mark" aria-hidden="true"><span /><span /></span>
            <span>{logo}</span>
          </Link>
          <p>{footer.tagline}</p>
          <div className="social-icons">
            {socials.map((social) => (
              <a key={social.label} className="social-link" href={social.href} aria-label={social.label}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <SocialIcon label={social.label} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>{footer.quickLinksTitle}</h4>
          {quickLinks.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>{footer.servicesTitle}</h4>
          {serviceGroups.map((group) => (
            <Link key={group.slug} to={`/services#${group.slug}`}>{group.title}</Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>{footer.contactTitle}</h4>
          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          <a href={`mailto:${email}`}>{email}</a>
          <span>{address}</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{footer.copyright}</span>
        <button type="button" className="back-to-top" onClick={toTop}>{footer.backToTop} ↑</button>
      </div>
    </footer>
  );
}
