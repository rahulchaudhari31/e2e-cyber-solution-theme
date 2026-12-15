import { useEffect, useRef } from "react";

const MORPH_START = 0.18;
const MORPH_END = 0.7;

export function morphFromProgress(progress) {
  if (progress <= MORPH_START || progress >= MORPH_END) return 0;
  const t = (progress - MORPH_START) / (MORPH_END - MORPH_START);
  return Math.sin(t * Math.PI);
}

export function useScrollProgress() {
  const progress = useRef(0);

  useEffect(() => {
    let queued = false;

    function measure() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      queued = false;
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return progress;
}
