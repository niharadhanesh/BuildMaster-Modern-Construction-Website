import { Link } from 'react-router-dom';

export default function About() {
  const pillars = [
    { title: 'Precision Engineering', desc: 'Every millimeter matters. Our engineering teams apply rigorous standards from structural design to final finish.' },
    { title: 'Safety First Culture', desc: 'Zero-incident mindset embedded across every project phase, crew, and subcontractor relationship.' },
    { title: 'Sustainable Build', desc: 'LEED-certified practices, recycled materials programs, and energy-efficient systems in every project.' },
    { title: 'On-Time Delivery', desc: '97% on-schedule completion rate across 850+ projects—because time is your most valuable asset.' },
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <div className="section-label">Who We Are</div>
            <h2 className="about-title">
              More Than
              <br />
              <span className="text-gradient">Builders.</span>
              <br />
              We're Partners.
            </h2>

            <div className="about-divider" />

            <p className="about-p">
              Founded in 1998 by a team of structural engineers and project visionaries,
              BuildMaster has grown from a regional contractor into one of North America's
              most trusted construction groups — without ever compromising the hands-on
              attention that made us great.
            </p>
            <p className="about-p">
              Today, our 1,200+ skilled professionals operate across 40 states and
              12 countries, delivering $2.4B in annual project value with the same
              core belief: <em>every structure we build is someone's life's work.</em>
            </p>

            <Link to="/about" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
              <span>Our Full Story</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          <div className="about-right">
            <div className="pillars-grid">
              {pillars.map((p, i) => (
                <div key={p.title} className="pillar-card" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="pillar-num">0{i + 1}</div>
                  <h4 className="pillar-title">{p.title}</h4>
                  <p className="pillar-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-band">
          <div className="band-inner">
            {['Commercial', 'Residential', 'Infrastructure', 'Industrial', 'Renovation', 'Consulting'].map(t => (
              <div key={t} className="band-item">
                <span className="band-dot">✦</span>
                <span>{t}</span>
              </div>
            ))}
            {/* Duplicate for loop */}
            {['Commercial', 'Residential', 'Infrastructure', 'Industrial', 'Renovation', 'Consulting'].map(t => (
              <div key={t + '_dup'} className="band-item">
                <span className="band-dot">✦</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          padding: 7rem 0 0;
          background: var(--black);
          overflow: hidden;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
          margin-bottom: 5rem;
        }

        .about-title {
          font-size: clamp(3rem, 5vw, 5rem);
          line-height: 0.95;
          margin-top: 1rem;
          margin-bottom: 2rem;
        }

        .about-divider {
          width: 60px;
          height: 2px;
          background: var(--amber);
          margin-bottom: 2rem;
        }

        .about-p {
          font-size: 0.95rem;
          color: var(--concrete-light);
          line-height: 1.9;
          margin-bottom: 1rem;
        }

        .about-p em {
          color: var(--amber);
          font-style: normal;
          font-weight: 600;
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--dark-3);
        }

        .pillar-card {
          background: var(--dark);
          padding: 2rem 1.75rem;
          position: relative;
          overflow: hidden;
          transition: background 0.3s ease;
          animation: fadeUp 0.7s ease both;
        }

        .pillar-card:hover {
          background: var(--dark-2);
        }

        .pillar-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--amber);
          transition: width 0.4s ease;
        }

        .pillar-card:hover::after {
          width: 100%;
        }

        .pillar-num {
          font-family: var(--font-display);
          font-size: 2.5rem;
          color: rgba(245,166,35,0.12);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .pillar-title {
          font-family: var(--font-condensed);
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--white);
          margin-bottom: 0.75rem;
        }

        .pillar-desc {
          font-size: 0.85rem;
          color: var(--concrete);
          line-height: 1.7;
        }

        /* Marquee band */
        .about-band {
          overflow: hidden;
          border-top: 1px solid var(--dark-3);
          border-bottom: 1px solid var(--dark-3);
          padding: 1.25rem 0;
          background: var(--dark);
        }

        .band-inner {
          display: flex;
          gap: 0;
          animation: marquee 20s linear infinite;
          width: max-content;
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .band-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0 2.5rem;
          font-family: var(--font-display);
          font-size: 1.1rem;
          letter-spacing: 0.08em;
          color: var(--concrete);
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .band-item:hover {
          color: var(--amber);
        }

        .band-dot {
          color: var(--amber);
          font-size: 0.6rem;
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 600px) {
          .pillars-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}