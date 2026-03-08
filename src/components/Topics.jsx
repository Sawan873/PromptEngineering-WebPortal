import { BookOpen, LayoutTemplate, BrainCircuit, WandSparkles } from "lucide-react";

const topics = [
  {
    icon: BookOpen,
    accent: "#FF6B35",
    glow: "rgba(255,107,53,0.15)",
    tag: "01",
    title: "Core Principles",
    desc: "Learn clarity, context, and structure for writing prompts that get results every time.",
  },
  {
    icon: LayoutTemplate,
    accent: "#F5C542",
    glow: "rgba(245,197,66,0.15)",
    tag: "02",
    title: "Prompt Templates",
    desc: "Use reusable prompt formats and proven structures to dramatically improve AI responses.",
  },
  {
    icon: BrainCircuit,
    accent: "#7EE8A2",
    glow: "rgba(126,232,162,0.15)",
    tag: "03",
    title: "Chain of Thought",
    desc: "Guide AI to reason step-by-step through complex problems for more reliable answers.",
  },
  {
    icon: WandSparkles,
    accent: "#C084FC",
    glow: "rgba(192,132,252,0.15)",
    tag: "04",
    title: "Prompt Optimization",
    desc: "Refine and iterate prompts for better accuracy, creativity, and consistent efficiency.",
  },
];

export default function Topics() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        .tp-section {
          background: #080C14;
          padding: 120px 0;
          position: relative;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .tp-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        /* Horizontal separator lines for atmosphere */
        .tp-line {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
          pointer-events: none;
        }

        .tp-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 1;
        }

        /* Header */
        .tp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 64px;
          gap: 32px;
          flex-wrap: wrap;
        }

        .tp-eyebrow {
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

        .tp-eyebrow-line {
          width: 28px;
          height: 1px;
          background: #F5C542;
        }

        .tp-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 4.5vw, 58px);
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0;
        }

        .tp-heading em {
          font-style: normal;
          color: transparent;
          -webkit-text-stroke: 1.5px #FF6B35;
        }

        .tp-sub {
          font-size: 16px;
          font-weight: 300;
          color: rgba(240,237,230,0.4);
          max-width: 380px;
          line-height: 1.75;
          margin: 0;
          text-align: right;
        }

        /* Grid */
        .tp-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        @media (max-width: 1024px) {
          .tp-grid { grid-template-columns: repeat(2, 1fr); }
          .tp-sub { text-align: left; }
        }

        @media (max-width: 600px) {
          .tp-grid { grid-template-columns: 1fr; }
          .tp-inner { padding: 0 24px; }
          .tp-header { flex-direction: column; align-items: flex-start; }
        }

        /* Card */
        .tp-card {
          position: relative;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 32px 28px 36px;
          overflow: hidden;
          cursor: default;
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1),
                      border-color 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .tp-card:hover {
          transform: translateY(-8px);
        }

        .tp-card-glow {
          position: absolute;
          top: -50px;
          right: -50px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .tp-card:hover .tp-card-glow {
          opacity: 1;
        }

        /* Top row: number + icon */
        .tp-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .tp-num {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.15em;
          opacity: 0.25;
          color: #F0EDE6;
        }

        .tp-icon-wrap {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.06);
          transition: box-shadow 0.3s ease;
        }

        .tp-card:hover .tp-icon-wrap {
          box-shadow: 0 0 20px var(--accent-glow);
        }

        .tp-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #F0EDE6;
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }

        .tp-desc {
          font-size: 13.5px;
          font-weight: 300;
          color: rgba(240,237,230,0.42);
          line-height: 1.75;
          margin: 0 0 24px;
        }

        .tp-arrow {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s, background 0.2s, transform 0.2s;
        }

        .tp-card:hover .tp-arrow {
          border-color: rgba(255,255,255,0.18);
          transform: translate(2px, -2px);
        }

        /* Bottom gradient line */
        .tp-card-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .tp-card:hover .tp-card-line {
          opacity: 1;
        }
      `}</style>

      <section className="tp-section">
        <div className="tp-grid-bg" />
        <div className="tp-line" style={{ top: "0" }} />
        <div className="tp-line" style={{ bottom: "0" }} />

        <div className="tp-inner">
          {/* Header */}
          <div className="tp-header">
            <div>
              <div className="tp-eyebrow">
                <span className="tp-eyebrow-line" />
                Topics
              </div>
              <h2 className="tp-heading">
                Explore<br /><em>Topics</em>
              </h2>
            </div>
            <p className="tp-sub">
              Dive deeper into prompt engineering and learn to communicate effectively with any AI system.
            </p>
          </div>

          {/* Grid */}
          <div className="tp-grid">
            {topics.map((topic, i) => {
              const Icon = topic.icon;
              return (
                <div
                  key={i}
                  className="tp-card"
                  style={{ "--accent-glow": topic.glow }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${topic.accent}35`;
                    e.currentTarget.style.boxShadow = `0 20px 60px ${topic.glow}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    className="tp-card-glow"
                    style={{ background: `radial-gradient(circle, ${topic.glow} 0%, transparent 70%)` }}
                  />

                  <div className="tp-card-top">
                    <span className="tp-num">{topic.tag}</span>
                    <div
                      className="tp-icon-wrap"
                      style={{ background: `${topic.accent}12` }}
                    >
                      <Icon size={20} color={topic.accent} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="tp-title">{topic.title}</h3>
                  <p className="tp-desc">{topic.desc}</p>

                  <div className="tp-arrow">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 11L11 3M11 3H5M11 3v6" stroke={topic.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  <div
                    className="tp-card-line"
                    style={{ background: `linear-gradient(90deg, transparent, ${topic.accent}, transparent)` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}