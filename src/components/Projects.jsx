import React, { useState } from "react";
import "./Projects.css";
import carWash480 from "../assests/images/optimized/car-wash-480.webp";
import carWash640 from "../assests/images/optimized/car-wash-640.webp";
import carWash960 from "../assests/images/optimized/car-wash-960.webp";
import barcode480 from "../assests/images/optimized/barcode-system-480.webp";
import barcode640 from "../assests/images/optimized/barcode-system-640.webp";
import barcode960 from "../assests/images/optimized/barcode-system-960.webp";
import repair480 from "../assests/images/optimized/repair-tracker-480.webp";
import repair640 from "../assests/images/optimized/repair-tracker-640.webp";
import repair960 from "../assests/images/optimized/repair-tracker-960.webp";
import portfolio480 from "../assests/images/optimized/portfolio-480.webp";
import portfolio640 from "../assests/images/optimized/portfolio-640.webp";
import portfolio960 from "../assests/images/optimized/portfolio-960.webp";
import banking480 from "../assests/images/optimized/banking-system-480.webp";
import banking640 from "../assests/images/optimized/banking-system-640.webp";
import banking830 from "../assests/images/optimized/banking-system-830.webp";
import voting480 from "../assests/images/optimized/voting-system-480.webp";
import voting640 from "../assests/images/optimized/voting-system-640.webp";
import voting960 from "../assests/images/optimized/voting-system-960.webp";
import bluebird480 from "../assests/images/optimized/bluebird-hotel-480.webp";
import bluebird640 from "../assests/images/optimized/bluebird-hotel-640.webp";
import bluebird960 from "../assests/images/optimized/bluebird-hotel-960.webp";
import devoxsec480 from "../assests/images/optimized/devoxsec-website-480.webp";
import devoxsec640 from "../assests/images/optimized/devoxsec-website-640.webp";
import devoxsec960 from "../assests/images/optimized/devoxsec-website-960.webp";
import nutriscribe480 from "../assests/images/optimized/nutriscribe-480.webp";
import nutriscribe640 from "../assests/images/optimized/nutriscribe-640.webp";
import nutriscribe960 from "../assests/images/optimized/nutriscribe-960.webp";
import dvs480 from "../assests/images/optimized/dvs-480.webp";
import dvs640 from "../assests/images/optimized/dvs-640.webp";
import dvs960 from "../assests/images/optimized/dvs-960.webp";

// Resized WebP screenshots: a small and a large variant, plus the intrinsic
// size of the large one so the browser can reserve space before it loads.
const img = (small, medium, large, largeWidth, width, height) => ({
  src: small,
  srcSet: `${small} 480w, ${medium} 640w, ${large} ${largeWidth}w`,
  width,
  height,
});

const carWashImg = img(carWash480, carWash640, carWash960, 960, 960, 791);
const barcodeImg = img(barcode480, barcode640, barcode960, 960, 960, 908);
const repairTrackerImg = img(repair480, repair640, repair960, 960, 960, 504);
const portfolioImg = img(portfolio480, portfolio640, portfolio960, 960, 960, 487);
const bankingImg = img(banking480, banking640, banking830, 830, 830, 514);
const votingImg = img(voting480, voting640, voting960, 960, 960, 540);
const bluebirdImg = img(bluebird480, bluebird640, bluebird960, 960, 960, 493);
const devoxsecImg = img(devoxsec480, devoxsec640, devoxsec960, 960, 960, 540);
const nutriscribeImg = img(nutriscribe480, nutriscribe640, nutriscribe960, 960, 960, 540);
const dvsImg = img(dvs480, dvs640, dvs960, 960, 960, 540);

const projects = [
  {
    id: 6,
    title: "Online Voting System",
    category: "Full-Stack Application",
    description:
      "Online voting system for KCA University student elections. Students register with their university email and verify their phone number by SMS OTP before voting; admins manage positions, candidates and results. Built with Django and PostgreSQL on Supabase, deployed on Vercel.",
    technologies: ["Django", "PostgreSQL", "Supabase", "Vercel"],
    live: "https://voting.devoxsec.com/",
    image: votingImg,
  },
  {
    id: 7,
    title: "Bluebird Hotel Management System",
    category: "Full-Stack Application",
    description:
      "Online booking and management system for BlueBird Hotel in Nairobi: live room availability, payment by M-Pesa, card or at the hotel, and a staff back office. Built with Django, Bootstrap 5 and PostgreSQL.",
    technologies: ["Django", "Bootstrap 5", "PostgreSQL"],
    live: "https://bluebird.devoxsec.com/",
    image: bluebirdImg,
  },
  {
    id: 9,
    title: "NutriScribe",
    category: "Mobile & Web App",
    description:
      "A health-monitoring app that suggests meals from what is in your pantry. Use it in the browser or install the Android app.",
    technologies: ["React Native", "REST API"],
    live: "https://app.nutriscribe.devoxsec.com/",
    apk: "https://app.nutriscribe.devoxsec.com/downloads/nutriscribe.apk",
    image: nutriscribeImg,
  },
  {
    id: 2,
    title: "Unit Registration System (Zetech University)",
    category: "Inventory & Tracking System",
    description:
      "Student unit registration for Zetech University: a web admin dashboard, an Express API and an Android app that scans QR codes.",
    technologies: ["React", "TypeScript", "Express", "Android"],
    github: "https://github.com/Omollodev/barcode-registration-system.git",
    live: "https://portal.devoxsec.com/",
    image: barcodeImg,
  },
  {
    id: 10,
    title: "DVS Contributions System",
    category: "Full-Stack Application",
    description:
      "Digital Voluntary Contributions System for Harambee, welfare and group fundraising in Kenya, with M-Pesa payments. Launching soon at dvs.devoxsec.com.",
    technologies: ["Django", "PostgreSQL", "React", "Flutter"],
    status: "Coming soon",
    image: dvsImg,
  },
  {
    id: 8,
    title: "DevoxSec Technologies Website",
    category: "Web Development",
    description:
      "Company website for DevoxSec Technologies, a software development and security company.",
    live: "https://devoxsec.com/",
    image: devoxsecImg,
  },
  {
    id: 1,
    title: "Car Wash Management System",
    category: "Full-Stack Application",
    description:
      "A complete car wash management system with customer registration, service tracking, payment processing, and admin dashboard.",
    github:
      "https://github.com/Omollodev/car-detailing-workflow-management-system.git",
    live: "#",
    image: carWashImg,
  },
  {
    id: 3,
    title: "Repair Job Tracker",
    category: "Job Management System",
    description:
      "A comprehensive repair job tracking system for service centers tracking devices, status, and invoices.",
    technologies: ["React", "Django", "SQLite", "Bootstrap", "Chart.js"],
    github: "https://github.com/Omollodev/repair-job-tracker.git",
    live: "#",
    image: repairTrackerImg,
  },
  {
    id: 4,
    title: "Legacy Core Banking System",
    category: "Financial Software",
    description:
      "Legacy-style core banking system simulation with account management and transaction processing.",
    technologies: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
    github: "https://github.com/Omollodev/Mobile-Loan-App.git",
    live: "#",
    image: bankingImg,
  },
  {
    id: 5,
    title: "Personal Portfolio Website",
    category: "Web Development",
    description:
      "Professional portfolio website showcasing skills, projects, and resume.",
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/Omollodev/Personal-portfolio-website",
    live: "https://omollodev.github.io/Personal-portfolio-website/",
    image: portfolioImg,
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const INITIAL_VISIBLE = 6; // two rows on desktop (3-column grid)

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">
          Here are some of the projects I've built — from real-world
          applications to cybersecurity labs
        </p>

        <div className="project-categories">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              className={`category-btn ${activeCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {/* Every project is rendered so the prerendered HTML lists them all;
              cards past the first row are hidden until "Show More". */}
          {filteredProjects.map((project, index) => {
            const image =
              typeof project.image === "string"
                ? { src: project.image }
                : project.image;
            const hasLive = project.live && project.live !== "#";
            return (
              <article
                key={project.id}
                className="project-card"
                hidden={!showAll && index >= INITIAL_VISIBLE}
              >
                {image && (
                  <div className="project-image">
                    <img
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes="(max-width: 480px) calc(100vw - 5rem), (max-width: 768px) calc(100vw - 7rem), 380px"
                      width={image.width}
                      height={image.height}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
                {project.status && (
                  <p className="project-status">{project.status}</p>
                )}

                <p className="project-description">{project.description}</p>

                {project.features && (
                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-links">
                  {hasLive && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-live"
                      aria-label={`Live site: ${project.title} (opens in a new tab)`}
                    >
                      Live site →
                    </a>
                  )}
                  {project.apk && (
                    <a
                      href={project.apk}
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`Download the ${project.title} Android app (APK)`}
                    >
                      Android APK ↓
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`GitHub: ${project.title} source code (opens in a new tab)`}
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {hasMore && (
          <div className="projects-toggle">
            <button
              type="button"
              className="show-more-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show Less"
                : `Show More (${filteredProjects.length - INITIAL_VISIBLE})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
