import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    num: '01',
    icon: '🏗️',
    title: 'Commercial Construction',
    desc: 'We bring commercial visions to life — from corporate campuses and office towers to mixed-use developments and retail centers. Every project is engineered for long-term value and modern performance.',
    features: ['Office Towers', 'Retail Centers', 'Mixed-Use Developments', 'Hotels & Hospitality', 'Data Centers', 'Healthcare Facilities'],
    stats: [{ val: '320+', label: 'Projects' }, { val: '$1.2B', label: 'Value' }],
  },
  {
    num: '02',
    icon: '🏠',
    title: 'Residential Development',
    desc: 'From single-family custom homes to large-scale planned communities, our residential division delivers exceptional craftsmanship and livability in every square foot.',
    features: ['Custom Luxury Homes', 'Multi-Family Complexes', 'Planned Communities', 'Condominiums', 'Affordable Housing', 'Senior Living'],
    stats: [{ val: '180+', label: 'Projects' }, { val: '12K+', label: 'Units Built' }],
  },
  {
    num: '03',
    icon: '🌉',
    title: 'Infrastructure & Civil',
    desc: 'Our civil engineering teams tackle the backbone of society — bridges, highways, transit systems, and public utilities built to serve for generations.',
    features: ['Bridges & Overpasses', 'Highway Systems', 'Rail & Transit', 'Water Treatment', 'Airport Infrastructure', 'Tunneling'],
    stats: [{ val: '90+', label: 'Projects' }, { val: '$900M+', label: 'Value' }],
  },
  {
    num: '04',
    icon: '🏭',
    title: 'Industrial Facilities',
    desc: 'Purpose-built manufacturing plants, distribution hubs, and logistics facilities engineered to maximize operational efficiency and workflow.',
    features: ['Manufacturing Plants', 'Warehouses & DCs', 'Cold Storage', 'Refineries', 'Power Plants', 'Logistics Hubs'],
    stats: [{ val: '140+', label: 'Projects' }, { val: '50M sq ft', label: 'Built' }],
  },
  {
    num: '05',
    icon: '🔨',
    title: 'Renovation & Retrofit',
    desc: 'Breathing new life into existing structures — we specialize in adaptive reuse, seismic retrofitting, historic preservation, and energy efficiency upgrades.',
    features: ['Seismic Retrofitting', 'Historic Preservation', 'LEED Upgrades', 'ADA Compliance', 'Structural Reinforcement', 'Interior Remodeling'],
    stats: [{ val: '75+', label: 'Projects' }, { val: '97%', label: 'On Schedule' }],
  },
  {
    num: '06',
    icon: '📐',
    title: 'Project Consultation',
    desc: 'Expert advisory services from concept to completion — feasibility studies, cost modeling, risk assessment, and full project management.',
    features: ['Feasibility Studies', 'Cost Estimation', 'Risk Management', 'PM Services', 'Value Engineering', 'Permit Coordination'],
    stats: [{ val: '50+', label: 'Clients' }, { val: '$4.5B', label: 'Advised Value' }],
  },
];

export default function ServicesPage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrapper" ref={sectionRef}>
      <section className="page-hero">
        <div className="ph-bg-num">SERVICES</div>
        <div className="container">
          <div className="section-label">What We Do</div>
          <h1 className="page-hero-title">
            End-to-End<br />
            <span className="text-gradient">Construction Solutions</span>
          </h1>
          <p className="page-hero-desc">
            Six core disciplines. One unified team. Infinite potential.
          </p>
        </div>
        <div className="ph-line" />
      </section>

      <section className="services-detail-section">
        <div className="container">
          {services.map((s, i) => (
            <div
              key={s.num}
              className={`service-detail-row ${i % 2 !== 0 ? 'reverse' : ''} reveal`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="sd-left">
                <div className="sd-num">{s.num}</div>
                <div className="sd-icon">{s.icon}</div>
                <h2 className="sd-title">{s.title}</h2>
                <p className="sd-desc">{s.desc}</p>
                <div className="sd-stats">
                  {s.stats.map(st => (
                    <div key={st.label} className="sd-stat">
                      <div className="sd-stat-val">{st.val}</div>
                      <div className="sd-stat-label">{st.label}</div>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                  <span>Request Service</span>
                </Link>
              </div>
              <div className="sd-right">
                <div className="sd-features">
                  <div className="sd-feat-title">Capabilities</div>
                  <ul className="sd-feat-list">
                    {s.features.map(f => (
                      <li key={f}>
                        <span className="feat-bullet">◆</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .page-hero {
          min-height: 50vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 8rem 0 4rem;
          position: relative;
          overflow: hidden;
          background: var(--black);
        }

        .ph-bg-num {
          position: absolute;
          right: -1rem;
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-display);
          font-size: clamp(5rem, 12vw, 16rem);
          color: rgba(245,166,35,0.04);
          pointer-events: none;
          white-space: nowrap;
        }

        .page-hero-title {
          font-size: clamp(2.5rem, 6vw, 6rem);
          line-height: 0.95;
          margin: 1rem 0;
        }

        .page-hero-desc {
          font-size: 1rem;
          color: var(--concrete-light);
          max-width: 400px;
          line-height: 1.7;
          margin-top: 0.75rem;
        }

        .ph-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--amber), transparent);
        }

        .services-detail-section {
          padding: 5rem 0;
          background: var(--black);
        }

        .service-detail-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
          padding: 4rem 0;
          border-bottom: 1px solid var(--dark-3);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .service-detail-row.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .service-detail-row.reverse {
          direction: rtl;
        }

        .service-detail-row.reverse > * {
          direction: ltr;
        }

        .sd-num {
          font-family: var(--font-display);
          font-size: 5rem;
          color: rgba(245,166,35,0.1);
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .sd-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .sd-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 3rem);
          color: var(--white);
          margin-bottom: 1rem;
        }

        .sd-desc {
          font-size: 0.95rem;
          color: var(--concrete-light);
          line-height: 1.9;
          margin-bottom: 1.5rem;
        }

        .sd-stats {
          display: flex;
          gap: 2.5rem;
        }

        .sd-stat-val {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--amber);
          line-height: 1;
        }

        .sd-stat-label {
          font-family: var(--font-condensed);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--concrete);
          margin-top: 0.2rem;
        }

        .sd-features {
          background: var(--dark);
          border: 1px solid var(--dark-3);
          padding: 2.5rem;
          border-top: 3px solid var(--amber);
        }

        .sd-feat-title {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1.5rem;
        }

        .sd-feat-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .sd-feat-list li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: var(--concrete-light);
          transition: color 0.2s ease;
        }

        .sd-feat-list li:hover {
          color: var(--white);
        }

        .feat-bullet {
          color: var(--amber);
          font-size: 0.4rem;
          flex-shrink: 0;
        }

        @media (max-width: 900px) {
          .service-detail-row,
          .service-detail-row.reverse {
            grid-template-columns: 1fr;
            direction: ltr;
            gap: 2rem;
          }
        }
      `}</style>
    </div>
  );
}