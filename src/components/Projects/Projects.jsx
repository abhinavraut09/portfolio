// Projects.jsx - Portfolio projects section (single featured project)
import "./Projects.css";

// Single featured project
const project = {
  number: "01",
  title: "Event Management System",
  description:
    "A comprehensive web-based Event Management System that allows users to create, organize, and manage events seamlessly. Features include event scheduling, attendee registration, real-time updates, and an intuitive dashboard for administrators to track and manage all events efficiently.",
  tech: ["HTML", "CSS", "JavaScript", "React JS"],
  category: "Web App",
  github: "#",
  demo: "https://ems-seven-ruby.vercel.app/",
  highlights: [
    "Event creation & scheduling",
    "Attendee registration system",
    "Admin dashboard & analytics",
    "Responsive & mobile-friendly",
  ],
  color: "#f5a623",
};

const Projects = () => (
  <section className="projects section" id="projects">
    <div className="container">
      <p className="section-label">03. What I've Built</p>
      <h2 className="section-heading">
        Featured <em className="projects__em">Project</em>
      </h2>

      {/* Single featured project card — wide layout */}
      <article className="project-card project-card--featured">
        {/* Top meta */}
        <div className="project-card__top">
          <span className="project-card__number mono">{project.number}</span>
          <span className="project-card__category">{project.category}</span>
        </div>

        <div className="project-card__body">
          {/* ── Left: text content ── */}
          <div className="project-card__left">
            <div
              className="project-card__accent"
              style={{ background: project.color }}
            ></div>

            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.description}</p>

            {/* Tech tags */}
            <div className="project-card__tech">
              {project.tech.map((t) => (
                <span key={t} className="project-card__tech-tag">{t}</span>
              ))}
            </div>

            {/* Links */}
            <div className="project-card__links">
            
              <a
                href={"https://ems-seven-ruby.vercel.app/</div>project.demo"}
                className="project-card__link project-card__link--accent"
                onClick={(e) => e.preventDefault()}
              >
                Live Demo
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            </div>
          </div>

          {/* ── Right: highlights + mockup ── */}
          <div className="project-card__right">
            <p className="project-card__highlights-title mono">Key Features</p>
            <ul className="project-card__highlights">
              {project.highlights.map((h) => (
                <li key={h} className="project-card__highlight-item">
                  <span className="project-card__highlight-dot"></span>
                  {h}
                </li>
              ))}
            </ul>

            {/* Browser-window mockup (decorative) */}
            <div className="project-card__mockup">
              <div className="project-card__mockup-bar">
                <span></span><span></span><span></span>
              </div>
              <div className="project-card__mockup-body">
                <div className="mockup-line mockup-line--short"></div>
                <div className="mockup-line mockup-line--long"></div>
                <div className="mockup-grid">
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                </div>
                <div className="mockup-line mockup-line--medium"></div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <p className="projects__note mono">
        * More projects are in progress. GitHub &amp; demo links are placeholders.
      </p>
    </div>
  </section>
);

export default Projects;
