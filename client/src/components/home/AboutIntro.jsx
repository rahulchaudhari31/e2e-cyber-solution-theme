import Button from "../ui/Button.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { about, hero, pages } from "../../data/site.js";

export default function AboutIntro() {
  return (
    <section className="section about-intro" id="about">
      <div className="container split">
        <Reveal>
          <SectionHeading
            label={pages.home.about.label}
            title={about.heading}
            headingClassName="section-heading-md"
          />
        </Reveal>
        <Reveal delay={0.08} className="about-intro-body">
          <p className="lead">{about.body}</p>
          <Button to="/contact">{hero.primaryCta}</Button>
        </Reveal>
      </div>
    </section>
  );
}
