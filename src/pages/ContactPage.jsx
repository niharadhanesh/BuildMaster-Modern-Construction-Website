import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', budget: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="ph-bg-num">CONTACT</div>
        <div className="container">
          <div className="section-label">Get in Touch</div>
          <h1 className="page-hero-title">
            Let's Build<br />
            <span className="text-gradient">Together</span>
          </h1>
          <p className="page-hero-desc">
            Tell us about your project and we'll get back to you within 24 hours with a preliminary assessment.
          </p>
        </div>
        <div className="ph-line" />
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">
            {/* Left info */}
            <div className="contact-info">
              <div className="ci-block">
                <div className="ci-icon">📍</div>
                <div>
                  <div className="ci-title">Headquarters</div>
                  <p>48 Industrial Boulevard, Suite 900<br />New York, NY 10013</p>
                </div>
              </div>
              <div className="ci-block">
                <div className="ci-icon">📞</div>
                <div>
                  <div className="ci-title">Phone</div>
                  <p>+1 (800) 555-BUILD<br />Mon–Fri 8am–6pm EST</p>
                </div>
              </div>
              <div className="ci-block">
                <div className="ci-icon">✉️</div>
                <div>
                  <div className="ci-title">Email</div>
                  <p>hello@buildmaster.com<br />projects@buildmaster.com</p>
                </div>
              </div>
              <div className="ci-block">
                <div className="ci-icon">⏱️</div>
                <div>
                  <div className="ci-title">Response Time</div>
                  <p>We respond to all inquiries<br />within 24 business hours.</p>
                </div>
              </div>

              <div className="offices">
                <div className="offices-title">Regional Offices</div>
                <div className="offices-grid">
                  {['Los Angeles', 'Chicago', 'Houston', 'Seattle', 'Miami', 'Austin'].map(city => (
                    <div key={city} className="office-chip">{city}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap">
              {submitted ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Message Received!</h3>
                  <p>Thank you for reaching out. Our project team will review your inquiry and get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-header">
                    <h2>Request a Free Estimate</h2>
                    <p>Fill out the form below to get started.</p>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Blackwood"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="form-group">
                      <label>Service Required *</label>
                      <select name="service" value={form.service} onChange={handleChange} required>
                        <option value="">Select a service</option>
                        <option>Commercial Construction</option>
                        <option>Residential Development</option>
                        <option>Infrastructure & Civil</option>
                        <option>Industrial Facilities</option>
                        <option>Renovation & Retrofit</option>
                        <option>Project Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Project Budget Range</label>
                    <div className="budget-options">
                      {['Under $1M', '$1M – $10M', '$10M – $50M', '$50M – $200M', '$200M+'].map(b => (
                        <button
                          key={b}
                          type="button"
                          className={`budget-btn ${form.budget === b ? 'active' : ''}`}
                          onClick={() => setForm(f => ({ ...f, budget: b }))}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Project Description *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your project — location, scope, timeline, any special requirements..."
                      rows={5}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary form-submit">
                    <span>Submit Request</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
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

  background-image:
    linear-gradient(
      135deg,
      rgba(8, 45, 52, 0.22),
      rgba(69, 112, 128, 0.12)
    ),
    url("https://plus.unsplash.com/premium_photo-1682125235036-d1ab54136ff4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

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

        .contact-section {
          padding: 5rem 0 7rem;
          background:  linear-gradient(
    135deg,
    rgba(8, 45, 52, 0.96),
    rgba(7, 36, 42, 0.96)
  );
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.8fr;
          gap: 4rem;
          align-items: start;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .ci-block {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .ci-icon {
          font-size: 1.25rem;
          flex-shrink: 0;
          margin-top: 0.2rem;
        }

        .ci-title {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 0.4rem;
        }

        .ci-block p {
          font-size: 0.9rem;
          color: var(--concrete-light);
          line-height: 1.7;
        }

        .offices {
          border-top: 1px solid var(--dark-3);
          padding-top: 1.5rem;
        }

        .offices-title {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 1rem;
        }

        .offices-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .office-chip {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--concrete-light);
          border: 1px solid var(--dark-3);
          padding: 0.3rem 0.75rem;
          transition: all 0.2s ease;
          cursor: default;
        }

        .office-chip:hover {
          border-color: var(--amber);
          color: var(--amber);
        }

        /* Form */
        .contact-form-wrap {
          background: var(--dark);
          border: 1px solid var(--dark-3);
          border-top: 3px solid var(--amber);
          padding: 3rem;
        }

        .form-header h2 {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--white);
          margin-bottom: 0.5rem;
        }

        .form-header p {
          font-size: 0.85rem;
          color: var(--concrete);
          margin-bottom: 2rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        label {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--concrete-light);
        }

        input, select, textarea {
          background: var(--dark-2);
          border: 1px solid var(--dark-3);
          color: var(--white);
          font-family: var(--font-body);
          font-size: 0.9rem;
          padding: 0.875rem 1rem;
          outline: none;
          transition: border-color 0.3s ease;
          width: 100%;
          appearance: none;
        }

        input::placeholder, textarea::placeholder {
          color: var(--concrete);
        }

        input:focus, select:focus, textarea:focus {
          border-color: var(--amber);
        }

        select option {
          background: var(--dark-2);
        }

        textarea {
          resize: vertical;
        }

        .budget-options {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .budget-btn {
          font-family: var(--font-condensed);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 0.5rem 1rem;
          background: var(--dark-2);
          color: var(--concrete);
          border: 1px solid var(--dark-3);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .budget-btn.active,
        .budget-btn:hover {
          background: var(--amber);
          color: var(--black);
          border-color: var(--amber);
        }

        .form-submit {
          width: 100%;
          justify-content: center;
          padding: 1.25rem;
          font-size: 0.9rem;
        }

        /* Success state */
        .form-success {
          text-align: center;
          padding: 4rem 2rem;
          animation: fadeUp 0.6s ease;
        }

        .success-icon {
          width: 80px;
          height: 80px;
          background: var(--amber);
          color: var(--black);
          font-size: 2rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }

        .form-success h3 {
          font-family: var(--font-display);
          font-size: 2.5rem;
          color: var(--white);
          margin-bottom: 1rem;
        }

        .form-success p {
          color: var(--concrete-light);
          line-height: 1.8;
          max-width: 380px;
          margin: 0 auto;
        }

        @media (max-width: 1024px) {
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .contact-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .offices {
            grid-column: span 2;
          }
        }

        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr; }
          .contact-form-wrap { padding: 2rem; }
          .contact-info { grid-template-columns: 1fr; }
          .offices { grid-column: span 1; }
        }
      `}</style>
    </div>
  );
}