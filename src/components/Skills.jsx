import { Code2, Palette, Database, Terminal } from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const ICONS = { Code2, Palette, Database, Terminal };

function Skills() {
  return (
    <div className="skills-area" id="skills">
      <div className="section-heading">
        <h2>My Skills</h2>
        <span>Technologies</span>
      </div>
      <div className="skills-grid-cards">
        {skillCategories.map((category) => {
          const Icon = ICONS[category.icon] || Code2;
          return (
            <div className="skill-card-group" key={category.title}>
              <div className="skill-card-header">
                <span className="skill-card-icon">
                  <Icon size={18} />
                </span>
                <h3>{category.title}</h3>
              </div>
              <div className="skill-bars">
                {category.skills.map((skill) => (
                  <div className="skill-bar-row" key={skill.name}>
                    <div className="skill-bar-label">
                      <span>{skill.name}</span>
                      <span>{skill.percent}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Skills;
