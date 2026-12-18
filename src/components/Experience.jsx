import { Monitor } from "lucide-react";
import { journey } from "../data/portfolioData";

function Experience() {
  return (
    <section className="experience-section section-container" id="experience">
      <div className="section-heading">
        <h2>
          My <span className="gradient-text">Journey</span>
        </h2>
        <span>Learning & Development</span>
      </div>

      <div className="journey-card">
        <div className="journey-icon">
          <Monitor />
        </div>
        <div>
          <span className="journey-label">{journey.label}</span>
          <h3>{journey.title}</h3>
          <p>{journey.description}</p>
        </div>
      </div>
    </section>
  );
}

export default Experience;
