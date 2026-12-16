import Reveal from "../components/ui/Reveal.jsx";
import ServiceCard from "../components/ui/ServiceCard.jsx";
import Button from "../components/ui/Button.jsx";
import ProcessList from "../components/home/ProcessList.jsx";
import CTASection from "../components/home/CTASection.jsx";
import { pages } from "../data/site.js";
import { serviceGroups } from "../data/services.js";
import { seo } from "../data/seo.js";
import usePageTitle from "../hooks/usePageTitle.js";

const copy = pages.services;

export default function Services() {
  usePageTitle(seo.services);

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
          <Reveal delay={0.1}>
            <p className="lead">{copy.hero.intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="section services-overview">
        <div className="container">
          {serviceGroups.map((group, index) => (
            <article
              id={group.slug}
              key={group.slug}
              className={`service-group-block ${index % 2 ? "reverse" : ""}`}
            >
              <Reveal className="service-group-intro">
                <span className="service-id">{String(index + 1).padStart(2, "0")}</span>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
                <Button to={`/services/${group.slug}`} variant="ghost">
                  {copy.group.explore}
                </Button>
              </Reveal>
              <div className="service-card-grid">
                {group.services.map((service, serviceIndex) => (
                  <Reveal key={service.slug} delay={serviceIndex * 0.05}>
                    <ServiceCard
                      id={service.slug}
                      href={`/services/${service.slug}`}
                      title={service.title}
                      description={service.description}
                      index={serviceIndex}
                    />
                  </Reveal>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProcessList />
      <CTASection />
    </>
  );
}
