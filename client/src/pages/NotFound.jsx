import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { pages } from "../data/site.js";

const copy = pages.notFound;

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <Reveal>
          <span className="section-label">{copy.label}</span>
          <h1 className="hero-title text-gradient">{copy.title} <span className="serif-accent">{copy.accent}</span></h1>
          <p className="lead">{copy.intro}</p>
          <div className="hero-actions">
            <Link to="/" className="btn btn-primary">{copy.home} <span aria-hidden="true">↗</span></Link>
            <Link to="/contact" className="btn btn-outline">{copy.contact}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
