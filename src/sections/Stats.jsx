import { useState, useEffect, useRef } from "react";

function useCountUp(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime;

    const step = (t) => {
      if (!startTime) startTime = t;

      const progress = Math.min((t - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * target));

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

/* SMALL ICONS */
const ICONS = {
  "Projects Completed": "🏗️",
  "Years Experience": "⏳",
  "Client Satisfaction": "⭐",
  "Professionals": "👷",
};

function Stat({ number, label, suffix, delay }) {
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  const count = useCountUp(number, 1500, start);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStart(true);
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="stat-card" ref={ref} style={{ animationDelay: delay }}>
      
      <div className="stat-top">
        <span className="stat-icon">{ICONS[label]}</span>
        <div className="stat-number">
          {count}
          {suffix}
        </div>
      </div>

      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function SmallStats() {
  const stats = [
    { number: 850, suffix: "+", label: "Projects Completed", delay: "0s" },
    { number: 26, suffix: "", label: "Years Experience", delay: "0.1s" },
    { number: 98, suffix: "%", label: "Client Satisfaction", delay: "0.2s" },
    { number: 1200, suffix: "+", label: "Professionals", delay: "0.3s" },
  ];

  return (
    <section className="small-stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <Stat key={i} {...s} />
          ))}
        </div>
      </div>

      <style>{`
        .small-stats {
          padding: 3rem 0;
          background: linear-gradient(
            135deg,
            #082d34,
            #0b3d4a,
            #07242a
          );
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .stat-card {
          text-align: center;
          padding: 1.5rem 1rem;
          border-radius: 14px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(6px);
          transition: transform 0.3s ease;
          animation: fadeUp 0.6s ease both;
        }

        .stat-card:hover {
          transform: translateY(-6px);
        }

        /* NEW TOP ROW */
        .stat-top {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          margin-bottom: 0.4rem;
        }

        /* SMALL ICON */
        .stat-icon {
          font-size: 0.9rem;
          opacity: 0.9;
        }

        .stat-number {
          font-family: var(--font-display);
          font-size: 2rem;
          color: #7fe0c3;
        }

        .stat-label {
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.8);
        }

        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}