// About.jsx - About me section
import "./About.css";

const About = () => {
  // Personal info items for the card list
  const info = [
    { label: "Name", value: "Abhinav Raut" },
    { label: "Role", value: "Student" },
    { label: "Focus", value: "React & Frontend Dev" },
    { label: "Location", value: "India" },
    { label: "Email", value: "abhinavraut1010@gmail.com" },
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        {/* Section label */}
        <p className="section-label">01. Who I Am</p>

        <div className="about__grid">
          {/* Left: Text */}
          <div className="about__text">
            <h2 className="section-heading about__heading">
              A bit about
              <br />
              <em>myself.</em>
            </h2>

            <p className="about__para">
            I am a final-year Computer Engineering student at NIT Polytechnic College with a keen interest in web application development. As a learner, I am continuously improving my skills by working on projects and exploring new technologies to build better and more interactive web experiences.
            </p>

            <p className="about__para">
              When I'm not coding, you'll find me exploring new tech, solving
              problems, or working on personal projects that push my
              boundaries. I believe in writing clean, maintainable code and
              building experiences that genuinely help people.
            </p>

            {/* Quote block */}
            <blockquote className="about__quote">
              "The best way to learn is to build."
            </blockquote>
          </div>

          {/* Right: Info card */}
          <div className="about__card">
            <div className="about__card-header">
              <span className="mono about__card-title">abhinav.info</span>
              <div className="about__card-dots">
                <span></span><span></span><span></span>
              </div>
            </div>

            <ul className="about__info-list">
              {info.map(({ label, value }) => (
                <li key={label} className="about__info-item">
                  <span className="about__info-label">{label}</span>
                  <span className="about__info-value">{value}</span>
                </li>
              ))}
            </ul>

            {/* Download CV button (placeholder) */}
            <a
              href="file:///C:/Users/Abhinav/Downloads/AbhinavResume.pdf"
              className="btn btn-primary about__cv-btn"
              onClick={(e) => e.preventDefault()}
            >
              DOWNLOAD RESUME
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
