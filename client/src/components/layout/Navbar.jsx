import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { logo, nav } from "../../data/site.js";
import { serviceGroups } from "../../data/services.js";
import Logo from "../ui/Logo.jsx";

function navClass(isActive) {
  return isActive ? "nav-link active" : "nav-link";
}

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();
  const location = useLocation();
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll("a[href], button:not([disabled])");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    const first = menuRef.current?.querySelector("a[href], button:not([disabled])");
    first?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
  }

  function onServicesKey(event) {
    if (event.key === "Escape") {
      setMegaOpen(false);
      event.currentTarget.querySelector("a")?.focus();
    }
    if (event.key === "ArrowDown") {
      setMegaOpen(true);
    }
  }

  const mobileLinks = [
    { to: "/", label: nav.home, end: true },
    { to: "/about", label: nav.about },
    { to: "/services", label: nav.services },
    { to: "/contact", label: nav.contact },
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="nav-shell" onMouseLeave={() => setMegaOpen(false)} onBlur={handleBlur}>
        <nav className="navbar" aria-label={nav.mainLabel}>
          <Link to="/" className="navbar-brand" aria-label={`${logo} home`}>
            <Logo />
          </Link>

          <div className="navbar-links">
            <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
              {nav.home}
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => navClass(isActive)}>
              {nav.about}
            </NavLink>
            <div
              className="nav-services"
              onMouseEnter={() => setMegaOpen(true)}
              onKeyDown={onServicesKey}
            >
              <NavLink
                to="/services"
                className={({ isActive }) => `${navClass(isActive)} nav-services-trigger`}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onFocus={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((open) => !open)}
              >
                {nav.services}
                <ChevronDown
                  className={`chevron ${megaOpen ? "open" : ""}`}
                  size={16}
                  aria-hidden="true"
                />
              </NavLink>
            </div>
          </div>

          <div className="navbar-actions">
            <Link to="/contact" className="btn btn-primary navbar-cta">
              {nav.contact} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? nav.close : nav.open}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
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
              <div className="mega-grid" role="menu" aria-label="Services">
                {serviceGroups.map((group) => (
                  <div className="mega-group" key={group.slug}>
                    <Link
                      to={`/services#${group.slug}`}
                      className="mega-group-title"
                      role="menuitem"
                    >
                      {group.title}
                    </Link>
                    <ul>
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            to={`/services#${service.slug}`}
                            className="mega-link"
                            role="menuitem"
                          >
                            {service.title}
                          </Link>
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
            id="mobile-menu"
            className="mobile-menu"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <nav className="mobile-menu-inner" aria-label="Mobile navigation" ref={menuRef}>
              {mobileLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `mobile-link ${isActive ? "active" : ""}`}
                >
                  {link.label} <ArrowUpRight size={20} aria-hidden="true" />
                </NavLink>
              ))}
              <div className="mobile-groups">
                {serviceGroups.map((group) => (
                  <div key={group.slug} className="mobile-group">
                    <Link to={`/services#${group.slug}`} className="mobile-group-title">
                      {group.title}
                    </Link>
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
