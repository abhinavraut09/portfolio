// Hero.jsx - Full-screen hero section
import "./Hero.css";

const Hero = () => {
  // Smooth scroll helper
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      {/* Background decorative grid */}
      <div className="hero__grid-bg" aria-hidden="true"></div>

      {/* Glowing orb decorations */}
      <div className="hero__orb hero__orb--1" aria-hidden="true"></div>
      <div className="hero__orb hero__orb--2" aria-hidden="true"></div>

      <div className="container hero__container">
        {/* Text content */}
        <div className="hero__content">
          {/* Status badge */}
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            <span>Available for opportunities</span>
          </div>

          {/* Main heading */}
          <h1 className="hero__title">
            <span className="hero__title-greeting">Hello, I'm</span>
            <span className="hero__title-name">Abhinav</span>
            <span className="hero__title-name hero__title-name--accent">Raut.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle">
            Student&nbsp;
            <span className="hero__subtitle-sep">&#8212;</span>
            &nbsp;Aspiring Web Developer
          </p>

          {/* Intro paragraph */}
          <p className="hero__intro">
            I am a passionate web developer currently learning React and
            building creative projects. I turn ideas into clean, responsive
            digital experiences.
          </p>

          {/* CTA buttons */}
          <div className="hero__actions">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo("contact")}
            >
              Contact Me
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo("projects")}
            >
              View Work
            </button>
          </div>

          {/* Quick stats */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">1</span>
              <span className="hero__stat-label">Project</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">4</span>
              <span className="hero__stat-label">Skills</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">∞</span>
              <span className="hero__stat-label">Curiosity</span>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className="hero__image-wrap">
          <div className="hero__image-ring"></div>
          <div className="hero__image-container">
            {/* Placeholder avatar with initials */}
            <div className="hero__avatar">
              <span>AR</span>
            </div>
          </div>

          {/* Floating tech badges */}
          <div className="hero__badge-float hero__badge-float--react">React JS</div>
          <div className="hero__badge-float hero__badge-float--css">CSS3</div>
          <div className="hero__badge-float hero__badge-float--js">JS</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" onClick={() => scrollTo("about")}>
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
