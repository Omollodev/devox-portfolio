import React, { useState } from "react";
import "./Projects.css";
import barcode480 from "../assests/images/optimized/barcode-system-480.webp";
import barcode640 from "../assests/images/optimized/barcode-system-640.webp";
import barcode960 from "../assests/images/optimized/barcode-system-960.webp";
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
import nutriscribeLogo from "../assests/images/optimized/nutriscribe-logo-96.webp";

// Resized WebP screenshots: a small and a large variant, plus the intrinsic
// size of the large one so the browser can reserve space before it loads.
const img = (small, medium, large, largeWidth, width, height) => ({
  src: small,
  srcSet: `${small} 480w, ${medium} 640w, ${large} ${largeWidth}w`,
  width,
  height,
});

const barcodeImg = img(barcode480, barcode640, barcode960, 960, 960, 908);
const votingImg = img(voting480, voting640, voting960, 960, 960, 540);
const bluebirdImg = img(bluebird480, bluebird640, bluebird960, 960, 960, 493);
const devoxsecImg = img(devoxsec480, devoxsec640, devoxsec960, 960, 960, 540);
const nutriscribeImg = img(nutriscribe480, nutriscribe640, nutriscribe960, 960, 960, 480);

const projects = [
  {
    id: 9,
    title: "NutriScribe",
    category: "Mobile & Web App",
    description:
      "Snap your lab report and NutriScribe explains each value in plain words, then plans meals from Kenyan foods you already buy. Use it in the browser or install the Android app.",
    technologies: ["React Native", "REST API"],
    live: "https://app.nutriscribe.devoxsec.com/",
    apk: "https://app.nutriscribe.devoxsec.com/downloads/nutriscribe.apk",
    image: nutriscribeImg,
    logo: nutriscribeLogo,
  },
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
    id: 2,
    title: "Unit Registration System (Zetech University)",
    category: "Full-Stack Application",
    description:
      "Student unit registration for Zetech University: a web admin dashboard, an Express API and an Android app that scans QR codes.",
    technologies: ["React", "TypeScript", "Express", "Android"],
    live: "https://portal.devoxsec.com/",
    apk: "https://github.com/Omollodev/unitregistration-releases/releases/latest/download/unitregistration.apk",
    image: barcodeImg,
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
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const INITIAL_VISIBLE = 6;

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
                      sizes="(max-width: 768px) calc(100vw - 5rem), 680px"
                      width={image.width}
                      height={image.height}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="project-header">
                  <h3 className="project-title">
                    {project.logo && (
                      <img className="project-logo" src={project.logo} alt="" width="40" height="40" />
                    )}
                    {project.title}
                  </h3>
                  <span className="project-category">{project.category}</span>
                </div>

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
