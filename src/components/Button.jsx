export default function Button({ children, variant = 'primary', onClick, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant} ${className}`}
    >
      <span>{children}</span>
      <style>{`
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-family: var(--font-condensed);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .btn-primary {
          padding: 1rem 2.5rem;
          background: var(--amber);
          color: var(--black);
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--amber-light);
          transform: translateX(-100%);
          transition: transform 0.4s ease;
        }
        .btn-primary:hover::before { transform: translateX(0); }
        .btn-primary span { position: relative; z-index: 1; }
        .btn-outline {
          padding: 1rem 2.5rem;
          background: transparent;
          color: var(--amber);
          border: 1px solid var(--amber);
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }
        .btn-outline:hover {
          background: rgba(245,166,35,0.1);
        }
      `}</style>
    </button>
  );
}