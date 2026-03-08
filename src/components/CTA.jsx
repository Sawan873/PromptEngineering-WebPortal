export default function CTA() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        .cta-section {
          background: #080C14;
          padding: 140px 0;
          position: relative;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        /* Grid */
        .cta-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
          mask-image: radial-gradient(ellipse 70% 80% at 50% 50%, black 30%, transparent 100%);
        }

        /* Orbs */
        .cta-orb-1 {
          position: absolute;
          top: -140px; left: 50%;
          transform: translateX(-50%);
          width: 700px; height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,53,0.11) 0%, transparent 65%);
          pointer-events: none;
        }

        .cta-orb-2 {
          position: absolute;
          bottom: -100px; left: -80px;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(126,232,162,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-orb-3 {
          position: absolute;
          bottom: -80px; right: -60px;
          width: 380px; height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,197,66,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Card */
        .cta-card {
          position: relative;
          max-width: 860px;
          margin: 0 auto;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 32px;
          padding: 72px 64px;
          text-align: center;
          overflow: hidden;
          z-index: 1;
        }

        /* Corner brackets */
        .cta-corner {
          position: absolute;
          width: 22px; height: 22px;
          pointer-events: none;
        }
        .cta-corner-tl { top: 20px; left: 20px; border-top: 1.5px solid rgba(255,107,53,0.5); border-left: 1.5px solid rgba(255,107,53,0.5); border-radius: 6px 0 0 0; }
        .cta-corner-tr { top: 20px; right: 20px; border-top: 1.5px solid rgba(255,107,53,0.5); border-right: 1.5px solid rgba(255,107,53,0.5); border-radius: 0 6px 0 0; }
        .cta-corner-bl { bottom: 20px; left: 20px; border-bottom: 1.5px solid rgba(255,107,53,0.5); border-left: 1.5px solid rgba(255,107,53,0.5); border-radius: 0 0 0 6px; }
        .cta-corner-br { bottom: 20px; right: 20px; border-bottom: 1.5px solid rgba(255,107,53,0.5); border-right: 1.5px solid rgba(255,107,53,0.5); border-radius: 0 0 6px 0; }

        /* Inner glow on card */
        .cta-card-glow {
          position: absolute;
          top: -80px; left: 50%;
          transform: translateX(-50%);
          width: 400px; height: 260px;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255,107,53,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Eyebrow */
        .cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #F5C542;
          margin-bottom: 28px;
          padding: 7px 16px;
          border: 1px solid rgba(245,197,66,0.2);
          border-radius: 100px;
          background: rgba(245,197,66,0.05);
        }

        .cta-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #F5C542;
          animation: cta-pulse 2s ease-in-out infinite;
        }

        @keyframes cta-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.6); }
        }

        /* Heading */
        .cta-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 5vw, 62px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0 0 20px;
        }

        .cta-heading em {
          font-style: normal;
          color: transparent;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .cta-desc {
          font-size: 17px;
          font-weight: 300;
          color: rgba(240,237,230,0.42);
          line-height: 1.75;
          max-width: 520px;
          margin: 0 auto 44px;
        }

        /* Buttons */
        .cta-btns {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-btn-primary {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #080C14;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          border: none;
          border-radius: 12px;
          padding: 16px 36px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .cta-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 48px rgba(255,107,53,0.45);
        }

        .cta-btn-secondary {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(240,237,230,0.55);
          background: none;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 15px 28px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cta-btn-secondary:hover {
          color: #F0EDE6;
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.04);
        }

        /* Stat pills below */
        .cta-stats {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 44px;
          flex-wrap: wrap;
        }

        .cta-stat {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          color: rgba(240,237,230,0.3);
          padding: 6px 14px;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 100px;
          background: rgba(255,255,255,0.02);
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .cta-stat-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
        }

        @media (max-width: 640px) {
          .cta-card { padding: 48px 28px; border-radius: 24px; }
          .cta-inner { padding: 0 20px; }
        }
      `}</style>

      <section className="cta-section">
        <div className="cta-grid" />
        <div className="cta-orb-1" />
        <div className="cta-orb-2" />
        <div className="cta-orb-3" />

        <div className="cta-inner" style={{ position: "relative", zIndex: 1, padding: "0 40px" }}>
          <div className="cta-card">
            <div className="cta-card-glow" />
            <div className="cta-corner cta-corner-tl" />
            <div className="cta-corner cta-corner-tr" />
            <div className="cta-corner cta-corner-bl" />
            <div className="cta-corner cta-corner-br" />

            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="cta-eyebrow">
                  <span className="cta-eyebrow-dot" />
                  Start Today — It's Free
                </div>
              </div>

              <h2 className="cta-heading">
                Ready to <em>Master</em><br />Prompt Engineering?
              </h2>

              <p className="cta-desc">
                Start exploring prompt engineering techniques and learn how to interact
                effectively with modern AI systems — ChatGPT, Claude, Gemini and beyond.
              </p>

              <div className="cta-btns">
                <button className="cta-btn-primary">Browse Topics →</button>
                <button className="cta-btn-secondary">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
                  </svg>
                  Watch Demo
                </button>
              </div>

              <div className="cta-stats">
                {[
                  { dot: "#FF6B35", label: "12+ Techniques" },
                  { dot: "#F5C542", label: "3 AI Models" },
                  { dot: "#7EE8A2", label: "Free Forever" },
                  { dot: "#C084FC", label: "No Signup Needed" },
                ].map((s, i) => (
                  <div className="cta-stat" key={i}>
                    <span className="cta-stat-dot" style={{ background: s.dot }} />
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}