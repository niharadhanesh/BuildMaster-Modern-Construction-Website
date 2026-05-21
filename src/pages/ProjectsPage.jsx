import { useState, useEffect, useRef } from 'react';  

const allProjects = [
  { 
    id: 1, 
    title: 'Apex Tower', 
    category: 'Commercial', 
    location: 'Manhattan, NY', 
    year: '2023', 
    value: '$480M', 
    size: '72 floors / 2.1M sq ft', 
    color: '#1a2030', 
    accent: '#f5a623',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop',
    desc: 'Manhattan\'s newest architectural landmark — 72 floors of mixed-use excellence with LEED Platinum designation and cutting-edge smart building systems.' 
  },
  { 
    id: 2, 
    title: 'Riverside Commons', 
    category: 'Residential', 
    location: 'Chicago, IL', 
    year: '2023', 
    value: '$120M', 
    size: '340 units', 
    color: '#1a2820', 
    accent: '#4caf50',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop',
    desc: 'Premium waterfront residential complex featuring 340 units across three towers with integrated amenity spaces and river views.' 
  },
  { 
    id: 3, 
    title: 'Harbor Bridge', 
    category: 'Infrastructure', 
    location: 'Seattle, WA', 
    year: '2022', 
    value: '$890M', 
    size: '1.2km span', 
    color: '#201a1a', 
    accent: '#e74c3c',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1600&auto=format&fit=crop',
    desc: 'The Pacific Northwest\'s longest cable-stayed bridge, spanning 1.2km over Puget Sound with eight lanes and a dedicated transit corridor.' 
  },
  { 
    id: 4, 
    title: 'TechZone Campus', 
    category: 'Industrial', 
    location: 'Austin, TX', 
    year: '2022', 
    value: '$260M', 
    size: '2.4M sq ft', 
    color: '#1a1a2a', 
    accent: '#9b59b6',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop',
    desc: 'Integrated technology manufacturing campus with 12 buildings, R&D labs, and production facilities for a Fortune 100 tech company.' 
  },
  { 
    id: 5, 
    title: 'Grand Central Plaza', 
    category: 'Commercial', 
    location: 'Los Angeles, CA', 
    year: '2021', 
    value: '$340M', 
    size: '850K sq ft', 
    color: '#201e10', 
    accent: '#f39c12',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop',
    desc: 'Iconic multi-block retail and hospitality destination in downtown LA, anchored by a 5-star hotel and world-class retail.' 
  },
  { 
    id: 6, 
    title: 'Oceanview Residences', 
    category: 'Residential', 
    location: 'Miami, FL', 
    year: '2021', 
    value: '$95M', 
    size: '220 units', 
    color: '#10201e', 
    accent: '#1abc9c',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop',
    desc: 'Twin luxury residential towers with ocean views, resort amenities, and integrated smart-home technology.' 
  },
  { 
    id: 7, 
    title: 'Metro Rail Extension', 
    category: 'Infrastructure', 
    location: 'Phoenix, AZ', 
    year: '2020', 
    value: '$1.1B', 
    size: '18.5km', 
    color: '#1c1a10', 
    accent: '#e67e22',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop',
    desc: '18.5km light rail extension connecting suburban communities to the downtown Phoenix core, with 14 new stations.' 
  },
  { 
    id: 8, 
    title: 'Northgate Medical Center', 
    category: 'Commercial', 
    location: 'Boston, MA', 
    year: '2020', 
    value: '$220M', 
    size: '600K sq ft', 
    color: '#1a1820', 
    accent: '#3498db',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop',
    desc: 'State-of-the-art medical research and treatment facility serving 200,000+ patients annually.' 
  },
  { 
    id: 9, 
    title: 'Heritage Lofts', 
    category: 'Renovation', 
    location: 'Brooklyn, NY', 
    year: '2019', 
    value: '$45M', 
    size: '80 units', 
    color: '#201818', 
    accent: '#e74c3c',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop',
    desc: 'Adaptive reuse of a 1920s industrial warehouse into 80 premium loft residences, preserving historic character with modern luxury.' 
  },
];

const filters = ['All', 'Commercial', 'Residential', 'Infrastructure', 'Industrial', 'Renovation'];

export default function ProjectsPage() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);
  const sectionRef = useRef(null);

  const filtered = active === 'All' ? allProjects : allProjects.filter(p => p.category === active);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.proj-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filtered]);

  return (
    <div className="page-wrapper" ref={sectionRef}>
      <section className="page-hero">
        <div className="ph-bg-num">PROJECTS</div>
        <div className="container">
          <div className="section-label">Our Portfolio</div>
          <h1 className="page-hero-title">
            850+ Structures.<br />
            <span className="text-gradient">Zero Compromises.</span>
          </h1>
        </div>
        <div className="ph-line" />
      </section>

      <section className="projects-full-section">
        <div className="container">
          <div className="proj-filter-bar proj-reveal">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn ${active === f ? 'active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
                {active === f && <span className="filter-count">{filtered.length}</span>}
              </button>
            ))}
          </div>

          <div className="projects-full-grid">
            {filtered.map((p, i) => (
              <div
                key={p.id}
                className="proj-item proj-reveal"
                style={{ '--proj-color': p.color, '--proj-accent': p.accent, transitionDelay: `${i * 0.07}s` }}
                onClick={() => setSelected(p)}
              >
                <div 
                  className="pi-visual"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url(${p.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="pi-cat">{p.category}</div>
                  <div className="pi-year">{p.year}</div>
                  <div className="pi-center-shape" />
                </div>

                <div className="pi-info">
                  <div className="pi-meta">
                    <span>{p.location}</span>
                    <span className="pi-value">{p.value}</span>
                  </div>

                  <h3 className="pi-title">{p.title}</h3>

                  <p className="pi-desc">{p.desc.substring(0, 100)}...</p>

                  <div className="pi-size">{p.size}</div>
                </div>

                <div className="pi-hover-overlay">
                  <span>View Details</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="proj-modal-overlay" onClick={() => setSelected(null)}>
          <div 
            className="proj-modal" 
            onClick={e => e.stopPropagation()} 
            style={{ '--proj-color': selected.color, '--proj-accent': selected.accent }}
          >
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>

            <div 
              className="modal-visual"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url(${selected.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="modal-cat">{selected.category}</div>
              <div className="modal-shape" />
            </div>

            <div className="modal-body">
              <div className="modal-meta">
                <span>{selected.location}</span>
                <span>•</span>
                <span>{selected.year}</span>
                <span>•</span>
                <span>{selected.size}</span>
              </div>

              <h2 className="modal-title">{selected.title}</h2>

              <p className="modal-desc">{selected.desc}</p>

              <div className="modal-value">{selected.value}</div>
              <div className="modal-value-label">Project Value</div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .page-hero {
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 8rem 0 4rem;
  position: relative;
  overflow: hidden;

  background-image:
    linear-gradient(
      135deg,
      rgba(11, 61, 74, 0.55),
      rgba(8, 45, 52, 0.35)
    ),
    url("https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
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

        .ph-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--amber), transparent);
        }

        .projects-full-section {
          padding: 4rem 0 6rem;
          background:  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
        }

        .proj-filter-bar {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 3rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--dark-3);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .proj-filter-bar.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .filter-btn {
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.6rem 1.25rem;
          background: transparent;
          color: var(--concrete);
          border: 1px solid var(--dark-3);
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-btn.active,
        .filter-btn:hover {
          background: var(--amber);
          color: var(--black);
          border-color: var(--amber);
        }

        .filter-count {
          background: var(--black);
          color: var(--amber);
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
        }

        .projects-full-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .proj-item {
          background: var(--dark);
          border: 1px solid var(--dark-3);
          cursor: pointer;
          overflow: hidden;
          position: relative;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease;
        }

        .proj-item.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .proj-item:hover {
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          transform: translateY(-6px) !important;
        }

        .pi-visual {
          height: 200px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.6s ease;
        }

        .proj-item:hover .pi-visual {
          transform: scale(1.05);
        }

        .pi-center-shape {
          width: 80px;
          height: 80px;
          border: 2px solid var(--proj-accent, var(--amber));
          opacity: 0.3;
          transform: rotate(45deg);
          transition: transform 0.5s ease, opacity 0.3s ease;
          backdrop-filter: blur(4px);
        }

        .proj-item:hover .pi-center-shape {
          transform: rotate(0deg) scale(1.3);
          opacity: 0.6;
        }

        .pi-cat {
          position: absolute;
          top: 1rem;
          left: 1rem;
          font-family: var(--font-condensed);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--proj-accent, var(--amber));
          border: 1px solid currentColor;
          padding: 0.2rem 0.5rem;
          backdrop-filter: blur(8px);
          background: rgba(0,0,0,0.3);
        }

        .pi-year {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          font-family: var(--font-display);
          font-size: 2.5rem;
          color: rgba(255,255,255,0.12);
          line-height: 1;
        }

        .pi-info {
          padding: 1.5rem;
        }

        .pi-meta {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--concrete);
          margin-bottom: 0.5rem;
        }

        .pi-value {
          color: var(--amber);
          font-weight: 700;
        }

        .pi-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          color: var(--white);
          margin-bottom: 0.5rem;
          transition: color 0.3s ease;
        }

        .proj-item:hover .pi-title {
          color: var(--amber);
        }

        .pi-desc {
          font-size: 0.82rem;
          color: var(--concrete);
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }

        .pi-size {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--concrete);
          border-top: 1px solid var(--dark-3);
          padding-top: 0.75rem;
        }

        .pi-hover-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: var(--proj-accent, var(--amber));
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: var(--font-condensed);
          font-size: 0;
          color: var(--black);
          font-weight: 700;
          letter-spacing: 0.1em;
          transition: height 0.3s ease, font-size 0.2s ease;
          overflow: hidden;
        }

        .proj-item:hover .pi-hover-overlay {
          height: 42px;
          font-size: 0.75rem;
        }

        .proj-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          z-index: 9000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          animation: fadeIn 0.3s ease;
        }

        .proj-modal {
          background:  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
          border: 1px solid var(--dark-3);
          max-width: 600px;
          width: 100%;
          position: relative;
          animation: fadeUp 0.4s ease;
          overflow: hidden;
        }

        .modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background:  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
          border: none;
          color: var(--white);
          width: 36px;
          height: 36px;
          cursor: pointer;
          z-index: 1;
          font-size: 0.85rem;
          transition: background 0.2s ease;
        }

        .modal-close:hover {
          background: var(--amber);
          color: var(--black);
        }

        .modal-visual {
          height: 220px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-top: 3px solid var(--proj-accent, var(--amber));
        }

        .modal-cat {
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
          padding: 0.25rem 0.6rem;
          background: rgba(0,0,0,0.3);
          backdrop-filter: blur(6px);
        }

        .modal-shape {
          width: 100px;
          height: 100px;
          border: 2px solid var(--proj-accent, var(--amber));
          opacity: 0.4;
          backdrop-filter: blur(4px);
        }

        .modal-body {
          padding: 2rem;
        }

        .modal-meta {
          display: flex;
          gap: 0.75rem;
          align-items: center;
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--concrete);
          margin-bottom: 0.75rem;
        }

        .modal-title {
          font-family: var(--font-display);
          font-size: 2.5rem;
          color: var(--white);
          margin-bottom: 1rem;
        }

        .modal-desc {
          font-size: 0.9rem;
          color: var(--concrete-light);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .modal-value {
          font-family: var(--font-display);
          font-size: 3rem;
          color: var(--amber);
          line-height: 1;
        }

        .modal-value-label {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--concrete);
          margin-top: 0.25rem;
        }

        .proj-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .proj-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .projects-full-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .projects-full-grid {
            grid-template-columns: 1fr;
          }

          .modal-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}