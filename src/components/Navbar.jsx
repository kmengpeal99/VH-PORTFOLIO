import { Code2, ArrowRight } from "lucide-react";
import { navLinks } from "../data/portfolioData";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        <Code2 size={35} />
        <span>
          Veha<span className="gradient-text">Dev</span>
        </span>
      </a>

      <nav className="nav-links">
        {navLinks.map((link, index) => (
          <a key={link.href} className={index === 0 ? "active" : undefined} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-button">
        Let's Talk <ArrowRight size={16} />
      </a>
    </header>
  );
}

export default Navbar;
