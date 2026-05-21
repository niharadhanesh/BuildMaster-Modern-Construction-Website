import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const BG_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=90&auto=format&fit=crop',
    credit: 'Modern Luxury Villa',
  },
  {
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=90&auto=format&fit=crop',
    credit: 'Elegant Winter Theme House',
  },
  {
    url: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1920&q=90&auto=format&fit=crop',
    credit: 'Premium Glass Building',
  },
  {
    url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&q=90&auto=format&fit=crop',
    credit: 'Luxury Coastal Villa',
  },
];

export default function Hero() {
  const canvasRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const [prev, setPrev] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  /* ── Auto-slide — stack-based crossfade, no scale ── */
  useEffect(() => {
    const id = setInterval(() => {
      if (transitioning) return;
      setTransitioning(true);
      setPrev(slide);
      const next = (slide + 1) % BG_IMAGES.length;
      setSlide(next);
      setTimeout(() => {
        setPrev(null);
        setTransitioning(false);
      }, 900);
    }, 5000);
    return () => clearInterval(id);
  }, [slide, transitioning]);

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 55 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r:  Math.random() * 1.6 + 0.4,
      o:  Math.random() * 0.3 + 0.07,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(213,233,233,${p.o})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(213,233,233,${0.06 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const goTo = (i) => {
    if (i === slide || transitioning) return;
    setTransitioning(true);
    setPrev(slide);
    setSlide(i);
    setTimeout(() => {
      setPrev(null);
      setTransitioning(false);
    }, 900);
  };

  return (
    <section className="hero">

      {/* ── Slideshow Background — stacked opacity crossfade, zero scale ── */}
      <div className="hero-bg-wrap">
        {BG_IMAGES.map((img, i) => (
          <div
            key={img.url}
            className="hero-bg-slide"
            style={{
              opacity: i === slide ? 1 : i === prev ? 0 : 0,
              transition: i === slide
                ? 'opacity 0.9s ease'
                : i === prev
                  ? 'opacity 0.9s ease'
                  : 'none',
              zIndex: i === slide ? 2 : i === prev ? 1 : 0,
            }}
          >
            <img src={img.url} alt={img.credit} />
          </div>
        ))}

        {/* overlays — always on top of all slides */}
        <div className="ov-left"   />
        <div className="ov-right"  />
        <div className="ov-bottom" />
        <div className="ov-tint"   />
      </div>

      {/* ── Particles ── */}
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* ── Watermark ── */}
      <div className="hero-bg-text">BUILD</div>

      {/* ── Main content ── */}
      <div className="hero-content container">

        {/* LEFT */}
        <div className="hero-left">
          <div className="hero-label">
            <span className="label-line" />
            <span>Est. 1998 — New York</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line"        style={{ animationDelay: '0.2s' }}>WE</span>
            <span className="title-line accent" style={{ animationDelay: '0.4s' }}>BUILD</span>
            <span className="title-line"        style={{ animationDelay: '0.6s' }}>FUTURES</span>
          </h1>

          <p className="hero-desc" style={{ animationDelay: '0.8s' }}>
            From groundbreaking to grand opening — BuildMaster delivers
            precision-engineered commercial, residential, and infrastructure
            projects that outlast generations.
          </p>

          <div className="hero-actions" style={{ animationDelay: '1s' }}>
            <Link to="/projects" className="btn-primary">
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/contact" className="btn-outline">
              <span>Free Estimate</span>
            </Link>
          </div>

          <div className="hero-stats">
            {[
              { num: '850+',  label: 'Projects Completed' },
              { num: '26',    label: 'Years of Excellence' },
              { num: '$2.4B', label: 'Value Delivered' },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* slide dots */}
          <div className="slide-dots">
            {BG_IMAGES.map((_, i) => (
              <button
                key={i}
                className={`sdot ${i === slide ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
            <span className="slide-credit">{BG_IMAGES[slide].credit}</span>
          </div>
        </div>

        {/* RIGHT — floating image stack */}
        <div className="hero-right">
          <div className="hero-cards">

            {/* main large card */}
            <div className="hcard hcard-main">
              <img src={BG_IMAGES[(slide + 1) % BG_IMAGES.length].url} alt="Featured project" />
              <div className="hcard-overlay" />
              <div className="hcard-tag">
                <span className="live-dot" />
                Under Construction — Apex Tower, NY
              </div>
              <div className="hcard-value">$480M</div>
            </div>

            {/* top-right small card */}
            <div className="hcard hcard-sm hcard-top">
              <img src={BG_IMAGES[(slide + 2) % BG_IMAGES.length].url} alt="Project" />
              <div className="hcard-overlay" />
              <div className="hcard-mini-badge">
                <strong>24</strong>
                <span>Active Sites</span>
              </div>
            </div>

            {/* middle card */}
            <div className="hcard hcard-mid">
              <img src={BG_IMAGES[(slide + 1) % BG_IMAGES.length].url} alt="Featured project" />
              <div className="hcard-overlay" />
              <div className="hcard-mini-badge">
                <strong>18</strong>
                <span>Luxury Towers</span>
              </div>
            </div>

            {/* bottom-right small card */}
            <div className="hcard hcard-sm hcard-bot">
              <img src={BG_IMAGES[(slide + 3) % BG_IMAGES.length].url} alt="Project" />
              <div className="hcard-overlay" />
              <div className="hcard-mini-badge">
                <strong>ISO</strong>
                <span>9001 Certified</span>
              </div>
            </div>

            {/* floating badge */}
            <div className="float-badge">
              <div className="fb-icon">✦</div>
              <div>
                <div className="fb-num">850+</div>
                <div className="fb-lbl">Projects Built</div>
              </div>
            </div>

            {/* decorative ring */}
            <div className="deco-ring" />
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="hero-scroll-cue">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>

      <style>{`
        /* ─────────────────────────────────────────────── */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 5rem;
        }

        /* ── Slideshow bg — pure opacity stack, NO scale ever ── */
        .hero-bg-wrap {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-bg-slide {
          position: absolute;
          inset: 0;
          will-change: opacity;
          /* CRITICAL: no transform, no scale — ever */
          transform: none !important;
        }

        .hero-bg-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 40%;
          display: block;
          /* CRITICAL: no transition on img itself */
          transition: none !important;
          transform: none !important;
        }

        /* overlays sit above all slide layers */
        .hero-bg-wrap .ov-tint,
        .hero-bg-wrap .ov-left,
        .hero-bg-wrap .ov-right,
        .hero-bg-wrap .ov-bottom {
          position: absolute;
          inset: 0;
          z-index: 10;
          pointer-events: none;
        }

                /* overlays sit above all slide layers */
        .hero-bg-wrap .ov-tint,
        .hero-bg-wrap .ov-left,
        .hero-bg-wrap .ov-right,
        .hero-bg-wrap .ov-bottom {
          position: absolute;
          inset: 0;
          z-index: 10;
          pointer-events: none;

          /* removed overlay effect completely */
          display: none;
        }

        /* fully transparent overlays */
        .ov-tint,
        .ov-left,
        .ov-right,
        .ov-bottom {
          background: transparent !important;
        }

        /* ── Canvas ── */
        .hero-canvas {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        /* ── Watermark ── */
        .hero-bg-text {
          position: absolute;
          right: -2rem; top: 50%;
          transform: translateY(-50%) rotate(90deg);
          font-family: var(--font-display);
          font-size: clamp(8rem, 20vw, 22rem);
          color: rgba(213,233,233,0.04);
          pointer-events: none;
          user-select: none;
          letter-spacing: -0.05em;
          white-space: nowrap;
          z-index: 2;
        }

        /* ── Content ── */
        /* ── LEFT TEXT AREA IMPROVED VISIBILITY ── */
.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 3;
  padding-top: 2rem;
  padding-bottom: 5rem;

  /* IMPORTANT: adds subtle readability support ONLY for text side */
  background: linear-gradient(
    90deg,
    rgba(6, 30, 24, 0.55) 0%,
    rgba(6, 30, 24, 0.25) 45%,
    transparent 100%
  );
  border-radius: 20px;
}

/* ── LABEL (GET IN TOUCH / etc.) ── */
.hero-label {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-family: var(--font-condensed);
  font-size: 0.78rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;

  /* DARK GREEN + WHITE MIX */
  color: #d9fbe6; /* soft mint white */
  opacity: 0.95;

  margin-bottom: 2rem;
}

/* line accent */
.label-line {
  display: block;
  width: 40px;
  height: 1px;
  background: #2ecc71; /* green accent */
}

/* ── TITLE ── */
.hero-title {
  display: flex;
  flex-direction: column;
  font-size: clamp(3.5rem, 7vw, 8.5rem);
  line-height: 0.9;
  margin-bottom: 2rem;
}

/* each line */
.title-line {
  display: block;
  animation: slideInLeft 0.8s ease both;
  opacity: 0;

  /* FIX: high contrast */
  color: #f4fff9; /* near white green tint */
  text-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
}

/* accent line */
.title-line.accent {
  color: #2ecc71;
  -webkit-text-stroke: 0.5px rgba(46, 204, 113, 0.6);
}

/* ── DESCRIPTION ── */
.hero-desc {
  font-size: 1rem;
  color: #cfeedd; /* readable mint white */
  line-height: 1.85;
  max-width: 480px;
  margin-bottom: 2.5rem;

  text-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}
        .title-line.accent {
          color: var(--amber);
          -webkit-text-stroke: 1px var(--amber);
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .hero-desc {
          font-size: 1rem; color: var(--concrete-light);
          line-height: 1.85; max-width: 480px;
          margin-bottom: 2.5rem;
          animation: fadeUp 0.8s ease 0.8s both;
        }

        .hero-actions {
          display: flex; gap: 1rem; flex-wrap: wrap;
          margin-bottom: 3rem;
          animation: fadeUp 0.8s ease 1s both;
        }

        .hero-stats {
          display: flex; gap: 2.5rem;
          margin-bottom: 2rem;
          animation: fadeUp 0.8s ease 1.2s both;
        }
        .stat-item { position: relative; }
        .stat-item:not(:first-child)::before {
          content: ''; position: absolute;
          left: -1.25rem; top: 10%; bottom: 10%;
          width: 1px; background: rgba(213,233,233,0.2);
        }
        .stat-num {
          font-family: var(--font-display);
          font-size: 2rem; color: var(--amber); line-height: 1;
        }
        .stat-label {
          font-family: var(--font-condensed);
          font-size: 0.7rem; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--concrete-light);
          margin-top: 0.25rem;
        }

        /* ── Slide dots ── */
        .slide-dots {
          display: flex; align-items: center; gap: 0.6rem;
          animation: fadeUp 0.8s ease 1.5s both;
        }
        .sdot {
          width: 28px; height: 3px;
          background: rgba(213,233,233,0.25);
          border: none; cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .sdot.active { background: var(--amber); width: 48px; }
        .slide-credit {
          font-family: var(--font-condensed);
          font-size: 0.65rem; letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--concrete); margin-left: 0.5rem;
        }

        /* ── Right cards ── */
        .hero-right {
          display: flex; justify-content: center;
          animation: fadeIn 1.2s ease 0.5s both;
        }

        .hero-cards {
          position: relative;
          width: 100%; max-width: 460px; height: 520px;
        }

        /* shared card styles */
        .hcard {
          position: absolute; overflow: hidden;
          border: 1px solid rgba(213,233,233,0.18);
          box-shadow: 0 24px 64px rgba(0,0,0,0.55);
          background: var(--dark-2);
          /* transition only for intentional hover — NOT triggered by image swap */
          transition: transform 0.45s ease, box-shadow 0.45s ease;
        }
        .hcard::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--amber), var(--amber-light));
          z-index: 3;
        }
        .hcard:hover {
          transform: translateY(-7px) scale(1.015);
          box-shadow: 0 36px 90px rgba(0,0,0,0.65);
        }

        /* img inside card: NO transition so image swaps don't trigger scale */
        .hcard img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.7s ease;
          transform: scale(1);
        }
        .hcard:hover img { transform: scale(1.08); }

        .hcard-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(160deg, transparent 40%, rgba(11,29,34,0.75));
          z-index: 1;
        }

        /* main card */
        .hcard-main {
          left: 0; top: 30px;
          width: 72%; height: 380px;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
        }
        .hcard-tag {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 2.5rem 1rem 0.9rem;
          background: linear-gradient(transparent, rgba(11,29,34,0.95));
          font-family: var(--font-condensed);
          font-size: 0.7rem; letter-spacing: 0.1em;
          color: var(--off-white);
          display: flex; align-items: center; gap: 0.5rem;
          z-index: 2;
        }
        .live-dot {
          display: inline-block; width: 7px; height: 7px;
          border-radius: 50%; background: #4ade80; flex-shrink: 0;
          animation: blink 2s ease infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }

        .hcard-value {
          position: absolute; top: 1rem; right: 1rem;
          font-family: var(--font-display);
          font-size: 1.6rem;
          color: var(--amber);
          background: rgba(11,29,34,0.7);
          backdrop-filter: blur(6px);
          padding: 0.2rem 0.7rem;
          border: 1px solid rgba(213,233,233,0.25);
          z-index: 2;
        }

        /* small cards */
        .hcard-sm {
          width: 44%; height: 210px; right: 0;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
        .hcard-top { top: 0; }
        .hcard-bot { bottom: 0; }

        .hcard-mid {
          position: absolute;
          right: -85px;
          top: 150px;
          width: 88%;
          height: 185px;
          z-index: -1;
          opacity: 0.9;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }

        .hcard-mini-badge {
          position: absolute; bottom: 0.75rem; left: 0.75rem;
          background: rgba(11,29,34,0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(213,233,233,0.25);
          padding: 0.4rem 0.75rem;
          display: flex; flex-direction: column;
          z-index: 2;
        }
        .hcard-mini-badge strong {
          font-family: var(--font-display);
          font-size: 1.4rem; color: var(--amber); line-height: 1;
        }
        .hcard-mini-badge span {
          font-family: var(--font-condensed);
          font-size: 0.6rem; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--concrete-light);
        }

        /* floating badge */
        .float-badge {
          position: absolute; bottom: 12px; left: -1.5rem;
          background: linear-gradient(135deg, var(--amber), var(--amber-light));
          padding: 0.9rem 1.1rem;
          display: flex; align-items: center; gap: 0.75rem;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          box-shadow: 0 12px 40px rgba(213,233,233,0.2);
          animation: fadeUp 1s ease 1.5s both;
          z-index: 4;
        }
        .fb-icon { font-size: 1.2rem; color: rgba(0,0,0,0.35); }
        .fb-num  { font-family: var(--font-display); font-size: 1.6rem; color: var(--black); line-height: 1; }
        .fb-lbl  { font-family: var(--font-condensed); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(11,29,34,0.65); }

        /* decorative ring */
        .deco-ring {
          position: absolute; top: -20px; right: -20px;
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 1px solid rgba(213,233,233,0.12);
          z-index: 0;
          animation: rotateSlow 20s linear infinite;
        }
        .deco-ring::before {
          content: ''; position: absolute;
          inset: 12px; border-radius: 50%;
          border: 1px dashed rgba(213,233,233,0.08);
        }

        /* ── Scroll cue ── */
        .hero-scroll-cue {
          position: absolute; bottom: 2rem; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column;
          align-items: center; gap: 0.5rem;
          font-family: var(--font-condensed);
          font-size: 0.65rem; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--concrete-light);
          animation: fadeIn 1s ease 2s both;
          z-index: 4;
        }
        .scroll-line {
          width: 1px; height: 40px;
          background: linear-gradient(var(--amber), transparent);
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .hero-cards { height: 450px; }
          .hcard-main { height: 320px; }
          .hcard-sm   { height: 175px; }
          .hcard-mid  { right: -60px; width: 82%; height: 160px; }
        }
        @media (max-width: 900px) {
          .hero-content { grid-template-columns: 1fr; gap: 3rem; }
          .hero-right   { order: -1; }
          .hero-cards   { height: 340px; max-width: 360px; }
          .hcard-main   { height: 240px; }
          .hcard-sm     { height: 135px; }
          .hero-bg-text { display: none; }
          .ov-left      { background: rgba(11,29,34,0.90); }
          .hcard-mid    { right: -35px; top: 105px; width: 78%; height: 120px; }
        }
        @media (max-width: 540px) {
          .hero-stats   { gap: 1.5rem; }
          .hero-actions { flex-direction: column; }
          .hero-cards   { height: 270px; max-width: 290px; }
          .hcard-main   { height: 180px; }
          .hcard-sm     { height: 105px; }
          .float-badge  { left: 0; }
          .hcard-mid    { right: -20px; top: 82px; width: 74%; height: 90px; }
        }
      `}</style>
    </section>
  );
}