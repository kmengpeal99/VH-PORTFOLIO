import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <div className="skills-area" id="skills">
      <div className="section-heading">
        <h2>My Skills</h2>
        <span>Technologies</span>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
