import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "../../hooks/useLenis.jsx";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      function scrollToAnchor() {
        const target = document.getElementById(hash.slice(1));
        if (!target) return false;
        if (lenis) lenis.scrollTo(target, { offset: -110 });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }

      if (scrollToAnchor()) return;
      const timer = window.setTimeout(scrollToAnchor, 400);
      return () => window.clearTimeout(timer);
    }

    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, lenis]);

  return null;
}
