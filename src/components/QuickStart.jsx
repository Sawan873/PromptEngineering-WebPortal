import { useState, useEffect } from "react";

export default function QuickStart() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const steps = [
    {
      num: "01",
      label: "Foundation",
      title: "Learn the Basics",
      desc: "Understand how prompts guide AI responses and why precise wording transforms outcomes when interacting with language models.",
      accent: "#FF6B35",
      glow: "rgba(255,107,53,0.25)",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M4 14h20M14 4v20" stroke="#FF6B35" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="14" cy="14" r="5" stroke="#FF6B35" strokeWidth="2"/>
        </svg>
      ),
    },
    {
      num: "02",
      label: "Technique",
      title: "Structured Prompts",
      desc: "Master role prompting, few-shot examples, and chain-of-thought reasoning to unlock sophisticated AI behaviors.",
      accent: "#F5C542",
      glow: "rgba(245,197,66,0.25)",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="8" height="8" rx="1" stroke="#F5C542" strokeWidth="2"/>
          <rect x="16" y="4" width="8" height="8" rx="1" stroke="#F5C542" strokeWidth="2"/>
          <rect x="4" y="16" width="8" height="8" rx="1" stroke="#F5C542" strokeWidth="2"/>
          <rect x="16" y="16" width="8" height="8" rx="1" stroke="#F5C542" strokeWidth="2"/>
        </svg>
      ),
    },
    {
      num: "03",
      label: "Mastery",
      title: "Practice & Refine",
      desc: "Experiment with real prompts and observe how subtle instruction changes produce dramatically different AI outputs.",
      accent: "#7EE8A2",
      glow: "rgba(126,232,162,0.25)",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M6 22L14 6l8 16" stroke="#7EE8A2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8.5 17h11" stroke="#7EE8A2" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .qs-section {
          background: #080C14;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          position: relative;
        }

        .qs-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.6;
        }

        .qs-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .qs-orb1 {
          position: absolute;
          top: -120px;
          right: -100px;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .qs-orb2 {
          position: absolute;
          bottom: -100px;
          left: -80px;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(126,232,162,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .qs-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 100px 40px;
          position: relative;
          z-index: 1;
        }

        .qs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #F5C542;
          margin-bottom: 20px;
        }

        .qs-eyebrow-line {
          width: 32px;
          height: 1px;
          background: #F5C542;
        }

        .qs-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(42px, 6vw, 76px);
          font-weight: 800;
          color: #F0EDE6;
          line-height: 1.0;
          margin: 0 0 12px;
          letter-spacing: -0.03em;
        }

        .qs-heading em {
          font-style: normal;
          color: transparent;
          -webkit-text-stroke: 1.5px #FF6B35;
        }

        .qs-subtext {
          font-size: 17px;
          font-weight: 300;
          color: rgba(240,237,230,0.45);
          max-width: 480px;
          line-height: 1.7;
          margin: 0;
        }

        .qs-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 64px;
          gap: 40px;
          flex-wrap: wrap;
        }

        /* Steps */
        .qs-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }

        @media (max-width: 768px) {
          .qs-steps { grid-template-columns: 1fr; }
          .qs-header-row { flex-direction: column; align-items: flex-start; }
        }

        .qs-card {
          position: relative;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          padding: 36px 32px;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .qs-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .qs-card:hover {
          border-color: rgba(255,255,255,0.14);
        }

        .qs-card-glow {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .qs-step-num {
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .qs-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .qs-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #F0EDE6;
          margin: 0 0 12px;
          letter-spacing: -0.01em;
        }

        .qs-card-desc {
          font-size: 14.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.5);
          line-height: 1.75;
          margin: 0;
        }

        .qs-card-border-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .qs-card:hover .qs-card-border-bottom {
          opacity: 1;
        }

        /* Terminal */
        .qs-terminal {
          background: #0D1117;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s;
        }

        .qs-terminal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .qs-terminal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .qs-dots {
          display: flex;
          gap: 7px;
        }

        .qs-dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
        }

        .qs-terminal-label {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: rgba(240,237,230,0.3);
          letter-spacing: 0.1em;
        }

        .qs-terminal-body {
          padding: 28px 28px 32px;
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          line-height: 1.8;
        }

        .qs-prompt-prefix {
          color: #7EE8A2;
          margin-right: 12px;
        }

        .qs-prompt-role {
          color: #F5C542;
        }

        .qs-prompt-text {
          color: rgba(240,237,230,0.75);
        }

        .qs-prompt-line {
          display: flex;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 4px;
        }

        .qs-cursor {
          display: inline-block;
          width: 2px;
          height: 1em;
          background: #FF6B35;
          margin-left: 4px;
          animation: blink 1.1s step-end infinite;
          vertical-align: text-bottom;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <section className="qs-section">
        <div className="qs-noise" />
        <div className="qs-grid-bg" />
        <div className="qs-orb1" />
        <div className="qs-orb2" />

        <div className="qs-inner">
          {/* Header */}
          <div className="qs-header-row">
            <div>
              <div className="qs-eyebrow">
                <span className="qs-eyebrow-line" />
                Getting Started
              </div>
              <h2 className="qs-heading">
                Quick<br /><em>Start</em> Guide
              </h2>
            </div>
            <p className="qs-subtext">
              Follow these steps to begin mastering prompt engineering and interacting effectively with AI models.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="qs-steps">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`qs-card ${visible ? "visible" : ""}`}
                style={{
                  transitionDelay: `${i * 0.12}s`,
                  boxShadow: visible ? `0 0 0 0 transparent` : "none",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = `0 20px 60px ${step.glow}`;
                  e.currentTarget.style.borderColor = `${step.accent}40`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                }}
              >
                <div
                  className="qs-card-glow"
                  style={{ background: `radial-gradient(circle, ${step.glow} 0%, transparent 70%)` }}
                />

                <div className="qs-step-num" style={{ color: step.accent }}>
                  <span>{step.num}</span>
                  <span style={{
                    fontSize: 10,
                    letterSpacing: "0.2em",
                    color: "rgba(240,237,230,0.25)",
                    fontFamily: "'DM Mono', monospace",
                    textTransform: "uppercase"
                  }}>{step.label}</span>
                </div>

                <div
                  className="qs-icon-wrap"
                  style={{ background: `${step.accent}0F` }}
                >
                  {step.icon}
                </div>

                <h3 className="qs-card-title">{step.title}</h3>
                <p className="qs-card-desc">{step.desc}</p>

                <div
                  className="qs-card-border-bottom"
                  style={{ background: `linear-gradient(90deg, transparent, ${step.accent}, transparent)` }}
                />
              </div>
            ))}
          </div>

          {/* Terminal */}
          <div className={`qs-terminal ${visible ? "visible" : ""}`}>
            <div className="qs-terminal-header">
              <div className="qs-dots">
                <div className="qs-dot" style={{ background: "#FF5F57" }} />
                <div className="qs-dot" style={{ background: "#FEBC2E" }} />
                <div className="qs-dot" style={{ background: "#28C840" }} />
              </div>
              <span className="qs-terminal-label">prompt_example.txt</span>
              <div style={{ width: 52 }} />
            </div>
            <div className="qs-terminal-body">
              <div className="qs-prompt-line" style={{ marginBottom: 8 }}>
                <span className="qs-prompt-prefix">~/prompts $</span>
                <span style={{ color: "rgba(240,237,230,0.3)" }}>run example</span>
              </div>
              <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "12px 0" }} />
              <div className="qs-prompt-line">
                <span className="qs-prompt-prefix">›</span>
                <span className="qs-prompt-role">Act as a programming tutor</span>
                <span className="qs-prompt-text"> and explain recursion in simple terms with an example in Python.</span>
                <span className="qs-cursor" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}