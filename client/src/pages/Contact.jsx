import Reveal from "../components/Reveal.jsx";
import ContactForm from "../components/forms/ContactForm.jsx";
import { address, email, pages, phone } from "../data/site.js";

const copy = pages.contact;

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal><p className="section-label">{copy.hero.label}</p></Reveal>
          <Reveal delay={0.05}><h1 className="page-title">{copy.hero.title} <span className="serif-accent text-gradient">{copy.hero.accent}</span></h1></Reveal>
          <Reveal delay={0.1}><p className="lead">{copy.hero.intro}</p></Reveal>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <Reveal className="contact-aside">
            <h2>{copy.aside.title}</h2>
            <p>{copy.aside.intro}</p>
            <div className="contact-block">
              <span className="contact-block-label">{copy.aside.phone}</span>
              <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
            </div>
            <div className="contact-block">
              <span className="contact-block-label">{copy.aside.email}</span>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="contact-block">
              <span className="contact-block-label">{copy.aside.address}</span>
              <span>{address}</span>
            </div>
            <div className="contact-note">
              <span className="contact-note-dot" aria-hidden="true" />
              {copy.aside.note}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm className="card" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
