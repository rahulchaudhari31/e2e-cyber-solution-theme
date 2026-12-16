import { Link } from "react-router-dom";
import { ArrowUp, Facebook, Linkedin, Twitter, Youtube } from "lucide-react";
import { useLenis } from "../../hooks/useLenis.jsx";
import { address, email, footer, logo, nav, phone, socials } from "../../data/site.js";
import { serviceGroups } from "../../data/services.js";
import Logo from "../ui/Logo.jsx";

const socialIcons = { Facebook, Twitter, YouTube: Youtube, LinkedIn: Linkedin };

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
            <Logo />
          </Link>
          <p>{footer.tagline}</p>
          <div className="social-icons">
            {socials.map((social) => {
              const Icon = socialIcons[social.label] || ArrowUp;
              return (
                <a
                  key={social.label}
                  className="social-link"
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-col">
          <h4>{footer.quickLinksTitle}</h4>
          <ul className="footer-list">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>{footer.servicesTitle}</h4>
          <ul className="footer-list">
            {serviceGroups.map((group) => (
              <li key={group.slug}>
                <Link to={`/services#${group.slug}`}>{group.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>{footer.contactTitle}</h4>
          <address className="footer-address">
            <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <span>{address}</span>
          </address>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{footer.copyright}</span>
        <button type="button" className="back-to-top" onClick={toTop} aria-label="Back to top">
          {footer.backToTop} <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
