import { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCounter({ num, suffix, label, delay }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const count = useCountUp(num, 2000, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="stat-block" style={{ animationDelay: delay }}>
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-bar"><div className="stat-bar-fill" /></div>
      <div className="stat-desc">{label}</div>
    </div>
  );
}

export default function Stats() {
  const stats = [
    { num: 850, suffix: '+', label: 'Projects Completed', delay: '0s' },
    { num: 26, suffix: '', label: 'Years of Excellence', delay: '0.15s' },
    { num: 98, suffix: '%', label: 'Client Satisfaction Rate', delay: '0.3s' },
    { num: 1200, suffix: '+', label: 'Skilled Professionals', delay: '0.45s' },
    { num: 18, suffix: '', label: 'Industry Awards', delay: '0.6s' },
    { num: 40, suffix: '+', label: 'States & Countries', delay: '0.75s' },
  ];

  return (
    <section className="stats-section">
      <div className="stats-amber-bar" />
      <div className="container">
        <div className="stats-header">
          <div className="section-label">By the Numbers</div>
          <h2 className="stats-title">Decades of <span className="text-gradient">Proven</span> Performance</h2>
        </div>
        <div className="stats-grid">
          {stats.map(s => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>

      <style>{`
        .stats-section {
          padding: 6rem 0;
          background: var(--dark);
          position: relative;
          overflow: hidden;
        }

        .stats-amber-bar {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--amber), transparent);
        }

        .stats-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .stats-header .section-label {
          justify-content: center;
        }

        .stats-header .section-label::before { display: none; }
        .stats-header .section-label::after {
          content: '';
          display: block;
          width: 40px;
          height: 1px;
          background: var(--amber);
        }

        .stats-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          color: var(--white);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
        }

        .stat-block {
          padding: 3rem 2.5rem;
          border: 1px solid var(--dark-3);
          position: relative;
          animation: fadeUp 0.8s ease both;
          transition: background 0.3s ease;
        }

        .stat-block:hover {
          background: var(--dark-2);
        }

        .stat-block::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 0;
          background: var(--amber);
          transition: height 0.4s ease;
        }

        .stat-block:hover::before {
          height: 100%;
        }

        .stat-number {
          font-family: var(--font-display);
          font-size: clamp(3rem, 5vw, 5rem);
          color: var(--amber);
          line-height: 1;
          margin-bottom: 1rem;
        }

        .stat-bar {
          width: 40px;
          height: 2px;
          background: var(--dark-3);
          margin-bottom: 0.75rem;
        }

        .stat-bar-fill {
          height: 100%;
          width: 0;
          background: var(--amber);
          transition: width 1s ease 0.5s;
        }

        .stat-block:hover .stat-bar-fill {
          width: 100%;
        }

        .stat-desc {
          font-family: var(--font-condensed);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--concrete-light);
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}