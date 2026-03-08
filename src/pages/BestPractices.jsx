const dos = [
  {
    accent: "#FF6B35",
    glow: "rgba(255,107,53,0.15)",
    tag: "01",
    title: "Be Clear & Specific",
    desc: "Provide explicit instructions with clear expectations — ambiguity is the enemy of good output.",
    code: "Write a 500-word article about\nrenewable energy focusing on\nsolar and wind power.",
  },
  {
    accent: "#F5C542",
    glow: "rgba(245,197,66,0.15)",
    tag: "02",
    title: "Provide Context",
    desc: "Give background information about the task and audience so the model can calibrate its response.",
    code: "You are a financial advisor.\nExplain compound interest\nto a college student.",
  },
  {
    accent: "#7EE8A2",
    glow: "rgba(126,232,162,0.15)",
    tag: "03",
    title: "Use Examples",
    desc: "Sample inputs and outputs show the model the exact pattern you expect — few-shot at its finest.",
    code: '"Apple released iPhone 15"\n→ Company: Apple\n→ Product: iPhone 15',
  },
  {
    accent: "#C084FC",
    glow: "rgba(192,132,252,0.15)",
    tag: "04",
    title: "Specify Output Format",
    desc: "Tell the model exactly how the answer should be formatted for predictable, parseable results.",
    code: "Return output as JSON with\nfields: name, age, occupation.",
  },
];

const pitfalls = [
  {
    accent: "#FB7185",
    glow: "rgba(251,113,133,0.15)",
    tag: "✕",
    title: "Avoid Vague Prompts",
    desc: "Vague prompts leave the model guessing — it will fill the gap with assumptions that rarely match your intent.",
    code: "Write something about technology.",
    label: "Too vague",
  },
  {
    accent: "#FB7185",
    glow: "rgba(251,113,133,0.15)",
    tag: "✕",
    title: "Don't Overload Prompts",
    desc: "Cramming too many tasks into one prompt splits focus and degrades quality across all of them.",
    code: "Analyse data, create insights,\npredict trends, summarize,\ntranslate and format as PDF.",
    label: "Too many tasks",
  },
];

export default function BestPractices() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

        .bp-page {
          background: #080C14;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        .bp-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        /* ── HERO ── */
        .bp-hero {
          position: relative;
          overflow: hidden;
          padding: 120px 0 100px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .bp-hero-orb-1 {
          position: absolute;
          top: -160px; left: -80px;
          width: 560px; height: 560px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 65%);
          pointer-events: none;
        }

        .bp-hero-orb-2 {
          position: absolute;
          bottom: -80px; right: -60px;
          width: 420px; height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(192,132,252,0.09) 0%, transparent 65%);
          pointer-events: none;
        }

        .bp-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        .bp-eyebrow {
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

        .bp-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #F5C542;
          animation: bp-pulse 2s ease-in-out infinite;
        }

        @keyframes bp-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.6); }
        }

        .bp-hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(38px, 5.5vw, 68px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0 0 22px;
          max-width: 760px;
        }

        .bp-hero-h1 em {
          font-style: normal;
          color: transparent;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .bp-hero-desc {
          font-size: 17px;
          font-weight: 300;
          color: rgba(240,237,230,0.42);
          line-height: 1.75;
          max-width: 560px;
          margin: 0 0 40px;
        }

        .bp-hero-pills {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .bp-pill {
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

        .bp-pill-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
        }

        /* ── SECTIONS ── */
        .bp-section {
          position: relative;
          padding: 96px 0;
          overflow: hidden;
        }

        .bp-section + .bp-section {
          border-top: 1px solid rgba(255,255,255,0.04);
        }

        .bp-section-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        .bp-section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
          gap: 24px;
          flex-wrap: wrap;
        }

        .bp-section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(26px, 3.5vw, 40px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          margin: 0;
          line-height: 1.1;
        }

        .bp-section-title em {
          font-style: normal;
          color: transparent;
          -webkit-text-stroke: 1.5px #FF6B35;
        }

        .bp-section-title.danger em {
          -webkit-text-stroke: 1.5px #FB7185;
        }

        .bp-section-badge {
          font-family: 'DM Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          border: 1px solid;
        }

        /* ── CARDS ── */
        .bp-cards-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        @media (max-width: 768px) {
          .bp-cards-2 { grid-template-columns: 1fr; }
          .bp-section-inner, .bp-hero-inner { padding: 0 24px; }
          .bp-hero { padding: 80px 0 60px; }
          .bp-section { padding: 64px 0; }
        }

        .bp-card {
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

        .bp-card:hover { transform: translateY(-6px); }

        .bp-card-glow {
          position: absolute;
          top: -50px; right: -50px;
          width: 160px; height: 160px;
          border-radius: 50%;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .bp-card:hover .bp-card-glow { opacity: 1; }

        .bp-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .bp-card-tag {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          padding: 4px 10px;
          border-radius: 100px;
          border: 1px solid;
        }

        .bp-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #F0EDE6;
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }

        .bp-card-desc {
          font-size: 13.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.4);
          line-height: 1.7;
          margin: 0 0 20px;
        }

        .bp-code {
          background: rgba(0,0,0,0.35);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 10px;
          padding: 14px 16px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre;
          overflow-x: auto;
          position: relative;
        }

        .bp-code-label {
          position: absolute;
          top: 8px; right: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          opacity: 0.5;
        }

        .bp-card-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .bp-card:hover .bp-card-line { opacity: 1; }

        /* Pitfall cards — red tint */
        .bp-card-danger {
          border-color: rgba(251,113,133,0.1);
          background: rgba(251,113,133,0.03);
        }
      `}</style>

      <div className="bp-page">

        {/* ── HERO ── */}
        <section className="bp-hero">
          <div className="bp-grid-bg" style={{ maskImage: "radial-gradient(ellipse 80% 80% at 40% 50%, black, transparent)" }} />
          <div className="bp-hero-orb-1" />
          <div className="bp-hero-orb-2" />

          <div className="bp-hero-inner">
            <div style={{ display: "inline-flex" }}>
              <div className="bp-eyebrow">
                <span className="bp-eyebrow-dot" />
                Best Practices
              </div>
            </div>

            <h1 className="bp-hero-h1">
              Craft Prompts That<br /><em>Actually Work</em>
            </h1>

            <p className="bp-hero-desc">
              Master the art of crafting effective prompts — follow proven guidelines,
              sidestep common pitfalls, and implement optimization strategies that get results.
            </p>

            <div className="bp-hero-pills">
              {[
                { dot: "#FF6B35", label: "15+ Guidelines" },
                { dot: "#F5C542", label: "Common Pitfalls" },
                { dot: "#7EE8A2", label: "Optimization Tips" },
              ].map((p, i) => (
                <div className="bp-pill" key={i}>
                  <span className="bp-pill-dot" style={{ background: p.dot }} />
                  {p.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DO's ── */}
        <section className="bp-section">
          <div className="bp-grid-bg" />
          <div className="bp-section-inner">
            <div className="bp-section-header">
              <h2 className="bp-section-title">
                Recommended <em>Practices</em>
              </h2>
              <div className="bp-section-badge" style={{
                color: "#7EE8A2",
                borderColor: "rgba(126,232,162,0.2)",
                background: "rgba(126,232,162,0.05)",
              }}>
                ✓ Do these
              </div>
            </div>

            <div className="bp-cards-2">
              {dos.map((d, i) => (
                <div
                  key={i}
                  className="bp-card"
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${d.accent}35`;
                    e.currentTarget.style.boxShadow = `0 20px 60px ${d.glow}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="bp-card-glow" style={{
                    background: `radial-gradient(circle, ${d.glow} 0%, transparent 70%)`
                  }} />

                  <div className="bp-card-top">
                    <div className="bp-card-tag" style={{
                      color: d.accent,
                      borderColor: `${d.accent}40`,
                      background: `${d.accent}0D`,
                    }}>{d.tag}</div>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: d.accent, opacity: 0.4 }} />
                  </div>

                  <h3 className="bp-card-title">{d.title}</h3>
                  <p className="bp-card-desc">{d.desc}</p>

                  <div className="bp-code" style={{ color: d.accent }}>
                    {d.code}
                  </div>

                  <div className="bp-card-line" style={{
                    background: `linear-gradient(90deg, transparent, ${d.accent}, transparent)`
                  }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PITFALLS ── */}
        <section className="bp-section">
          <div className="bp-grid-bg" />
          <div className="bp-section-inner">
            <div className="bp-section-header">
              <h2 className="bp-section-title danger">
                Common <em>Pitfalls</em>
              </h2>
              <div className="bp-section-badge" style={{
                color: "#FB7185",
                borderColor: "rgba(251,113,133,0.2)",
                background: "rgba(251,113,133,0.05)",
              }}>
                ✕ Avoid these
              </div>
            </div>

            <div className="bp-cards-2">
              {pitfalls.map((p, i) => (
                <div
                  key={i}
                  className="bp-card bp-card-danger"
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(251,113,133,0.3)";
                    e.currentTarget.style.boxShadow = `0 20px 60px ${p.glow}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(251,113,133,0.1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="bp-card-glow" style={{
                    background: `radial-gradient(circle, ${p.glow} 0%, transparent 70%)`
                  }} />

                  <div className="bp-card-top">
                    <div className="bp-card-tag" style={{
                      color: "#FB7185",
                      borderColor: "rgba(251,113,133,0.35)",
                      background: "rgba(251,113,133,0.08)",
                    }}>{p.tag}</div>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: "#FB7185", opacity: 0.4 }} />
                  </div>

                  <h3 className="bp-card-title">{p.title}</h3>
                  <p className="bp-card-desc">{p.desc}</p>

                  <div className="bp-code" style={{ color: "#FB7185", position: "relative" }}>
                    {p.code}
                    <span className="bp-code-label" style={{ color: "#FB7185" }}>{p.label}</span>
                  </div>

                  <div className="bp-card-line" style={{
                    background: "linear-gradient(90deg, transparent, #FB7185, transparent)"
                  }} />
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}