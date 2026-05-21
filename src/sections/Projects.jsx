import { useState } from 'react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Apex Tower',
    category: 'Commercial',
    location: 'Manhattan, NY',
    year: '2023',
    value: '$480M',
    color: '#1a2030',
    accent: '#f5a623',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    desc: '72-floor mixed-use skyscraper with LEED Platinum certification.',
  },
  {
    id: 2,
    title: 'Riverside Commons',
    category: 'Residential',
    location: 'Chicago, IL',
    year: '2023',
    value: '$120M',
    color: '#1a2820',
    accent: '#4caf50',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop',
    desc: 'Luxury waterfront residential complex with 340 units.',
  },
  {
    id: 3,
    title: 'Harbor Bridge',
    category: 'Infrastructure',
    location: 'Seattle, WA',
    year: '2022',
    value: '$890M',
    color: '#201a1a',
    accent: '#e74c3c',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop',
    desc: 'Cable-stayed bridge spanning 1.2km over Puget Sound.',
  },
  {
    id: 4,
    title: 'TechZone Campus',
    category: 'Industrial',
    location: 'Austin, TX',
    year: '2022',
    value: '$260M',
    color: '#1a1a2a',
    accent: '#9b59b6',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
    desc: '2.4M sq ft integrated technology manufacturing campus.',
  },
  {
    id: 5,
    title: 'Grand Central Plaza',
    category: 'Commercial',
    location: 'Los Angeles, CA',
    year: '2021',
    value: '$340M',
    color: '#201e10',
    accent: '#f39c12',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop',
    desc: 'Iconic retail and hospitality landmark in downtown LA.',
  },
  {
    id: 6,
    title: 'Oceanview Residences',
    category: 'Residential',
    location: 'Miami, FL',
    year: '2021',
    value: '$95M',
    color: '#10201e',
    accent: '#1abc9c',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
    desc: 'Coastal luxury towers with smart-home integration.',
  },
];

const filters = ['All', 'Commercial', 'Residential', 'Infrastructure', 'Industrial'];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active);

  return (
    <section className="projects-section">
      <div className="container">
        <div className="projects-header">
          <div className="section-label">Our Work</div>
          <div className="projects-head-row">
            <h2 className="projects-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="proj-filters">
              {filters.map(f => (
                <button
                  key={f}
                  className={`filter-btn ${active === f ? 'active' : ''}`}
                  onClick={() => setActive(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className={`proj-card ${i === 0 ? 'featured' : ''}`}
              style={{ '--proj-color': p.color, '--proj-accent': p.accent }}
            >
              <div className="proj-visual">
                {/* Added Image */}
                <img src={p.image} alt={p.title} className="proj-image" />

                <div className="proj-overlay"></div>

                <div className="proj-category">{p.category}</div>
                <div className="proj-value">{p.value}</div>

                <div className="proj-visual-content">
                  <div className="proj-shape" />
                </div>
              </div>

              <div className="proj-info">
                <div className="proj-meta">
                  <span>{p.location}</span>
                  <span>{p.year}</span>
                </div>

                <h3 className="proj-name">{p.title}</h3>

                <p className="proj-desc">{p.desc}</p>

                <Link to="/projects" className="proj-link">
                  View Case Study
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-footer">
          <Link to="/projects" className="btn-outline">
            <span>View All Projects</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
       .projects-section {
  padding: 7rem 0;

  background:
    linear-gradient(
      135deg,
      rgba(8, 45, 52, 0.55),
      rgba(69, 112, 128, 0.35)
    ),
    url("https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80&auto=format&fit=crop");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;

  position: relative;
}

        .projects-head-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .projects-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 0.95;
        }

        .projects-header {
          margin-bottom: 3rem;
        }

        .proj-filters {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.5rem 1rem;
          background: transparent;
          color: var(--concrete);
          border: 1px solid var(--dark-3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn:hover,
        .filter-btn.active {
          background: var(--amber);
          color: var(--black);
          border-color: var(--amber);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

       .proj-card {
  background: linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.85),
    rgba(69, 112, 128, 0.15)
  );
  border: 1px solid rgba(69, 112, 128, 0.25);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

        .proj-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        }

        .proj-card.featured {
          grid-column: span 2;
        }

        .proj-visual {
          height: 220px;
          background: var(--proj-color, var(--dark-3));
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .proj-card.featured .proj-visual {
          height: 280px;
        }
          .proj-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 25px 70px rgba(69, 112, 128, 0.25);
}

        /* Added Image Style */
        .proj-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          top: 0;
          left: 0;
          transition: transform 0.6s ease;
        }

        .proj-card:hover .proj-image {
          transform: scale(1.08);
        }
        .proj-name {
  position: relative;
}

.proj-name::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0%;
  height: 2px;
  background: #457080;
  transition: width 0.4s ease;
}

.proj-card:hover .proj-name::after {
  width: 60%;
}
        /* Dark Overlay */
        .proj-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.75),
            rgba(0,0,0,0.2)
          );
          z-index: 1;
        }

        .proj-visual-content {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .proj-shape {
          width: 60%;
          height: 60%;
          border: 2px solid var(--proj-accent, var(--amber));
          opacity: 0.3;
          transform: rotate(15deg);
          transition: transform 0.6s ease, opacity 0.3s ease;
        }

        .proj-card:hover .proj-shape {
          transform: rotate(0deg) scale(1.1);
          opacity: 0.5;
        }

        .proj-category {
          position: absolute;
          top: 1rem;
          left: 1rem;
          font-family: var(--font-condensed);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--proj-accent, var(--amber));
          border: 1px solid currentColor;
          padding: 0.2rem 0.5rem;
          z-index: 3;
        }

        .proj-value {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          font-family: var(--font-display);
          font-size: 1.4rem;
          color: rgba(255,255,255,0.3);
          z-index: 3;
        }

        .proj-info {
          padding: 1.5rem;
        }

        .proj-meta {
          display: flex;
          gap: 1.5rem;
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--concrete);
          margin-bottom: 0.5rem;
        }

        .proj-name {
          font-family: var(--font-display);
          font-size: 1.6rem;
          color: var(--white);
          margin-bottom: 0.5rem;
          transition: color 0.3s ease;
        }

        .proj-card:hover .proj-name {
          color: var(--amber);
        }

        .proj-desc {
          font-size: 0.85rem;
          color: var(--concrete);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .proj-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--amber);
          transition: gap 0.3s ease;
        }

        .proj-link:hover {
          gap: 0.75rem;
        }

        .projects-footer {
          display: flex;
          justify-content: center;
          margin-top: 3rem;
        }

        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .proj-card.featured {
            grid-column: span 2;
          }
        }

        @media (max-width: 640px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }

          .proj-card.featured {
            grid-column: span 1;
          }

          .projects-head-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}