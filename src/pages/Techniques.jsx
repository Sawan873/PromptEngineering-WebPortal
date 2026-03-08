const techniques = [
  {
    tag: "01",
    accent: "#FF6B35",
    glow: "rgba(255,107,53,0.15)",
    title: "Zero-Shot Prompting",
    desc: "Ask the model to perform a task without providing any examples — relies purely on the model's training.",
    code: 'Translate "Hello" to French.',
  },
  {
    tag: "02",
    accent: "#F5C542",
    glow: "rgba(245,197,66,0.15)",
    title: "Few-Shot Prompting",
    desc: "Provide a handful of examples so the model recognises the pattern before answering.",
    code: "Apple → Company\niPhone → Product\nSafari → ?",
  },
  {
    tag: "03",
    accent: "#7EE8A2",
    glow: "rgba(126,232,162,0.15)",
    title: "Chain of Thought",
    desc: "Ask the model to reason step-by-step before giving a final answer — great for logic and maths.",
    code: "Solve step by step: 23 × 17",
  },
  {
    tag: "04",
    accent: "#C084FC",
    glow: "rgba(192,132,252,0.15)",
    title: "Role Prompting",
    desc: "Assign the model a persona or role to shape its tone, depth, and perspective.",
    code: "Act as a senior software engineer\nand explain recursion.",
  },
  {
    tag: "05",
    accent: "#38BDF8",
    glow: "rgba(56,189,248,0.15)",
    title: "Step-by-Step Prompting",
    desc: "Break complex tasks into discrete numbered steps so the model tackles each part methodically.",
    code: "1. Summarise the article\n2. Identify the main ideas\n3. List action items",
  },
  {
    tag: "06",
    accent: "#FB7185",
    glow: "rgba(251,113,133,0.15)",
    title: "Structured Output",
    desc: "Request responses in a specific format — JSON, tables, bullet lists — for predictable, parseable results.",
    code: 'Return result as JSON:\n{ "answer": "...", "confidence": 0.9 }',
  },
];

export default function Techniques() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

        .tc-page {
          background: #080C14;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── Shared bg ── */
        .tc-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        /* ─────────────────────────────────────────
           HERO
        ───────────────────────────────────────── */
        .tc-hero {
          position: relative;
          overflow: hidden;
          padding: 120px 0 100px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .tc-hero-orb-1 {
          position: absolute;
          top: -160px; left: -100px;
          width: 560px; height: 560px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 65%);
          pointer-events: none;
        }

        .tc-hero-orb-2 {
          position: absolute;
          bottom: -100px; right: -80px;
          width: 440px; height: 440px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(126,232,162,0.08) 0%, transparent 65%);
          pointer-events: none;
        }

        .tc-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        .tc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #F5C542;
          margin-bottom: 24px;
          padding: 7px 14px;
          border: 1px solid rgba(245,197,66,0.2);
          border-radius: 100px;
          background: rgba(245,197,66,0.05);
        }

        .tc-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #F5C542;
          animation: tc-pulse 2s ease-in-out infinite;
        }

        @keyframes tc-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.6); }
        }

        .tc-hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(40px, 5.5vw, 72px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0 0 24px;
          max-width: 780px;
        }

        .tc-hero-h1 em {
          font-style: normal;
          color: transparent;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .tc-hero-desc {
          font-size: 17px;
          font-weight: 300;
          color: rgba(240,237,230,0.42);
          line-height: 1.75;
          max-width: 560px;
          margin: 0 0 44px;
        }

        /* count pills */
        .tc-hero-pills {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .tc-pill {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          color: rgba(240,237,230,0.35);
          padding: 6px 14px;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .tc-pill-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
        }

        /* ─────────────────────────────────────────
           GRID SECTION
        ───────────────────────────────────────── */
        .tc-grid-section {
          position: relative;
          padding: 100px 0;
          overflow: hidden;
        }

        .tc-grid-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        .tc-section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 52px;
          gap: 24px;
          flex-wrap: wrap;
        }

        .tc-section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          margin: 0;
        }

        .tc-section-title em {
          font-style: normal;
          color: transparent;
          -webkit-text-stroke: 1.5px #FF6B35;
        }

        .tc-section-sub {
          font-size: 14px;
          font-weight: 300;
          color: rgba(240,237,230,0.3);
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.05em;
        }

        /* Cards */
        .tc-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        @media (max-width: 1024px) { .tc-cards { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) {
          .tc-cards { grid-template-columns: 1fr; }
          .tc-grid-inner, .tc-hero-inner { padding: 0 24px; }
          .tc-hero { padding: 80px 0 60px; }
        }

        .tc-card {
          position: relative;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 32px 28px 28px;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1),
                      border-color 0.3s ease,
                      box-shadow 0.3s ease;
          cursor: default;
        }

        .tc-card:hover { transform: translateY(-7px); }

        .tc-card-glow {
          position: absolute;
          top: -50px; right: -50px;
          width: 160px; height: 160px;
          border-radius: 50%;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .tc-card:hover .tc-card-glow { opacity: 1; }

        .tc-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .tc-card-tag {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          padding: 4px 10px;
          border-radius: 100px;
          border: 1px solid;
        }

        .tc-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #F0EDE6;
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }

        .tc-card-desc {
          font-size: 13.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.4);
          line-height: 1.7;
          margin: 0 0 20px;
        }

        /* Code block */
        .tc-code {
          background: rgba(0,0,0,0.35);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 10px;
          padding: 14px 16px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre;
          overflow-x: auto;
        }

        .tc-card-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .tc-card:hover .tc-card-line { opacity: 1; }

        /* ─────────────────────────────────────────
           EXAMPLE SECTION
        ───────────────────────────────────────── */
        .tc-example {
          position: relative;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 100px 0;
          overflow: hidden;
        }

        .tc-example-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        .tc-example-orb {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255,107,53,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .tc-terminal {
          background: #0D1117;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.5);
          max-width: 780px;
          margin: 0 auto;
        }

        .tc-terminal-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          background: rgba(255,255,255,0.025);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .tc-terminal-dots {
          display: flex;
          gap: 7px;
        }

        .tc-terminal-dot {
          width: 11px; height: 11px;
          border-radius: 50%;
        }

        .tc-terminal-label {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          color: rgba(240,237,230,0.25);
        }

        .tc-terminal-body {
          padding: 28px 32px 36px;
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          line-height: 1.85;
        }

        .tc-terminal-comment {
          color: rgba(240,237,230,0.2);
          margin-bottom: 14px;
          font-size: 12px;
          letter-spacing: 0.05em;
        }

        .tc-terminal-prompt {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .tc-terminal-prefix { color: #7EE8A2; }
        .tc-terminal-role { color: #F5C542; }
        .tc-terminal-text { color: rgba(240,237,230,0.7); }

        .tc-cursor {
          display: inline-block;
          width: 2px; height: 1em;
          background: #FF6B35;
          margin-left: 3px;
          vertical-align: text-bottom;
          animation: tc-blink 1.1s step-end infinite;
        }

        @keyframes tc-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <div className="tc-page">

        {/* ── HERO ── */}
        <section className="tc-hero">
          <div className="tc-grid" style={{ maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)" }} />
          <div className="tc-hero-orb-1" />
          <div className="tc-hero-orb-2" />

          <div className="tc-hero-inner">
            <div style={{ display: "inline-flex" }}>
              <div className="tc-eyebrow">
                <span className="tc-eyebrow-dot" />
                Techniques
              </div>
            </div>

            <h1 className="tc-hero-h1">
              Prompt Engineering<br /><em>Techniques</em>
            </h1>

            <p className="tc-hero-desc">
              Learn the most powerful prompting techniques used to control AI models
              and produce accurate, structured, and intelligent outputs.
            </p>

            <div className="tc-hero-pills">
              {[
                { dot: "#FF6B35", label: "6 Techniques" },
                { dot: "#F5C542", label: "Real Examples" },
                { dot: "#7EE8A2", label: "Beginner Friendly" },
              ].map((p, i) => (
                <div className="tc-pill" key={i}>
                  <span className="tc-pill-dot" style={{ background: p.dot }} />
                  {p.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TECHNIQUES GRID ── */}
        <section className="tc-grid-section">
          <div className="tc-grid" />
          <div className="tc-grid-inner">
            <div className="tc-section-header">
              <h2 className="tc-section-title">Core Prompt <em>Techniques</em></h2>
              <span className="tc-section-sub">6 methods · interactive examples</span>
            </div>

            <div className="tc-cards">
              {techniques.map((t, i) => (
                <div
                  key={i}
                  className="tc-card"
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${t.accent}35`;
                    e.currentTarget.style.boxShadow = `0 20px 60px ${t.glow}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="tc-card-glow" style={{
                    background: `radial-gradient(circle, ${t.glow} 0%, transparent 70%)`
                  }} />

                  <div className="tc-card-top">
                    <div className="tc-card-tag" style={{
                      color: t.accent,
                      borderColor: `${t.accent}40`,
                      background: `${t.accent}0D`,
                    }}>{t.tag}</div>
                    {/* small accent square */}
                    <div style={{
                      width: 8, height: 8,
                      borderRadius: 2,
                      background: t.accent,
                      opacity: 0.5,
                    }} />
                  </div>

                  <h3 className="tc-card-title">{t.title}</h3>
                  <p className="tc-card-desc">{t.desc}</p>

                  <div className="tc-code" style={{ color: t.accent }}>
                    {t.code}
                  </div>

                  <div className="tc-card-line" style={{
                    background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`
                  }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXAMPLE SECTION ── */}
        <section className="tc-example">
          <div className="tc-grid" />
          <div className="tc-example-orb" />
          <div className="tc-example-inner">
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <h2 className="tc-section-title">
                Example <em style={{
                  fontStyle: "normal",
                  color: "transparent",
                  background: "linear-gradient(135deg,#FF6B35,#F5C542)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}>Prompt</em>
              </h2>
            </div>

            <div className="tc-terminal">
              <div className="tc-terminal-bar">
                <div className="tc-terminal-dots">
                  <div className="tc-terminal-dot" style={{ background: "#FF5F57" }} />
                  <div className="tc-terminal-dot" style={{ background: "#FEBC2E" }} />
                  <div className="tc-terminal-dot" style={{ background: "#28C840" }} />
                </div>
                <span className="tc-terminal-label">role_prompt_example.txt</span>
                <div style={{ width: 52 }} />
              </div>
              <div className="tc-terminal-body">
                <div className="tc-terminal-comment">// Role prompting + structured task</div>
                <div className="tc-terminal-prompt">
                  <span className="tc-terminal-prefix">›</span>
                  <span>
                    <span className="tc-terminal-role">Act as a programming tutor</span>
                    <span className="tc-terminal-text"> and explain recursion in simple terms with a Python example.</span>
                    <span className="tc-cursor" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}