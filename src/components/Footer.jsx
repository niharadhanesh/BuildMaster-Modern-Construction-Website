import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid-bg" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-mark-sm"><span>B</span></div>
              <div>
                <div className="brand-name">BuildMaster</div>
                <div className="brand-sub">Construction Group</div>
              </div>
            </div>
            <p className="footer-desc">
              Engineering excellence since 1998. We don't just build structures—
              we forge legacies in concrete, steel, and ambition.
            </p>
            <div className="footer-socials">
              {['LinkedIn', 'Instagram', 'Twitter', 'YouTube'].map(s => (
                <a key={s} href="#" className="social-link">{s[0]}</a>
              ))}
            </div>
          </div>

          <div className="footer-nav-group">
            <h4 className="footer-nav-title">Company</h4>
            <ul>
              {['About Us', 'Our Team', 'Careers', 'News & Press'].map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-nav-group">
            <h4 className="footer-nav-title">Services</h4>
            <ul>
              {['Commercial Build', 'Residential', 'Infrastructure', 'Renovation', 'Consultation'].map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-group">
            <h4 className="footer-nav-title">Contact</h4>
            <div className="contact-items">
              <div className="contact-item">
                <span className="ci-label">HQ</span>
                <span>48 Industrial Blvd, Suite 900<br/>New York, NY 10013</span>
              </div>
              <div className="contact-item">
                <span className="ci-label">Call</span>
                <span>+1 (800) 555-BUILD</span>
              </div>
              <div className="contact-item">
                <span className="ci-label">Mail</span>
                <span>hello@buildmaster.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>© {year} BuildMaster Construction Group. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Site Map</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          background: var(--dark);
          border-top: 1px solid var(--dark-3);
          padding: 5rem 0 2rem;
          overflow: hidden;
        }

        .footer-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(245,166,35,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 4rem;
          margin-bottom: 4rem;
          position: relative;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .logo-mark-sm {
          width: 36px;
          height: 36px;
          background: var(--amber);
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          flex-shrink: 0;
        }

        .logo-mark-sm span {
          font-family: var(--font-display);
          font-size: 1.1rem;
          color: var(--black);
        }

        .brand-name {
          font-family: var(--font-display);
          font-size: 1.2rem;
          color: var(--white);
        }

        .brand-sub {
          font-family: var(--font-condensed);
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--amber);
        }

        .footer-desc {
          font-size: 0.9rem;
          color: var(--concrete);
          line-height: 1.7;
          max-width: 300px;
          margin-bottom: 2rem;
        }

        .footer-socials {
          display: flex;
          gap: 0.75rem;
        }

        .social-link {
          width: 36px;
          height: 36px;
          border: 1px solid var(--dark-3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--concrete);
          transition: all 0.3s ease;
          clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
        }

        .social-link:hover {
          border-color: var(--amber);
          color: var(--amber);
          background: rgba(245,166,35,0.1);
        }

        .footer-nav-title {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1.5rem;
        }

        .footer-nav-group ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-nav-group a {
          font-size: 0.9rem;
          color: var(--concrete);
          transition: color 0.3s ease;
          position: relative;
          padding-left: 0;
        }

        .footer-nav-group a::before {
          content: '—';
          opacity: 0;
          margin-right: 0.5rem;
          color: var(--amber);
          transition: opacity 0.3s ease;
        }

        .footer-nav-group a:hover {
          color: var(--white);
          padding-left: 1.5rem;
          transition: color 0.3s ease, padding-left 0.3s ease;
        }

        .footer-nav-group a:hover::before {
          opacity: 1;
          position: absolute;
          left: 0;
        }

        .contact-items {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          font-size: 0.9rem;
          color: var(--concrete);
          line-height: 1.6;
        }

        .ci-label {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--amber);
          flex-shrink: 0;
          margin-top: 0.1rem;
          min-width: 30px;
        }

        .footer-divider {
          height: 1px;
          background: var(--dark-3);
          margin-bottom: 2rem;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          letter-spacing: 0.05em;
          color: var(--concrete);
        }

        .footer-legal {
          display: flex;
          gap: 2rem;
        }

        .footer-legal a {
          color: var(--concrete);
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: var(--amber);
        }

        @media (max-width: 1024px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 640px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}