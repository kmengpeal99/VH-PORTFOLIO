import { ArrowRight } from "lucide-react";
import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <div className="projects-area" id="projects">
      <div className="section-heading">
        <h2>My Projects</h2>
        <span>Selected work</span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className={`project-image ${project.color}`}>
              <div className="project-window">
                <div className="window-dots">● ● ●</div>
                <div className="window-icon">{project.icon}</div>
                <div className="window-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <span className="project-tag">{project.category}</span>
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <a href="#contact">
                Discuss Project <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
