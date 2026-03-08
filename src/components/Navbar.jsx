import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/techniques", label: "Techniques" },
  { to: "/best-practices", label: "Best Practices" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

        .nb-header {
          position: sticky;
          top: 0;
          z-index: 50;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.3s ease;
        }

        .nb-header.scrolled,
        .nb-header.top {
          background: rgba(8, 12, 20, 0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          box-shadow: 0 8px 40px rgba(0,0,0,0.4);
        }

        .nb-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Logo */
        .nb-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .nb-logo-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 0 0 0 rgba(255,107,53,0);
        }

        .nb-logo:hover .nb-logo-icon {
          transform: rotate(8deg) scale(1.08);
          box-shadow: 0 0 20px rgba(255,107,53,0.5);
        }

        .nb-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 800;
          color: #F0EDE6;
          letter-spacing: -0.02em;
        }

        .nb-logo-text span {
          color: #FF6B35;
        }

        /* Desktop nav */
        .nb-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nb-link {
          position: relative;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          color: rgba(240,237,230,0.5);
          padding: 7px 14px;
          border-radius: 8px;
          transition: color 0.2s ease, background 0.2s ease;
          letter-spacing: 0.01em;
        }

        .nb-link:hover {
          color: #F0EDE6;
          background: rgba(255,255,255,0.06);
        }

        .nb-link.active {
          color: #F0EDE6;
        }

        .nb-link.active::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 18px;
          height: 2px;
          border-radius: 2px;
          background: linear-gradient(90deg, #FF6B35, #F5C542);
        }

        /* CTA Button */
        .nb-cta {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #080C14;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          border: none;
          border-radius: 8px;
          padding: 9px 18px;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          margin-left: 12px;
        }

        .nb-cta:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(255,107,53,0.35);
        }

        /* Mobile toggle */
        .nb-toggle {
          display: none;
          background: none;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          width: 38px;
          height: 38px;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: rgba(240,237,230,0.7);
          transition: border-color 0.2s, color 0.2s;
        }

        .nb-toggle:hover {
          border-color: rgba(255,255,255,0.2);
          color: #F0EDE6;
        }

        /* Mobile drawer */
        .nb-drawer {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
          opacity: 0;
          background: rgba(8,12,20,0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .nb-drawer.open {
          max-height: 300px;
          opacity: 1;
        }

        .nb-drawer-inner {
          padding: 16px 28px 24px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nb-drawer-link {
          text-decoration: none;
          font-size: 15px;
          font-weight: 400;
          color: rgba(240,237,230,0.5);
          padding: 11px 12px;
          border-radius: 10px;
          transition: color 0.2s ease, background 0.2s ease;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nb-drawer-link:hover, .nb-drawer-link.active {
          color: #F0EDE6;
          background: rgba(255,255,255,0.05);
        }

        .nb-drawer-link.active .nb-drawer-dot {
          background: linear-gradient(135deg, #FF6B35, #F5C542);
        }

        .nb-drawer-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }

        .nb-drawer-cta {
          margin-top: 12px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-align: center;
          text-decoration: none;
          color: #080C14;
          background: linear-gradient(135deg, #FF6B35, #F5C542);
          border-radius: 10px;
          padding: 12px;
          display: block;
        }

        @media (max-width: 768px) {
          .nb-links, .nb-cta { display: none; }
          .nb-toggle { display: flex; }
          .nb-inner { padding: 0 20px; }
        }
      `}</style>

      <header className={`nb-header ${scrolled ? "scrolled" : "top"}`}>
        <nav className="nb-inner">
          {/* Logo */}
          <Link to="/" className="nb-logo">
            <div className="nb-logo-icon">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L11.5 7H16.5L12.5 10.5L14 16L9 12.5L4 16L5.5 10.5L1.5 7H6.5L9 2Z" fill="#080C14"/>
              </svg>
            </div>
            <span className="nb-logo-text">Prompt<span>Portal</span></span>
          </Link>

          {/* Desktop links */}
          <div className="nb-links">
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`nb-link ${location.pathname === to ? "active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link to="/techniques" className="nb-cta" style={{ display: "none" }}>
            Get Started
          </Link>

          {/* Desktop CTA visible */}
          <a href="/techniques" className="nb-cta" style={{ display: "flex" }}>
            Try It →
          </a>

          {/* Mobile toggle */}
          <button className="nb-toggle" onClick={() => setOpen(o => !o)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile drawer */}
        <div className={`nb-drawer ${open ? "open" : ""}`}>
          <div className="nb-drawer-inner">
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`nb-drawer-link ${location.pathname === to ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span className="nb-drawer-dot" />
                {label}
              </Link>
            ))}
            <a href="/techniques" className="nb-drawer-cta">Try It →</a>
          </div>
        </div>
      </header>
    </>
  );
}