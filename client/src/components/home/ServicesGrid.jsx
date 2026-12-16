import Button from "../ui/Button.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ServiceCard from "../ui/ServiceCard.jsx";
import { highlights } from "../../data/services.js";
import { pages } from "../../data/site.js";

const copy = pages.home.highlights;

export default function ServicesGrid() {
  return (
    <section className="section home-services" id="highlights">
      <div className="container">
        <SectionHeading
          label={copy.label}
          title={copy.title}
          accent={copy.accent}
          intro={copy.intro}
        />
        <div className="home-services-grid">
          {highlights.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} />
          ))}
        </div>
        <div className="section-cta-row">
          <Button to="/services" variant="ghost">
            {copy.all}
          </Button>
        </div>
      </div>
    </section>
  );
}
