// Navbar.jsx - Responsive navigation with dark/light toggle
import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = ({ darkMode, toggleTheme }) => {
  // Track scroll position to add shadow on scroll
  const [scrolled, setScrolled] = useState(false);
  // Mobile menu open/close state
  const [menuOpen, setMenuOpen] = useState(false);

  // Nav links configuration
  const links = ["Home", "About", "Skills", "Projects", "Contact"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container">
        {/* Logo */}
        <div className="navbar__logo" onClick={() => scrollTo("home")}>
          <span className="navbar__logo-bracket">&lt;</span>
          <span className="navbar__logo-name">AR</span>
          <span className="navbar__logo-bracket">/&gt;</span>
        </div>

        {/* Desktop Links */}
        <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          {links.map((link) => (
            <li key={link}>
              <button
                className="navbar__link"
                onClick={() => scrollTo(link)}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="navbar__controls">
          {/* Theme Toggle */}
          <button
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
