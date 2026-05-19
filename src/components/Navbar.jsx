import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <div className="logo-mark">
              <span>B</span>
            </div>
            <div className="logo-text">
              <span className="logo-name">BuildMaster</span>
              <span className="logo-tagline">Construction Group</span>
            </div>
          </Link>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                  <span className="link-underline" />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="nav-cta">
                <span>Get a Quote</span>
              </Link>
            </li>
          </ul>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.4s ease;
        }

        .navbar.scrolled {
          padding: 1rem 0;
          background: rgba(10, 10, 8, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(245, 166, 35, 0.15);
        }

        .nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .logo-mark {
          width: 40px;
          height: 40px;
          background: var(--amber);
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          flex-shrink: 0;
        }

        .logo-mark span {
          font-family: var(--font-display);
          font-size: 1.2rem;
          color: var(--black);
          line-height: 1;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-name {
          font-family: var(--font-display);
          font-size: 1.3rem;
          letter-spacing: 0.05em;
          color: var(--white);
          line-height: 1;
        }

        .logo-tagline {
          font-family: var(--font-condensed);
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--amber);
          line-height: 1;
          margin-top: 2px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          list-style: none;
        }

        .nav-link {
          position: relative;
          font-family: var(--font-condensed);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--concrete-light);
          padding: 0.5rem 0.75rem;
          transition: color 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--white);
        }

        .link-underline {
          position: absolute;
          bottom: 0;
          left: 0.75rem;
          right: 0.75rem;
          height: 1px;
          background: var(--amber);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }

        .nav-link:hover .link-underline,
        .nav-link.active .link-underline {
          transform: scaleX(1);
        }

        .nav-cta {
          display: inline-flex;
          align-items: center;
          padding: 0.6rem 1.5rem;
          background: var(--amber);
          color: var(--black);
          font-family: var(--font-condensed);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-left: 1rem;
          position: relative;
          overflow: hidden;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          transition: all 0.3s ease;
        }

        .nav-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--amber-light);
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }

        .nav-cta:hover::before {
          transform: translateX(0);
        }

        .nav-cta span {
          position: relative;
          z-index: 1;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .hamburger span {
          display: block;
          width: 26px;
          height: 2px;
          background: var(--white);
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .hamburger.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        @media (max-width: 900px) {
          .hamburger { display: flex; }

          .nav-links {
            position: fixed;
            inset: 0;
            flex-direction: column;
            justify-content: center;
            background: var(--black);
            transform: translateX(100%);
            transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            gap: 2rem;
            z-index: 999;
          }

          .nav-links.open {
            transform: translateX(0);
          }

          .nav-link {
            font-size: 1rem;
          }

          .nav-cta {
            margin-left: 0;
          }
        }
      `}</style>
    </>
  );
}