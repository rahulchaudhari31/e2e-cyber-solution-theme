import { brand } from "./site.js";
import { findGroup, findService } from "./services.js";

function page(title, description) {
  return { title: `${title} | ${brand}`, description };
}

export const seo = {
  home: page(
    "Creative Digital Agency",
    "e2e Cyber Solutions brings strategy, design, development, marketing and creative content together in one integrated team."
  ),
  about: page(
    "About Us",
    "Meet the integrated digital agency connecting ambitious brands with their audiences through design, technology and strategy."
  ),
  services: page(
    "Our Services",
    "Explore 17 specialist services across design and development, digital marketing and creative, all delivered by one connected team."
  ),
  contact: page(
    "Contact Us",
    "Talk to e2e Cyber Solutions about your next digital project. Call our Birmingham team or send us a message today."
  ),
  notFound: page(
    "Page Not Found",
    "The page you were looking for could not be found. Head back to e2e Cyber Solutions and keep exploring."
  ),
  group(slug) {
    const group = findGroup(slug);
    if (!group) return seo.notFound;
    return page(
      group.title,
      `${group.description} Discover the services included in this discipline and how our team delivers them.`
    );
  },
  detail(slug) {
    const service = findService(slug);
    if (!service) return seo.notFound;
    return page(service.title, `${service.description} ${service.approach}`);
  },
};
