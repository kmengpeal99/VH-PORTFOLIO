import { Code2, MapPin, GraduationCap, Briefcase, CheckCircle2 } from "lucide-react";
import { profile, whatIDo } from "../data/portfolioData";

function About() {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-photo">
        <div className="about-avatar">
          <Code2 size={65} />
        </div>
      </div>

      <div className="about-content">
        <h2>
          About <span className="gradient-text">Me</span>
        </h2>
        <p>{profile.bio}</p>

        <div className="about-details">
          <span>
            <MapPin /> {profile.location}
          </span>
          <span>
            <GraduationCap /> {profile.education}
          </span>
          <span>
            <Briefcase /> {profile.availability}
          </span>
        </div>
      </div>

      <div className="what-i-do">
        <h3>What I Do</h3>
        {whatIDo.map((item) => (
          <div className="check-item" key={item}>
            <CheckCircle2 /> {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
