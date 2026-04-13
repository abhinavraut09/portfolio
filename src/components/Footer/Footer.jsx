// Footer.jsx - Site footer
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container footer__container">
        {/* Logo */}
        <div className="footer__logo">
          <span className="footer__logo-bracket">&lt;</span>
          <span className="footer__logo-name">AR</span>
          <span className="footer__logo-bracket">/&gt;</span>
        </div>

        {/* Copyright */}
        <p className="footer__copy">
          © 2026 Abhinav Raut. All rights reserved.
        </p>

        {/* Back to top */}
        <button className="footer__top-btn" onClick={scrollToTop} aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </button>
      </div>

      {/* Bottom border accent */}
      <div className="footer__accent-bar"></div>
    </footer>
  );
};

export default Footer;
