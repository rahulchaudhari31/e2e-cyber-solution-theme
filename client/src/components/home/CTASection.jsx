import Button from "../ui/Button.jsx";
import Reveal from "../ui/Reveal.jsx";
import { address, cta, email, pages, phone } from "../../data/site.js";

const defaultCopy = pages.home.cta;
const divider = cta.indexOf(":");
const heading = divider > -1 ? cta.slice(0, divider) : cta;
const body = divider > -1 ? cta.slice(divider + 1).trim() : "";

export default function CTASection({ copy: content }) {
  const copy = { ...defaultCopy, ...content };
  return (
    <section className="section cta-section">
      <div className="container">
        <Reveal>
          <div className="cta-gradient-box">
            <div className="cta-copy">
              <p className="section-label">{copy.label}</p>
              <h2 className="section-heading">{heading}</h2>
              <p className="section-intro">{body}</p>
            </div>
            <div className="cta-details">
              <div className="cta-detail">
                <span className="cta-detail-label">{copy.call}</span>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </div>
              <div className="cta-detail">
                <span className="cta-detail-label">{copy.write}</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div className="cta-detail">
                <span className="cta-detail-label">{copy.visit}</span>
                <span>{address}</span>
              </div>
            </div>
            <Button to="/contact">{copy.button}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
