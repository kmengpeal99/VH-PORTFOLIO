import { Github, Linkedin, Youtube, Send, ArrowRight, Mail, Sparkles, Download, Facebook, Instagram } from "lucide-react";
import { profile, socialLinks } from "../data/portfolioData";
import profilePhoto from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="online-dot"></span>
          {profile.availability}
        </div>

        <h1>
          Hi, I'm <span className="gradient-text">{profile.name}</span>
          <br />
          {profile.role}
        </h1>

        <p className="hero-description">
          I build modern, responsive and user-friendly web applications with
          React, JavaScript and modern technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            <Sparkles size={18} />
            View My Projects
            <ArrowRight size={18} />
          </a>

          <a href="#contact" className="outline-button">
            <Mail size={18} />
            Contact Me
          </a>

          <a href="/CV.pdf" download="So Veha - CV.pdf" className="outline-button">
            <Download size={18} />
            Download My CV
          </a>
        </div>

        <div className="social-links">
          <a href={socialLinks.github} target="https://github.com/kmengpeal99" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
          <a href={socialLinks.Instagram} target="https://www.instagram.com/i_am_veha?knvt=anBhc2lycWFpc2Ez&utm_source=qr" rel="noreferrer" aria-label="LinkedIn">
            <Instagram />
          </a>
          <a href={socialLinks.facebook} target="https://www.facebook.com/share/1FnQxrYsrZ/?mibextid=wwXIfr" rel="noreferrer" aria-label="YouTube">
            <Facebook />
          </a>
          <a href={socialLinks.telegram} target="https://t.me/soveha" rel="noreferrer" aria-label="Telegram">
            <Send />
          </a>
          <span className="social-message">
            Let's build something amazing together!
          </span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glow-orb orb-one"></div>
        <div className="glow-orb orb-two"></div>

        <div className="hero-circle">
          <img src={profilePhoto} alt="So Veha" className="profile-photo" />
        </div>

        <div className="floating-card react-card">
          <span className="tech-symbol react-symbol">⚛</span>
          <div>
            <strong>React</strong>
            <small>Developer</small>
          </div>
        </div>

        <div className="floating-card next-card">
          <span className="next-symbol">N</span>
          <div>
            <strong>Next.js</strong>
            <small>Framework</small>
          </div>
        </div>

        <div className="floating-card js-card">
          <span className="js-symbol">JS</span>
          <div>
            <strong>JavaScript</strong>
            <small>Developer</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
