import { motion, useReducedMotion } from "framer-motion";
import Button from "../ui/Button.jsx";
import { hero, phone } from "../../data/site.js";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="container home-hero-inner">
        <div className="hero-copy">
          <motion.p
            className="section-label"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {hero.label}
          </motion.p>
          <motion.h1
            id="hero-title"
            className="home-hero-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span>{hero.headline.first}</span>
            <span className="hero-chaos serif-accent text-gradient">{hero.headline.second}</span>
          </motion.h1>
          <motion.p
            className="lead home-hero-subtitle"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Button to="/contact">{hero.primaryCta}</Button>
            <Button to="/services" variant="ghost">
              {hero.secondaryCta}
            </Button>
          </motion.div>
        </div>
        <a className="hero-phone" href={`tel:${phone.replace(/\s/g, "")}`}>
          {phone}
        </a>
      </div>
      <a className="scroll-cue" href="#highlights" aria-label="Scroll to highlights">
        <span className="scroll-cue-line" aria-hidden="true" />
        <span>{hero.scroll}</span>
      </a>
    </section>
  );
}
