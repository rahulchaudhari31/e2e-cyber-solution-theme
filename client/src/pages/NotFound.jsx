import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { pages } from "../data/site.js";
import { seo } from "../data/seo.js";
import usePageTitle from "../hooks/usePageTitle.js";

const copy = pages.notFound;

export default function NotFound() {
  usePageTitle(seo.notFound);

  return (
    <section className="notfound" aria-labelledby="notfound-title">
      <div className="container">
        <Reveal>
          <span className="section-label">{copy.label}</span>
          <h1 id="notfound-title" className="hero-title text-gradient">
            {copy.title} <span className="serif-accent">{copy.accent}</span>
          </h1>
          <p className="lead">{copy.intro}</p>
          <div className="hero-actions">
            <Link to="/" className="btn btn-primary">
              {copy.home} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              {copy.contact}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
