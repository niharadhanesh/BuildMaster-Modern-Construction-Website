import { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "BuildMaster transformed our vision into a landmark. The Apex Tower project came in 2 weeks ahead of schedule and under budget. Unprecedented.",
    name: "Michael Chen",
    role: "CEO, Vantage Capital Group",
    company: "VCG",
  },
  {
    quote: "The Harbor Bridge project was a feat of engineering. BuildMaster's team navigated regulatory and environmental challenges with expertise I've never seen matched.",
    name: "Sarah Whitfield",
    role: "Director, Washington State DOT",
    company: "DOT",
  },
  {
    quote: "We've used five different contractors over the years. BuildMaster is in a different league entirely — transparent, professional, and genuinely talented.",
    name: "Antonio Reyes",
    role: "VP Development, Meridian Properties",
    company: "MP",
  },
  {
    quote: "Our TechZone campus now stands as proof that industrial facilities can be beautiful. BuildMaster brought both precision and artistry to every detail.",
    name: "Lisa Park",
    role: "COO, NovaTech Manufacturing",
    company: "NT",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(a => (a + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section className="testi-section">
      <div className="testi-bg-accent" />
      <div className="container">
        <div className="testi-layout">
          <div className="testi-left">
            <div className="section-label">Testimonials</div>
            <h2 className="testi-title">
              What Our<br />
              <span className="text-gradient">Clients Say</span>
            </h2>
            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <div className="testi-nav">
              <button className="t-nav-btn" onClick={() => setActive(a => (a - 1 + testimonials.length) % testimonials.length)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <button className="t-nav-btn" onClick={() => setActive(a => (a + 1) % testimonials.length)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="testi-right">
            <div className="testi-card" key={active}>
              <div className="testi-quote-mark">"</div>
              <blockquote className="testi-quote">{t.quote}</blockquote>
              <div className="testi-author">
                <div className="author-avatar">{t.company}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
              <div className="testi-stars">
                {Array.from({length: 5}).map((_, i) => <span key={i}>★</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .testi-section {
          padding: 7rem 0;
          background: var(--dark-2);
          position: relative;
          overflow: hidden;
        }

        .testi-bg-accent {
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .testi-layout {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 5rem;
          align-items: center;
        }

        .testi-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          line-height: 0.95;
          margin-top: 0.75rem;
          margin-bottom: 2.5rem;
        }

        .testi-dots {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .testi-dot {
          width: 24px;
          height: 3px;
          background: var(--dark-3);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .testi-dot.active {
          background: var(--amber);
          width: 40px;
        }

        .testi-nav {
          display: flex;
          gap: 0.75rem;
        }

        .t-nav-btn {
          width: 44px;
          height: 44px;
          border: 1px solid var(--dark-3);
          background: transparent;
          color: var(--white);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .t-nav-btn:hover {
          border-color: var(--amber);
          color: var(--amber);
        }

        .testi-card {
          background: var(--dark);
          border: 1px solid var(--dark-3);
          border-left: 3px solid var(--amber);
          padding: 3rem;
          position: relative;
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .testi-quote-mark {
          font-family: var(--font-display);
          font-size: 8rem;
          color: rgba(245,166,35,0.1);
          line-height: 0.5;
          margin-bottom: 1rem;
          position: absolute;
          top: 2rem;
          right: 2rem;
        }

        .testi-quote {
          font-size: 1.1rem;
          color: var(--off-white);
          line-height: 1.8;
          font-style: italic;
          font-weight: 300;
          margin-bottom: 2rem;
          position: relative;
        }

        .testi-author {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .author-avatar {
          width: 48px;
          height: 48px;
          background: var(--amber);
          color: var(--black);
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }

        .author-name {
          font-family: var(--font-condensed);
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--white);
          letter-spacing: 0.05em;
        }

        .author-role {
          font-size: 0.8rem;
          color: var(--concrete);
        }

        .testi-stars {
          color: var(--amber);
          font-size: 0.9rem;
          letter-spacing: 0.1em;
        }

        @media (max-width: 900px) {
          .testi-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}