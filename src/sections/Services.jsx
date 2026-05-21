import { useEffect, useRef } from 'react';

const services = [
  {
    icon: '🏗️',
    num: '01',
    title: 'Commercial Construction',
    desc: 'Office towers, retail complexes, and mixed-use developments delivered on time and beyond spec.',
    tags: ['High-Rise', 'Retail', 'Mixed-Use'],
  },
  {
    icon: '🏠',
    num: '02',
    title: 'Residential Development',
    desc: 'Luxury residences, planned communities, and affordable housing—built to stand a century.',
    tags: ['Luxury Homes', 'Communities', 'Multi-Family'],
  },
  {
    icon: '🌉',
    num: '03',
    title: 'Infrastructure & Civil',
    desc: 'Bridges, highways, transit systems, and utilities that keep society moving forward.',
    tags: ['Bridges', 'Roads', 'Utilities'],
  },
  {
    icon: '🏭',
    num: '04',
    title: 'Industrial Facilities',
    desc: 'Manufacturing plants, warehouses, and logistics hubs engineered for max efficiency.',
    tags: ['Manufacturing', 'Warehouses', 'Logistics'],
  },
  {
    icon: '🔨',
    num: '05',
    title: 'Renovation & Retrofit',
    desc: 'Transforming existing structures with modern upgrades, seismic retrofits, and sustainability.',
    tags: ['Remodel', 'Seismic', 'Green Upgrade'],
  },
  {
    icon: '📐',
    num: '06',
    title: 'Project Consultation',
    desc: 'Expert feasibility studies, cost estimation, and project management from concept to close.',
    tags: ['Feasibility', 'Cost Planning', 'PM'],
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.service-card');
    cards?.forEach(c => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section" ref={sectionRef}>
      <div className="container">
        <div className="services-header">
          <div>
            <div className="section-label">What We Do</div>
            <h2 className="services-title">
              Complete Construction<br />
              <span className="text-gradient">Solutions</span>
            </h2>
          </div>
          <p className="services-intro">
            From the first blueprint to the final inspection, BuildMaster
            provides end-to-end construction services backed by 26 years
            of industry-leading expertise.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.num}
              className="service-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="sc-num">{s.num}</div>
              <div className="sc-icon">{s.icon}</div>
              <h3 className="sc-title">{s.title}</h3>
              <p className="sc-desc">{s.desc}</p>
              <div className="sc-tags">
                {s.tags.map(t => (
                  <span key={t} className="sc-tag">{t}</span>
                ))}
              </div>
              <div className="sc-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
              <div className="sc-hover-bar" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .services-section {
          padding: 7rem 0;
          background:
  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
        }

        .services-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: end;
          margin-bottom: 4rem;
        }

        .services-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 0.95;
          margin-top: 0.5rem;
        }

        .services-intro {
          font-size: 1rem;
          color: var(--concrete-light);
          line-height: 1.8;
          max-width: 400px;
          align-self: end;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--dark-3);
        }

        .service-card {
          background: var(--black);
          padding: 2.5rem 2rem;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.3s ease;
          opacity: 0;
          transform: translateY(30px);
        }

        .service-card.visible {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.6s ease, transform 0.6s ease, background 0.3s ease;
        }

        .service-card:hover {
          background: var(--dark-2);
        }

        .sc-num {
          font-family: var(--font-display);
          font-size: 4rem;
          color: rgba(245,166,35,0.08);
          position: absolute;
          top: 0.5rem;
          right: 1.5rem;
          line-height: 1;
          transition: color 0.3s ease;
        }

        .service-card:hover .sc-num {
          color: rgba(245,166,35,0.15);
        }

        .sc-icon {
          font-size: 2rem;
          margin-bottom: 1.25rem;
          display: block;
        }

        .sc-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          color: var(--white);
          margin-bottom: 0.75rem;
          line-height: 1.1;
          transition: color 0.3s ease;
        }

        .service-card:hover .sc-title {
          color: var(--amber);
        }

        .sc-desc {
          font-size: 0.9rem;
          color: var(--concrete);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .sc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .sc-tag {
          font-family: var(--font-condensed);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--concrete);
          border: 1px solid var(--dark-3);
          padding: 0.2rem 0.6rem;
          transition: all 0.3s ease;
        }

        .service-card:hover .sc-tag {
          border-color: rgba(245,166,35,0.3);
          color: var(--amber);
        }

        .sc-arrow {
          color: var(--amber);
          opacity: 0;
          transform: translateX(-10px);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .service-card:hover .sc-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .sc-hover-bar {
          position: absolute;
          bottom: 0; left: 0;
          height: 2px;
          width: 0;
          background: var(--amber);
          transition: width 0.4s ease;
        }

        .service-card:hover .sc-hover-bar {
          width: 100%;
        }

        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .services-header {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}