import { Typewriter } from "react-simple-typewriter";
import aiVideo from "../assets/ai3.mp4";

export default function Hero() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: #080C14;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        /* Animated grid */
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
        }

        /* Orbs */
        .hero-orb-1 {
          position: absolute;
          top: -160px;
          left: -100px;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,107,53,0.13) 0%, transparent 65%);
          animation: orb-drift-1 12s ease-in-out infinite alternate;
        }

        .hero-orb-2 {
          position: absolute;
          bottom: -200px;
          right: -100px;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(126,232,162,0.09) 0%, transparent 65%);
          animation: orb-drift-2 15s ease-in-out infinite alternate;
        }

        .hero-orb-3 {
          position: absolute;
          top: 40%;
          left: 40%;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,197,66,0.07) 0%, transparent 65%);
          animation: orb-drift-1 18s ease-in-out infinite alternate-reverse;
        }

        @keyframes orb-drift-1 {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(40px, 30px) scale(1.08); }
        }
        @keyframes orb-drift-2 {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(-30px, -40px) scale(1.06); }
        }

        /* Inner */
        .hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        /* Left */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #F5C542;
          margin-bottom: 28px;
          padding: 7px 14px;
          border: 1px solid rgba(245,197,66,0.2);
          border-radius: 100px;
          background: rgba(245,197,66,0.05);
        }

        .hero-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #F5C542;
          animation: pulse-dot 2s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }

        .hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 5.5vw, 72px);
          font-weight: 800;
          color: #F0EDE6;
          line-height: 1.0;
          letter-spacing: -0.03em;
          margin: 0 0 10px;
        }

        .hero-typewriter-line {
          display: block;
          margin-top: 4px;
          min-height: 1.1em;
        }

        .hero-typewriter-text {
          color: transparent;
          background: linear-gradient(135deg, #FF6B35 0%, #F5C542 100%);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .hero-desc {
          font-size: 17px;
          font-weight: 300;
          color: rgba(240,237,230,0.45);
          line-height: 1.75;
          margin: 24px 0 40px;
          max-width: 460px;
        }

        /* Buttons */
        .hero-btns {
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #080C14;
          font-weight: 500;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          border: none;
          border-radius: 10px;
          padding: 14px 28px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .hero-btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0);
          transition: background 0.2s;
        }

        .hero-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 36px rgba(255,107,53,0.4);
        }

        .hero-btn-secondary {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(240,237,230,0.6);
          background: none;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 13px 24px;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero-btn-secondary:hover {
          color: #F0EDE6;
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.04);
        }

        /* Stats row */
        .hero-stats {
          display: flex;
          gap: 32px;
          margin-top: 52px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.06);
        }

        .hero-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 26px;
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.02em;
          line-height: 1;
        }

        .hero-stat-label {
          font-size: 12px;
          font-weight: 300;
          color: rgba(240,237,230,0.35);
          margin-top: 4px;
          letter-spacing: 0.04em;
        }

        .hero-stat-accent {
          color: #FF6B35;
        }

        /* Right — Video */
        .hero-video-wrap {
          position: relative;
        }

        .hero-video-frame {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow:
            0 0 0 1px rgba(255,107,53,0.1),
            0 32px 80px rgba(0,0,0,0.6),
            0 0 120px rgba(255,107,53,0.07);
          aspect-ratio: 16/11;
        }

        .hero-video-frame video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Overlay gradient on video */
        .hero-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            transparent 50%,
            rgba(8,12,20,0.7) 100%
          );
          pointer-events: none;
        }

        /* Corner accents */
        .hero-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          pointer-events: none;
        }

        .hero-corner-tl {
          top: -1px; left: -1px;
          border-top: 2px solid #FF6B35;
          border-left: 2px solid #FF6B35;
          border-radius: 24px 0 0 0;
        }

        .hero-corner-br {
          bottom: -1px; right: -1px;
          border-bottom: 2px solid #FF6B35;
          border-right: 2px solid #FF6B35;
          border-radius: 0 0 24px 0;
        }

        /* Floating badge */
        .hero-badge {
          position: absolute;
          bottom: -18px;
          left: -18px;
          background: #0D1117;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5);
        }

        .hero-badge-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .hero-badge-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #F0EDE6;
          line-height: 1.2;
        }

        .hero-badge-sub {
          font-size: 11px;
          color: rgba(240,237,230,0.35);
        }

        /* Floating tag top-right */
        .hero-tag {
          position: absolute;
          top: -14px;
          right: 20px;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #7EE8A2;
          background: rgba(126,232,162,0.1);
          border: 1px solid rgba(126,232,162,0.2);
          border-radius: 100px;
          padding: 5px 12px;
        }

        @media (max-width: 768px) {
          .hero-inner {
            grid-template-columns: 1fr;
            padding: 100px 24px 60px;
            gap: 48px;
          }
          .hero-stats { gap: 20px; }
          .hero-badge { display: none; }
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-grid" />
        <div className="hero-orb-1" />
        <div className="hero-orb-2" />
        <div className="hero-orb-3" />

        <div className="hero-inner">
          {/* LEFT */}
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              AI-Powered Learning Platform
            </div>

            <h1 className="hero-h1">
              Master
              <span className="hero-typewriter-line">
                <span className="hero-typewriter-text">
                  <Typewriter
                    words={[
                      "Prompt Engineering",
                      "AI Interaction",
                      "ChatGPT Skills",
                      "LLM Prompting",
                    ]}
                    loop
                    cursor
                    cursorStyle="|"
                    typeSpeed={70}
                    deleteSpeed={40}
                    delaySpeed={1500}
                  />
                </span>
              </span>
            </h1>

            <p className="hero-desc">
              Learn how to design powerful prompts for AI models like ChatGPT,
              Claude, and Gemini — and build real-world AI skills that matter.
            </p>

            <div className="hero-btns">
              <button className="hero-btn-primary">Start Learning →</button>
              <button className="hero-btn-secondary">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
                </svg>
                Explore Topics
              </button>
            </div>

            <div className="hero-stats">
              {[
                { num: "12+", label: "Techniques", accent: true },
                { num: "3 AI", label: "Models Covered" },
                { num: "100%", label: "Free to Learn" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="hero-stat-num">
                    {s.accent
                      ? <><span className="hero-stat-accent">{s.num.slice(0, 2)}</span>{s.num.slice(2)}</>
                      : s.num}
                  </div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Video */}
          <div className="hero-video-wrap">
            <div className="hero-video-frame">
              <video autoPlay loop muted playsInline>
                <source src={aiVideo} type="video/mp4" />
              </video>
              <div className="hero-video-overlay" />
              <div className="hero-corner hero-corner-tl" />
              <div className="hero-corner hero-corner-br" />
            </div>

            <div className="hero-tag">Live Demo</div>

            <div className="hero-badge">
              <div className="hero-badge-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2L11 7H16L12 10.5L13.5 16L9 12.5L4.5 16L6 10.5L2 7H7L9 2Z" fill="#080C14"/>
                </svg>
              </div>
              <div>
                <div className="hero-badge-label">Prompt Mastery</div>
                <div className="hero-badge-sub">Interactive lessons & examples</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}