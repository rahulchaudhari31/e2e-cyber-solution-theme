import Reveal from "../components/ui/Reveal.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import ProcessList from "../components/home/ProcessList.jsx";
import CTASection from "../components/home/CTASection.jsx";
import { about, pages } from "../data/site.js";
import { seo } from "../data/seo.js";
import usePageTitle from "../hooks/usePageTitle.js";

const copy = pages.about;

export default function About() {
  usePageTitle(seo.about);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-label">{copy.hero.label}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="page-title">
              {copy.hero.title}{" "}
              <span className="serif-accent text-gradient">{copy.hero.accent}</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section about-story">
        <div className="container split">
          <Reveal>
            <h2>{about.heading}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="prose">
              <p>{about.body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band-section">
        <div className="container">
          <SectionHeading
            label={about.band.label}
            title={about.band.title}
            accent={about.band.accent}
          />
          <div className="stats-grid">
            {about.band.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06} className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </Reveal>
            ))}
          </div>
          <div className="values-grid">
            {about.band.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.07} className="value-card">
                <span className="value-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessList />
      <CTASection copy={copy.cta} />
    </>
  );
}
