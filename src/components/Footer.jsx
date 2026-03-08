export default function Footer() {
  const links = {
    Learn: ["Introduction", "Concepts", "Techniques", "Examples"],
    Resources: ["Documentation", "Templates", "Best Practices"],
    Connect: ["GitHub", "LinkedIn", "Contact"],
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        .ft-footer {
          background: #04070D;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .ft-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
        }

        .ft-orb {
          position: absolute;
          bottom: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255,107,53,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Top separator */
        .ft-sep {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,107,53,0.3), rgba(245,197,66,0.3), transparent);
        }

        .ft-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 40px 56px;
          position: relative;
          z-index: 1;
        }

        .ft-top {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 48px;
          margin-bottom: 64px;
        }

        @media (max-width: 900px) {
          .ft-top { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 540px) {
          .ft-top { grid-template-columns: 1fr; }
          .ft-inner { padding: 48px 24px 40px; }
        }

        /* Brand col */
        .ft-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          margin-bottom: 20px;
        }

        .ft-logo-icon {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ft-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.02em;
        }

        .ft-logo-text span { color: #FF6B35; }

        .ft-brand-desc {
          font-size: 13.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.35);
          line-height: 1.75;
          margin: 0 0 28px;
          max-width: 280px;
        }

        /* Newsletter / CTA mini */
        .ft-mini-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          max-width: 280px;
          transition: border-color 0.2s;
        }

        .ft-mini-cta:hover {
          border-color: rgba(255,107,53,0.25);
        }

        .ft-mini-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #FF6B35;
          flex-shrink: 0;
          animation: ft-pulse 2s ease-in-out infinite;
        }

        @keyframes ft-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .ft-mini-label {
          font-family: 'DM Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(240,237,230,0.4);
          flex: 1;
        }

        .ft-mini-arrow {
          font-size: 12px;
          color: #FF6B35;
        }

        /* Link columns */
        .ft-col-title {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(240,237,230,0.3);
          margin-bottom: 20px;
        }

        .ft-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .ft-link {
          font-size: 14px;
          font-weight: 400;
          color: rgba(240,237,230,0.45);
          cursor: pointer;
          padding: 6px 0;
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
          gap: 0;
          position: relative;
          width: fit-content;
        }

        .ft-link::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(90deg, #FF6B35, #F5C542);
          transition: width 0.25s ease;
        }

        .ft-link:hover {
          color: #F0EDE6;
        }

        .ft-link:hover::after {
          width: 100%;
        }

        /* Bottom bar */
        .ft-bottom {
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 24px 40px;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        @media (max-width: 540px) {
          .ft-bottom { padding: 20px 24px; flex-direction: column; text-align: center; }
        }

        .ft-copyright {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: rgba(240,237,230,0.2);
        }

        .ft-copyright span {
          color: #FF6B35;
        }

        .ft-badges {
          display: flex;
          gap: 8px;
        }

        .ft-badge {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(240,237,230,0.2);
          padding: 4px 10px;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 100px;
        }
      `}</style>

      <footer className="ft-footer">
        <div className="ft-grid-bg" />
        <div className="ft-orb" />
        <div className="ft-sep" />

        <div className="ft-inner">
          <div className="ft-top">
            {/* Brand */}
            <div>
              <div className="ft-logo">
                <div className="ft-logo-icon">
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2L11.5 7H16.5L12.5 10.5L14 16L9 12.5L4 16L5.5 10.5L1.5 7H6.5L9 2Z" fill="#04070D"/>
                  </svg>
                </div>
                <span className="ft-logo-text">Prompt<span>Portal</span></span>
              </div>

              <p className="ft-brand-desc">
                A learning platform to understand prompt engineering and interact effectively with modern AI models.
              </p>

              <div className="ft-mini-cta">
                <span className="ft-mini-dot" />
                <span className="ft-mini-label">Now live & free</span>
                <span className="ft-mini-arrow">→</span>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <div className="ft-col-title">{title}</div>
                <ul className="ft-links">
                  {items.map(item => (
                    <li key={item} className="ft-link">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom">
          <div className="ft-copyright">
            © 2026 <span>Prompt Engineering Portal</span>. All rights reserved.
          </div>
          <div className="ft-badges">
            <div className="ft-badge">Free Forever</div>
            <div className="ft-badge">Open Source</div>
          </div>
        </div>
      </footer>
    </>
  );
}