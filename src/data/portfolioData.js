// All editable content for the portfolio lives here.
// Update the values below instead of digging through component files.

import { FactoryIcon, Instagram } from "lucide-react";

export const profile = {
  name: "So Veha",
  firstName: "So",
  role: "Front-End Developer",
  location: "Phnom Penh, Cambodia",
  education: "Computer Science",
  availability: "Open to opportunities",
  bio:
    "I'm So Veha, a passionate Front-End Developer from Cambodia. I enjoy turning creative ideas into beautiful and functional web experiences. I focus on clean code, responsive layouts, and user-friendly interfaces.",
};

// TODO: replace with your real handles/links before publishing.
export const socialLinks = {
  github: "https://github.com/kmengpeal99",
  Instagram: "https://www.instagram.com/i_am_veha?knvt=anBhc2lycWFpc2Ez&utm_source=qr",
  facebook: "https://www.facebook.com/share/1FnQxrYsrZ/?mibextid=wwXIfr",
  telegram: "https://t.me/soveha",
};

// TODO: replace with your real contact details before publishing.
export const contact = {
  email: "sovehait@gmail.com",
  phone: "855 78 850 015 / 855 96 846 4999",
  location: "Phnom Penh, Cambodia",
};

// TODO: replace with your real numbers/carriers before publishing.
// Shown as a "Call via" dropdown with one option per number.
export const phoneOptions = [
  { carrier: "Cellcard", number: "078 850 015", initial: "C", color: "#f5a623" },
  { carrier: "Smart", number: "096 856 4999", initial: "S", color: "#2f6fed" },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const whatIDo = [
  "Build Responsive Web Applications",
  "Develop Modern UI/UX Interfaces",
  "Optimize Website Performance",
  "Collaborate on Team Projects",
];

export const projects = [
  {
    title: "Library Management",
    category: "React Application",
    description:
      "A modern library management system with book management, borrowers, and borrowing records.",
    tech: ["React", "CSS", "JavaScript"],
    icon: "📚",
    color: "project-blue",
  },
  {
    title: "Fashion Shop",
    category: "E-Commerce Website",
    description:
      "A premium online fashion accessories store with product browsing and shopping features.",
    tech: ["React", "Spring Boot", "MySQL"],
    icon: "🛍️",
    color: "project-orange",
  },
  {
    title: "Admin Dashboard",
    category: "Dashboard UI",
    description:
      "A clean administration dashboard with statistics, data management, and modern UI.",
    tech: ["React", "JavaScript", "CSS"],
    icon: "📊",
    color: "project-purple",
  },
];

// TODO: adjust these percentages to honestly reflect your own skill level.
export const skillCategories = [
  {
    title: "Frontend",
    icon: "Code2",
    skills: [
      { name: "React", percent: 85 },
      { name: "Next.js", percent: 75 },
      { name: "JavaScript", percent: 88 },
      { name: "TypeScript", percent: 70 },
    ],
  },
  {
    title: "Styling & Markup",
    icon: "Palette",
    skills: [
      { name: "Tailwind CSS", percent: 80 },
      { name: "HTML5", percent: 90 },
      { name: "CSS3", percent: 88 },
    ],
  },
  {
    title: "Backend & Database",
    icon: "Database",
    skills: [
      { name: "Node.js", percent: 70 },
      { name: "MySQL", percent: 75 },
    ],
  },
  {
    title: "Languages & Tools",
    icon: "Terminal",
    skills: [
      { name: "Java", percent: 65 },
      { name: "Python", percent: 65 },
      { name: "Git", percent: 80 },
    ],
  },
];

export const journey = {
  label: "Education & Self Development",
  title: "Front-End Development",
  description:
    "Continuously learning web development, building practical projects, and improving my skills in modern technologies.",
};
