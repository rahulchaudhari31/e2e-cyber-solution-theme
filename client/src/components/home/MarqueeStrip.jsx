import Marquee from "../ui/Marquee.jsx";
import { serviceGroups } from "../../data/services.js";
import { pages } from "../../data/site.js";

const services = serviceGroups.flatMap((group) => group.services.map((service) => service.title));

export default function MarqueeStrip() {
  return (
    <section className="marquee-strip">
      <p className="section-label">{pages.home.marquee.label}</p>
      <Marquee items={services} />
    </section>
  );
}
