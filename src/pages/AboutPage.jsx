import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const team = [
  { name: 'Robert Blackwood', role: 'Founder & CEO', years: '26 years', initials: 'RB' },
  { name: 'Maria Santos', role: 'Chief Engineer', years: '18 years', initials: 'MS' },
  { name: 'David Kim', role: 'VP Operations', years: '14 years', initials: 'DK' },
  { name: 'Priya Nair', role: 'Sustainability Director', years: '10 years', initials: 'PN' },
  { name: 'James Okafor', role: 'Head of Safety', years: '22 years', initials: 'JO' },
  { name: 'Elena Voss', role: 'Chief Architect', years: '16 years', initials: 'EV' },
];

const timeline = [
  { year: '1998', event: 'BuildMaster founded in Brooklyn, NY with a 12-person team.' },
  { year: '2003', event: 'First $100M commercial project — the Midtown Finance Center, Manhattan.' },
  { year: '2008', event: 'Expanded to West Coast operations; 300+ employees nationwide.' },
  { year: '2013', event: 'Received first ISO 9001 certification and LEED Platinum designation.' },
  { year: '2018', event: 'International expansion; projects in Canada, Mexico, and Europe.' },
  { year: '2023', event: 'Apex Tower completed — our most ambitious project to date at $480M.' },
  { year: '2024', event: '$2.4B annual project value; 1,200 professionals across 40+ locations.' },
];

export default function AboutPage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      },
      { threshold: 0.1 }
    );
    sectionRef.current
      ?.querySelectorAll('.reveal, .reveal-left, .reveal-right')
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrapper" ref={sectionRef}>
      {/* Page Hero — "Our Story" with background image */}
      <section className="page-hero">
        {/* Background image layer */}
        <div className="ph-bg-image" />
        {/* Gradient overlays for text legibility */}
        <div className="ph-overlay-gradient" />
        <div className="ph-overlay-vignette" />

        <div className="ph-bg-num">ABOUT</div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-label">Our Story</div>
          <h1 className="page-hero-title">
            Built on <span className="text-gradient">Integrity,</span>
            <br />Driven by Excellence
          </h1>
          <p className="page-hero-desc">
            26 years of transforming visions into structures that stand the test of time.
            Here's how we got here — and where we're going.
          </p>
        </div>
        <div className="ph-line" />
      </section>

      {/* Mission */}
      <section className="mission-section">
        {/* Decorative background elements */}
        <div className="mission-bg-grid" />
        <div className="mission-bg-glow" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Top label */}
          <div className="mission-top reveal">
            <div className="section-label">Our Mission</div>
            <div className="mission-divider" />
          </div>

          {/* Giant quote block */}
          <div className="mission-quote-block reveal-left">
            <div className="mission-quote-mark">"</div>
            <blockquote className="mission-quote">
              We don't just construct buildings. We build the foundations
              upon which communities, economies, and legacies are established.
            </blockquote>
            <div className="mission-attr">
              <div className="mission-attr-line" />
              <span>Robert Blackwood, Founder & CEO</span>
            </div>
          </div>

          {/* Stats + body row */}
          <div className="mission-body reveal-right">
            {/* Stat grid */}
            <div className="mission-stats">
              {[
                { num: '26', label: 'Years of Excellence' },
                { num: '$2.4B', label: 'Annual Project Value' },
                { num: '1,200+', label: 'Professionals' },
                { num: '40+', label: 'Locations' },
              ].map(s => (
                <div key={s.label} className="mission-stat">
                  <div className="mission-stat-num">{s.num}</div>
                  <div className="mission-stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Text + chips */}
            <div className="mission-body-right">
              <p className="mission-body-text">
                BuildMaster exists to deliver construction excellence through
                precision engineering, relentless innovation, and an unwavering
                commitment to the communities we serve. Every project, regardless
                of size, receives the same level of craft and dedication.
              </p>
              <p className="mission-body-text">
                We measure our success not only in structures completed, but in
                partnerships formed, careers built, and communities elevated.
              </p>
              <div className="mission-values">
                {['Integrity', 'Precision', 'Innovation', 'Safety', 'Community'].map((v, i) => (
                  <span key={v} className="value-chip" style={{ animationDelay: `${i * 0.08}s` }}>{v}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline — "Our Journey" with background image */}
      <section className="timeline-section">
        {/* Background image layer */}
        <div className="tl-bg-image" />
        <div className="tl-overlay-gradient" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-label reveal">Our Journey</div>
          <h2 className="section-title reveal">26 Years of <span className="text-gradient">Milestones</span></h2>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={item.year} className={`tl-item ${i % 2 === 0 ? 'left' : 'right'} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="tl-content">
                  <div className="tl-year">{item.year}</div>
                  <p className="tl-event">{item.event}</p>
                </div>
                <div className="tl-dot" />
              </div>
            ))}
            <div className="tl-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <div className="section-label reveal">Our People</div>
          <h2 className="section-title reveal">Leadership <span className="text-gradient">Team</span></h2>
          <div className="team-grid">
            {team.map((member, i) => (
              <div key={member.name} className="team-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="team-avatar">{member.initials}</div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <div className="team-years">{member.years} at BuildMaster</div>
                </div>
                <div className="team-hover-bar" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="cta-bg-image" />
        <div className="cta-overlay" />
        <div className="cta-amber-sweep" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="about-cta-inner">
            <div className="cta-left">
              <div className="cta-eyebrow">Let's Get to Work</div>
              <h2 className="cta-heading">
                Ready to Build<br />
                <span className="text-gradient">Together?</span>
              </h2>
              <p className="cta-sub">
                Whether it's a landmark skyscraper or a community center,
                every great project starts with a single conversation.
              </p>
            </div>
            <div className="cta-right">
              <Link to="/contact" className="cta-btn">
                <span className="cta-btn-text">Start a Conversation</span>
                <span className="cta-btn-arrow">→</span>
                <div className="cta-btn-fill" />
              </Link>
              <div className="cta-note">No commitment. Just possibilities.</div>
            </div>
          </div>
        </div>

        <div className="cta-corner-tl" />
        <div className="cta-corner-br" />
      </section>

      <style>{`
        /* ─── PAGE HERO ─── */
        .page-hero {
          min-height: 55vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 8rem 0 4rem;
          position: relative;
          overflow: hidden;
          background: var(--black);
        }

        /* Hero background image — tall city / construction site */
        .ph-bg-image {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
          background-size: cover;
          background-position: center 30%;
          background-repeat: no-repeat;
          /* Subtle Ken-Burns drift */
          animation: heroZoom 18s ease-in-out infinite alternate;
          will-change: transform;
        }

        @keyframes heroZoom {
          from { transform: scale(1.0); }
          to   { transform: scale(1.06); }
        }

        /* Dark gradient — bottom is fully opaque so text pops */
        .ph-overlay-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.55) 0%,
            rgba(0,0,0,0.45) 40%,
            rgba(0,0,0,0.80) 75%,
            rgba(0,0,0,0.97) 100%
          );
          z-index: 1;
        }

        /* Subtle amber-tinted vignette on the sides */
        .ph-overlay-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 20% 80%,
            rgba(245,166,35,0.12) 0%,
            transparent 65%
          );
          z-index: 1;
        }

        .ph-bg-num {
          position: absolute;
          right: -1rem;
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-display);
          font-size: clamp(6rem, 15vw, 18rem);
          color: rgba(245,166,35,0.06);
          pointer-events: none;
          white-space: nowrap;
          z-index: 2;
        }

        .page-hero-title {
          font-size: clamp(3rem, 7vw, 6.5rem);
          line-height: 0.95;
          margin: 1rem 0;
        }

        .page-hero-desc {
          font-size: 1rem;
          color: var(--concrete-light);
          max-width: 500px;
          line-height: 1.8;
          margin-top: 1rem;
        }

        .ph-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--amber), transparent);
          z-index: 2;
        }

        /* ─── MISSION ─── */
        .mission-section {
          padding: 7rem 0;
          background: linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
          position: relative;
          overflow: hidden;
        }

        /* Subtle blueprint grid in background */
        .mission-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(245,166,35,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* Soft amber glow, bottom-right */
        .mission-bg-glow {
          position: absolute;
          bottom: -10%;
          right: -10%;
          width: 50%;
          height: 70%;
          background: radial-gradient(ellipse, rgba(245,166,35,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Section label row */
        .mission-top {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .mission-divider {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, var(--amber), transparent);
          max-width: 300px;
        }

        /* Giant quote */
        .mission-quote-block {
          position: relative;
          margin-bottom: 4rem;
          padding-left: 2rem;
          border-left: 3px solid var(--amber);
        }

        .mission-quote-mark {
          font-family: var(--font-display);
          font-size: 8rem;
          line-height: 0.6;
          color: var(--amber);
          opacity: 0.25;
          position: absolute;
          top: -1rem;
          left: -1rem;
          pointer-events: none;
          user-select: none;
        }

        .mission-quote {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 3.2vw, 2.6rem);
          line-height: 1.25;
          color: var(--white);
          max-width: 820px;
          margin: 0 0 1.25rem;
          font-style: normal;
        }

        .mission-attr {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mission-attr-line {
          width: 40px;
          height: 1px;
          background: var(--amber);
        }

        .mission-attr span {
          font-family: var(--font-condensed);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          color: var(--amber);
          text-transform: uppercase;
        }

        /* Stats + body row */
        .mission-body {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 4rem;
          align-items: start;
        }

        .mission-body-right {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .mission-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          border: 1px solid rgba(245,166,35,0.2);
          flex-shrink: 0;
          align-self: start;
        }

        .mission-stat {
          padding: 1.5rem 2rem;
          border-right: 1px solid rgba(245,166,35,0.2);
          border-bottom: 1px solid rgba(245,166,35,0.2);
          transition: background 0.3s;
        }

        .mission-stat:nth-child(even) { border-right: none; }
        .mission-stat:nth-child(3),
        .mission-stat:nth-child(4) { border-bottom: none; }

        .mission-stat:hover {
          background: rgba(245,166,35,0.05);
        }

        .mission-stat-num {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: var(--amber);
          line-height: 1;
          margin-bottom: 0.3rem;
        }

        .mission-stat-label {
          font-family: var(--font-condensed);
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--concrete);
        }

        .mission-body-text {
          color: var(--concrete-light);
          line-height: 1.85;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .mission-values {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .value-chip {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--amber);
          border: 1px solid rgba(245,166,35,0.5);
          padding: 0.35rem 0.9rem;
          clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
          transition: background 0.2s, color 0.2s;
        }

        .value-chip:hover {
          background: var(--amber);
          color: var(--black);
        }

        @media (max-width: 900px) {
          .mission-body {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .mission-stats { width: 100%; }
        }

        /* ─── TIMELINE ─── */
        .timeline-section {
          padding: 6rem 0;
          background: var(--black);
          position: relative;
          overflow: hidden;
        }

        /* Timeline background image — blueprint / steel structure overhead */
        .tl-bg-image {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          background-attachment: local;
          opacity: 0.38;
          filter: grayscale(40%) sepia(20%);
        }

        /* Dark overlay to keep timeline content fully readable */
        .tl-overlay-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.65) 0%,
            rgba(0,0,0,0.45) 50%,
            rgba(0,0,0,0.70) 100%
          );
          z-index: 1;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          margin-bottom: 3rem;
        }

        .timeline {
          position: relative;
          padding: 2rem 0;
        }

        .tl-line {
          position: absolute;
          left: 50%;
          top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(var(--amber), transparent);
          transform: translateX(-50%);
        }

        .tl-item {
          display: flex;
          width: 45%;
          margin-bottom: 3rem;
          position: relative;
          opacity: 0;
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .tl-item.left {
          margin-left: 0;
          transform: translateX(-30px);
          justify-content: flex-end;
        }

        .tl-item.right {
          margin-left: 55%;
          transform: translateX(30px);
        }

        .tl-item.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .tl-content {
          background: rgba(20,20,20,0.85);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          border: 1px solid var(--dark-3);
          padding: 1.5rem;
          max-width: 380px;
          border-left: 3px solid var(--amber);
        }

        .tl-item.right .tl-content {
          border-left: 3px solid var(--amber);
        }

        .tl-year {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--amber);
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .tl-event {
          font-size: 0.9rem;
          color: var(--concrete-light);
          line-height: 1.7;
        }

        .tl-dot {
          position: absolute;
          top: 1.5rem;
          width: 10px;
          height: 10px;
          background: var(--amber);
          border-radius: 50%;
        }

        .tl-item.left .tl-dot {
          right: -7.5%;
        }

        .tl-item.right .tl-dot {
          left: -7.5%;
        }

        /* ─── TEAM ─── */
        .team-section {
          padding: 6rem 0;
          background:  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .team-card {
          background: var(--dark);
          border: 1px solid var(--dark-3);
          padding: 2rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.3s ease;
          opacity: 0;
          transform: translateY(20px);
        }

        .team-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .team-card:hover {
          background: var(--dark-2);
          transform: translateY(-4px);
        }

        .team-avatar {
          width: 56px;
          height: 56px;
          background: var(--amber);
          color: var(--black);
          font-family: var(--font-condensed);
          font-size: 0.85rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }

        .team-name {
          font-family: var(--font-condensed);
          font-size: 1rem;
          font-weight: 700;
          color: var(--white);
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }

        .team-role {
          font-size: 0.8rem;
          color: var(--amber);
          font-family: var(--font-condensed);
          letter-spacing: 0.05em;
          font-weight: 600;
          margin-bottom: 0.2rem;
        }

        .team-years {
          font-size: 0.75rem;
          color: var(--concrete);
        }

        .team-hover-bar {
          position: absolute;
          bottom: 0; left: 0;
          height: 2px;
          width: 0;
          background: var(--amber);
          transition: width 0.4s ease;
        }

        .team-card:hover .team-hover-bar {
          width: 100%;
        }

        /* ─── CTA ─── */
        .about-cta {
          padding: 8rem 0;
          position: relative;
          overflow: hidden;
          background: var(--black);
        }

        .cta-bg-image {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1800&q=80&auto=format&fit=crop');
          background-size: cover;
          background-position: center 40%;
          opacity: 0.2;
          filter: grayscale(50%);
        }

        .cta-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            105deg,
            rgba(0,0,0,0.97) 0%,
            rgba(0,0,0,0.80) 50%,
            rgba(0,0,0,0.60) 100%
          );
        }

        /* Diagonal amber sweep */
        .cta-amber-sweep {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 55%,
            rgba(245,166,35,0.08) 70%,
            rgba(245,166,35,0.15) 85%,
            rgba(245,166,35,0.06) 100%
          );
          pointer-events: none;
        }

        /* Corner bracket ornaments */
        .cta-corner-tl,
        .cta-corner-br {
          position: absolute;
          width: 60px;
          height: 60px;
          z-index: 2;
        }

        .cta-corner-tl {
          top: 2rem; left: 2rem;
          border-top: 2px solid rgba(245,166,35,0.4);
          border-left: 2px solid rgba(245,166,35,0.4);
        }

        .cta-corner-br {
          bottom: 2rem; right: 2rem;
          border-bottom: 2px solid rgba(245,166,35,0.4);
          border-right: 2px solid rgba(245,166,35,0.4);
        }

        .about-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
          flex-wrap: wrap;
        }

        .cta-left { max-width: 560px; }

        .cta-eyebrow {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cta-eyebrow::before {
          content: '';
          display: block;
          width: 30px;
          height: 1px;
          background: var(--amber);
        }

        .cta-heading {
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          line-height: 1;
          color: var(--white);
          margin: 0 0 1.5rem;
        }

        .cta-sub {
          font-size: 0.95rem;
          color: var(--concrete-light);
          line-height: 1.8;
          max-width: 420px;
        }

        .cta-right {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
          flex-shrink: 0;
        }

        /* Big animated CTA button */
        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 2.5rem;
          border: 1px solid var(--amber);
          color: var(--black);
          text-decoration: none;
          position: relative;
          overflow: hidden;
          font-family: var(--font-condensed);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition: color 0.3s;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }

        .cta-btn-fill {
          position: absolute;
          inset: 0;
          background: var(--amber);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 0;
        }

        .cta-btn:hover .cta-btn-fill {
          transform: translateX(0);
        }

        .cta-btn-text,
        .cta-btn-arrow {
          position: relative;
          z-index: 1;
          color: var(--amber);
          transition: color 0.3s;
        }

        .cta-btn:hover .cta-btn-text,
        .cta-btn:hover .cta-btn-arrow {
          color: var(--black);
        }

        .cta-btn-arrow {
          font-size: 1.1rem;
          transition: color 0.3s, transform 0.3s;
        }

        .cta-btn:hover .cta-btn-arrow {
          transform: translateX(4px);
        }

        .cta-note {
          font-family: var(--font-condensed);
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          color: var(--concrete);
          text-transform: uppercase;
          padding-left: 0.25rem;
        }

        @media (max-width: 768px) {
          .about-cta-inner { flex-direction: column; align-items: flex-start; }
          .cta-right { width: 100%; }
          .cta-btn { width: 100%; justify-content: space-between; }
        }

        /* ─── REVEAL ANIMATIONS ─── */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal-left {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal-left.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .reveal-right {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal-right.visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 1024px) {
          .team-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 900px) {
          .mission-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .tl-item, .tl-item.left, .tl-item.right {
            width: 80%;
            margin-left: 15%;
          }
          .tl-line { left: 8%; }
          .tl-item.left .tl-dot,
          .tl-item.right .tl-dot {
            left: -8%;
            right: auto;
          }
        }

        @media (max-width: 600px) {
          .team-grid { grid-template-columns: 1fr; }
          .tl-item, .tl-item.left, .tl-item.right {
            width: 90%;
            margin-left: 10%;
          }
        }
      `}</style>
    </div>
  );
}