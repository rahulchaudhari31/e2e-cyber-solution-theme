import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { logo, nav } from "../../data/site.js";
import { serviceGroups } from "../../data/services.js";

function navClass(isActive) {
  return isActive ? "nav-link active" : "nav-link";
}

function Brand() {
  const [first, ...rest] = logo.split(" ");
  return (
    <span className="navbar-brand-text">
      <span className="brand-first">{first}</span> <span className="brand-rest">{rest.join(" ")}</span>
    </span>
  );
}

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKey(event) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
  }

  const mobileLinks = [
    { to: "/", label: nav.home, end: true },
    { to: "/about", label: nav.about },
    { to: "/services", label: nav.services },
    { to: "/contact", label: nav.contact },
  ];

  return (
    <>
      <header className="nav-shell" onMouseLeave={() => setMegaOpen(false)} onBlur={handleBlur}>
        <nav className="navbar" aria-label={nav.mainLabel}>
          <Link to="/" className="navbar-brand" aria-label={`${logo} home`}>
            <span className="brand-mark" aria-hidden="true"><span /><span /></span>
            <Brand />
          </Link>

          <div className="navbar-links">
            <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>{nav.home}</NavLink>
            <NavLink to="/about" className={({ isActive }) => navClass(isActive)}>{nav.about}</NavLink>
            <div className="nav-services" onMouseEnter={() => setMegaOpen(true)}>
              <NavLink
                to="/services"
                className={({ isActive }) => `${navClass(isActive)} nav-services-trigger`}
                aria-expanded={megaOpen}
              >
                {nav.services}
                <span className={`chevron ${megaOpen ? "open" : ""}`} aria-hidden="true">⌄</span>
              </NavLink>
            </div>
          </div>

          <div className="navbar-actions">
            <Link to="/contact" className="btn btn-primary navbar-cta">
              {nav.contact} <span aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? nav.close : nav.open}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="mega-menu"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
            >
              <div className="mega-grid">
                {serviceGroups.map((group) => (
                  <div className="mega-group" key={group.slug}>
                    <Link to={`/services#${group.slug}`} className="mega-group-title">{group.title}</Link>
                    <ul>
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link to={`/services#${service.slug}`} className="mega-link">{service.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <nav className="mobile-menu-inner" aria-label={nav.mainLabel}>
              {mobileLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `mobile-link ${isActive ? "active" : ""}`}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </NavLink>
              ))}
              <div className="mobile-groups">
                {serviceGroups.map((group) => (
                  <div key={group.slug} className="mobile-group">
                    <Link to={`/services#${group.slug}`} className="mobile-group-title">{group.title}</Link>
                    <ul>
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link to={`/services#${service.slug}`}>{service.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
