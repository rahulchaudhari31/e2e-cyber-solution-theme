import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import { processSteps } from "../../data/process.js";
import { pages } from "../../data/site.js";

export default function ProcessList() {
  return (
    <section className="section process-list-section" id="process">
      <div className="container">
        <SectionHeading
          label={pages.home.process.label}
          title={pages.home.process.title}
          accent={pages.home.process.accent}
        />
        <ol className="process-rows">
          {processSteps.map((step) => (
            <li className="process-row" key={step.number}>
              <span className="process-row-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="process-row-arrow" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
