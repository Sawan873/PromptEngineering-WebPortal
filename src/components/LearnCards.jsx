export default function LearnCards() {
  const cards = [
    {
      num: "01",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4v20M4 14h20" stroke="#FF6B35" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="14" cy="14" r="6" stroke="#FF6B35" strokeWidth="1.5"/>
        </svg>
      ),
      accent: "#FF6B35",
      glow: "rgba(255,107,53,0.18)",
      border: "rgba(255,107,53,0.2)",
      tag: "Foundation",
      title: "Foundational Concepts",
      desc: "Understand the core principles behind prompt engineering and how AI models interpret instructions.",
      rotate: "-3deg",
    },
    {
      num: "02",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M7 14c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="#F5C542" strokeWidth="2" strokeLinecap="round"/>
          <path d="M10 20c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="#F5C542" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="14" cy="23" r="1.5" fill="#F5C542"/>
        </svg>
      ),
      accent: "#F5C542",
      glow: "rgba(245,197,66,0.18)",
      border: "rgba(245,197,66,0.2)",
      tag: "Advanced",
      title: "Advanced Techniques",
      desc: "Master chain-of-thought prompting, few-shot learning, and structured prompt frameworks.",
      rotate: "0deg",
      featured: true,
    },
    {
      num: "03",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M6 22L14 6l8 16" stroke="#7EE8A2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8.5 17h11" stroke="#7EE8A2" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      accent: "#7EE8A2",
      glow: "rgba(126,232,162,0.18)",
      border: "rgba(126,232,162,0.2)",
      tag: "Practice",
      title: "Practical Examples",
      desc: "Explore real-world prompt engineering examples used in AI products and workflows.",
      rotate: "3deg",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        .lc-section {
          background: #080C14;
          padding: 120px 0;
          position: relative;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .lc-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        .lc-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .lc-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        /* Header */
        .lc-eyebrow {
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

        .lc-eyebrow-line {
          width: 28px;
          height: 1px;
          background: #F5C542;
        }

        .lc-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 4.5vw, 58px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0 0 16px;
        }

        .lc-heading em {
          font-style: normal;
          color: transparent;
          -webkit-text-stroke: 1.5px #FF6B35;
        }

        .lc-sub {
          font-size: 16px;
          font-weight: 300;
          color: rgba(240,237,230,0.4);
          max-width: 400px;
          line-height: 1.7;
          margin: 0;
        }

        .lc-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 72px;
          gap: 32px;
          flex-wrap: wrap;
        }

        /* Cards */
        .lc-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .lc-cards { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
          .lc-header-row { flex-direction: column; align-items: flex-start; }
          .lc-card-featured { transform: none !important; }
          .lc-inner { padding: 0 24px; }
        }

        .lc-card {
          position: relative;
          background: rgba(255,255,255,0.025);
          border-radius: 24px;
          padding: 36px 32px 40px;
          border: 1px solid rgba(255,255,255,0.06);
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: default;
          overflow: hidden;
        }

        .lc-card:hover {
          transform: translateY(-8px) rotate(0deg) !important;
        }

        .lc-card-featured {
          background: rgba(255,255,255,0.04);
          border-color: rgba(245,197,66,0.15);
          box-shadow: 0 0 60px rgba(245,197,66,0.07);
        }

        /* Corner bracket */
        .lc-bracket {
          position: absolute;
          width: 16px;
          height: 16px;
          pointer-events: none;
        }

        .lc-bracket-tl {
          top: 16px; left: 16px;
          border-top: 1.5px solid;
          border-left: 1.5px solid;
          border-radius: 4px 0 0 0;
        }

        .lc-bracket-br {
          bottom: 16px; right: 16px;
          border-bottom: 1.5px solid;
          border-right: 1.5px solid;
          border-radius: 0 0 4px 0;
        }

        /* Card bg glow */
        .lc-card-glow {
          position: absolute;
          top: -60px;
          right: -60px;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          pointer-events: none;
        }

        /* Tag */
        .lc-tag {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 100px;
          border: 1px solid;
          display: inline-block;
          margin-bottom: 24px;
        }

        /* Icon */
        .lc-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 24px;
        }

        /* Number */
        .lc-num {
          position: absolute;
          top: 32px;
          right: 32px;
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          opacity: 0.2;
        }

        .lc-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #F0EDE6;
          letter-spacing: -0.01em;
          margin: 0 0 12px;
        }

        .lc-desc {
          font-size: 14.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.45);
          line-height: 1.75;
          margin: 0 0 28px;
        }

        .lc-link {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: gap 0.2s ease;
        }

        .lc-link:hover {
          gap: 14px;
        }

        /* Bottom divider line */
        .lc-card-line {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .lc-card:hover .lc-card-line {
          opacity: 1;
        }
      `}</style>

      <section className="lc-section">
        <div className="lc-grid-bg" />
        <div className="lc-orb" style={{
          top: "-100px", left: "20%",
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)"
        }} />
        <div className="lc-orb" style={{
          bottom: "-80px", right: "10%",
          width: 350, height: 350,
          background: "radial-gradient(circle, rgba(126,232,162,0.07) 0%, transparent 70%)"
        }} />

        <div className="lc-inner">
          {/* Header */}
          <div className="lc-header-row">
            <div>
              <div className="lc-eyebrow">
                <span className="lc-eyebrow-line" />
                Curriculum
              </div>
              <h2 className="lc-heading">
                What You'll<br /><em>Learn</em>
              </h2>
            </div>
            <p className="lc-sub">
              Key prompt engineering skills you'll master — from foundations to shipping real AI-powered products.
            </p>
          </div>

          {/* Cards */}
          <div className="lc-cards">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`lc-card ${card.featured ? "lc-card-featured" : ""}`}
                style={{
                  transform: `rotate(${card.rotate})`,
                  marginTop: card.featured ? "-20px" : "0",
                  zIndex: card.featured ? 2 : 1,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = card.border;
                  e.currentTarget.style.boxShadow = `0 24px 60px ${card.glow}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = card.featured ? "rgba(245,197,66,0.15)" : "rgba(255,255,255,0.06)";
                  e.currentTarget.style.boxShadow = card.featured ? "0 0 60px rgba(245,197,66,0.07)" : "none";
                }}
              >
                {/* Glow */}
                <div className="lc-card-glow" style={{
                  background: `radial-gradient(circle, ${card.glow} 0%, transparent 70%)`
                }} />

                {/* Corner brackets */}
                <div className="lc-bracket lc-bracket-tl" style={{ borderColor: card.accent }} />
                <div className="lc-bracket lc-bracket-br" style={{ borderColor: card.accent }} />

                {/* Step number */}
                <div className="lc-num" style={{ color: card.accent }}>{card.num}</div>

                {/* Tag */}
                <div className="lc-tag" style={{
                  color: card.accent,
                  borderColor: `${card.accent}40`,
                  background: `${card.accent}0D`
                }}>
                  {card.tag}
                </div>

                {/* Icon */}
                <div className="lc-icon-wrap" style={{ background: `${card.accent}0F` }}>
                  {card.icon}
                </div>

                <h3 className="lc-title">{card.title}</h3>
                <p className="lc-desc">{card.desc}</p>

                <a href="/techniques" className="lc-link" style={{ color: card.accent }}>
                  Explore →
                </a>

                {/* Bottom line */}
                <div className="lc-card-line" style={{
                  background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}