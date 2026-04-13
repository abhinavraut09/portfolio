// Skills.jsx - Skills section with animated progress bars and cards
import { useEffect, useRef, useState } from "react";
import "./Skills.css";

// Skill data — add/edit skills here
const skills = [
  {
    name: "HTML",
    level: 88,
    icon: "🌐",
    description: "Semantic markup, accessibility, SEO-friendly structure.",
    color: "#e34c26",
  },
  {
    name: "CSS",
    level: 80,
    icon: "🎨",
    description: "Flexbox, Grid, animations, responsive design.",
    color: "#264de4",
  },
  {
    name: "JavaScript",
    level: 70,
    icon: "⚡",
    description: "ES6+, DOM manipulation, async programming.",
    color: "#f7df1e",
  },
  {
    name: "React JS",
    level: 65,
    icon: "⚛️",
    description: "Functional components, hooks, state management.",
    color: "#61dafb",
  },
];

// Individual skill card with animated progress bar
const SkillCard = ({ skill, animate }) => (
  <div className="skill-card">
    <div className="skill-card__header">
      <span className="skill-card__icon">{skill.icon}</span>
      <div className="skill-card__meta">
        <h3 className="skill-card__name">{skill.name}</h3>
        <span className="skill-card__level mono">{skill.level}%</span>
      </div>
    </div>

    <p className="skill-card__desc">{skill.description}</p>

    {/* Progress bar */}
    <div className="skill-card__bar-track">
      <div
        className="skill-card__bar-fill"
        style={{
          width: animate ? `${skill.level}%` : "0%",
          background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
        }}
      ></div>
    </div>
  </div>
);

const Skills = () => {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  // Trigger bar animation when section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <div className="container">
        <p className="section-label">02. What I Know</p>
        <h2 className="section-heading">
          My <em className="skills__em">Skills</em>
        </h2>

        <div className="skills__grid">
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} animate={animate} />
          ))}
        </div>

        {/* Currently learning section */}
        <div className="skills__learning">
          <span className="skills__learning-label mono">
            Currently exploring →
          </span>
          {["Node.js", "TypeScript", "Git", "Java (Android)"].map((tech) => (
            <span key={tech} className="skills__tag">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
