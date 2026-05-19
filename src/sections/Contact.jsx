import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <section className="contact-cta">
      <div className="cta-grid-bg" />
      <div className="container">
        <div className="cta-inner">
          <div className="cta-text">
            <div className="section-label">Start a Project</div>
            <h2 className="cta-title">
              Ready to Build<br />
              <span className="text-gradient">Something Great?</span>
            </h2>
            <p className="cta-desc">
              Our project team is ready to turn your vision into reality.
              Get your free consultation and detailed estimate within 48 hours.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn-primary cta-btn">
              <span>Get Free Estimate</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <div className="cta-or">or call us</div>
            <a href="tel:+18005558453" className="cta-phone">+1 (800) 555-BUILD</a>
          </div>
        </div>
      </div>

      <style>{`
        .contact-cta {
          padding: 6rem 0;
          background: var(--black);
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--dark-3);
        }

        .cta-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .contact-cta::before {
          content: 'BUILD';
          position: absolute;
          left: -1rem;
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-display);
          font-size: 18rem;
          color: rgba(245,166,35,0.02);
          pointer-events: none;
          white-space: nowrap;
        }

        .cta-inner {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .cta-title {
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          line-height: 0.95;
          margin-top: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .cta-desc {
          font-size: 0.95rem;
          color: var(--concrete-light);
          line-height: 1.8;
          max-width: 400px;
        }

        .cta-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
        }

        .cta-btn {
          font-size: 1rem;
          padding: 1.25rem 3rem;
          animation: pulseGlow 3s ease infinite;
        }

        .cta-or {
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--concrete);
        }

        .cta-phone {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--white);
          transition: color 0.3s ease;
          letter-spacing: 0.02em;
        }

        .cta-phone:hover {
          color: var(--amber);
        }

        @media (max-width: 768px) {
          .cta-inner {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}