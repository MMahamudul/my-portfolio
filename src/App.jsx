
import React from "react";
import profileImg from "./assets/profileImage.png"; 

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const skills = {
  Frontend: [
    "React",
    "JavaScript (ES6+)",
    "HTML5",
    "CSS3",
    "Responsive Design",
  ],
  Backend: ["Node.js", "Express", "REST API basics", "MongoDB / SQL"],
  Tools: ["Git & GitHub", "VS Code", "Vite / CRA", "Deployment (Vercel/Netlify)"],
};

const projects = [
  {
    title: "RankUp – Contest Platform",
    description:
      "Full-stack platform for hosting and joining contests. Includes user roles, basic dashboards, and payments integration.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "#", // replace with live URL
    github: "#", // replace with repo URL
  },
  {
    title: "Task Manager",
    description:
      "Simple task manager app with filtering and local storage persistence.",
    tech: ["React", "CSS", "LocalStorage"],
    link: "#",
    github: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "This portfolio website showcasing my skills and projects as a full stack developer.",
    tech: ["React", "CSS"],
    link: "#",
    github: "#",
  },
];

const experience = [
  {
    role: "Full Stack Web Developer",
    company: "Freelance",
    period: "2022 – Present",
    description:
      "Building web applications for small businesses and personal projects with a focus on usability and performance.",
    highlights: [
      "Developed responsive SPAs using React.",
      "Implemented REST APIs with Node.js and Express.",
      "Deployed apps to Vercel / Netlify for clients.",
    ],
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <div className="page">
      {/* Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="logo" onClick={() => handleNavClick("hero")}>
            <div className="logo-badge">FD</div>
            <span className="logo-text">Your Name</span>
          </div>

          <nav className="nav-links desktop-only">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="nav-link"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              className="nav-cta"
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
          </nav>

          <button
            className="nav-toggle mobile-only"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {mobileOpen && (
          <nav className="nav-links-mobile mobile-only">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="nav-link-mobile"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              className="nav-cta-mobile"
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
          </nav>
        )}
      </header>

      {/* Main content */}
  

      <main>
        {/* Hero */}
        <section id="hero" className="section hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="hero-badge">Full Stack Web Developer</p>
              <h1 className="hero-title">
                I build clean, modern web applications with{" "}
                <span className="hero-highlight">React &amp; Node.js</span>.
              </h1>
              <p className="hero-subtitle">
                I enjoy turning ideas into real, usable products.
                From landing pages to dashboards, I focus on clean code,
                responsive layouts, and good user experience.
              </p>
              <div className="hero-actions">
                <button
                  className="btn-primary"
                  onClick={() => handleNavClick("projects")}
                >
                  View my projects
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => handleNavClick("contact")}
                >
                  Get in touch
                </button>
              </div>
              <div className="hero-links">
                <a
                  href="https://github.com/MMahamudul"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <span>•</span>
                <a
                  href="https://www.linkedin.com/in/mahamudulalam/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right side: photo + card */}
  
            <div className="hero-visual">
              <div className="hero-image-wrapper">
                <img
                  src={profileImg}
                  alt="Your Name"
                  className="hero-image"
                />
              </div>

              <div className="hero-card">
                <div className="hero-card-header">
                  <p className="hero-card-title">Tech snapshot</p>
                  <p className="hero-card-subtitle">What I work with</p>
                </div>
                <ul className="hero-tech-list">
                  <li>React, JavaScript, SPA</li>
                  <li>Node.js, Express, REST</li>
                  <li>MongoDB / SQL basics</li>
                  <li>Responsive, mobile-first design</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container">
            <h2 className="section-title">About me</h2>
            <div className="grid two-columns about-grid">
              <div>
                <p className="body-text">
                  Hi, I&apos;m <strong>Md Mahamudul Alam</strong>, a{" "}
                  <strong>full stack web developer</strong> who likes to build
                  practical web apps that solve real problems.
                </p>
                <p className="body-text">
                  I work mainly with React on the frontend and Node.js on
                  the backend. I enjoy structuring projects clearly, writing
                  readable code, and making the UI feel smooth and intuitive.
                </p>
              </div>
              <div className="about-boxes">
                <div className="about-box">
                  <p className="about-box-title">What I focus on</p>
                  <ul>
                    <li>Clean and simple UI</li>
                    <li>Responsive layouts</li>
                    <li>Maintainable code</li>
                    <li>Good performance</li>
                  </ul>
                </div>
                <div className="about-box">
                  <p className="about-box-title">Currently</p>
                  <ul>
                    <li>Improving full stack projects</li>
                    <li>Practicing system design basics</li>
                    <li>Learning more advanced React patterns</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section section-alt">
          <div className="container">
            <h2 className="section-title">Skills</h2>
            <p className="section-subtitle">
              A quick overview of the technologies I use.
            </p>
            <div className="grid three-columns skills-grid">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="card">
                  <p className="card-title">{category}</p>
                  <ul className="tag-list">
                    {items.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <h2 className="section-title">Projects</h2>
                <p className="section-subtitle">
                  Some selected projects that show what I can build.
                </p>
              </div>
              <a
                href="https://github.com/MMahamudul"
                target="_blank"
                rel="noreferrer"
                className="link-subtle desktop-only"
              >
                View more on GitHub →
              </a>
            </div>

            <div className="grid three-columns project-grid">
              {projects.map((project) => (
                <article key={project.title} className="card project-card">
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-text">{project.description}</p>
                  <ul className="tag-list">
                    {project.tech.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="project-links">
                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live demo
                      </a>
                    )}
                    {project.github && project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source code
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <h2 className="section-title">Experience</h2>
            <div className="experience-list">
              {experience.map((job) => (
                <div key={job.role} className="card experience-card">
                  <div className="experience-header">
                    <div>
                      <p className="experience-role">{job.role}</p>
                      <p className="experience-company">{job.company}</p>
                    </div>
                    <p className="experience-period">{job.period}</p>
                  </div>
                  <p className="card-text">{job.description}</p>
                  <ul className="experience-highlights">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <h2 className="section-title">Contact</h2>
              <p className="section-subtitle">
                Got a project, collaboration idea, or just want to say hi?
                Feel free to reach out.
              </p>
              <div className="contact-details">
                <p>
                  Email:{" "}
                  <a href="mailto:alam.mdmahamudul@outlook.com">
                    alam.mdmahamudul@outlook.com
                  </a>
                </p>
                <p>
                  GitHub:{" "}
                  <a
                    href="https://github.com/MMahamudul"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/MMahamudul
                  </a>
                </p>
                <p>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/mahamudulalam/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin.com/in/mahamudulalam
                  </a>
                </p>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="form-field">
                <span>Name</span>
                <input type="text" placeholder="Your name" />
              </label>
              <label className="form-field">
                <span>Email</span>
                <input type="email" placeholder="you@example.com" />
              </label>
              <label className="form-field">
                <span>Message</span>
                <textarea
                  rows="4"
                  placeholder="Tell me about your project..."
                />
              </label>
              <button className="btn-primary" type="submit">
                Send message
              </button>
              
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Md Mahamudul Alam. All rights reserved.</p>
          <p className="footer-note">Built with React and plain CSS.</p>
        </div>
      </footer>
    </div>
  );
}
