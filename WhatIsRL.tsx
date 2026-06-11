import { useState, useEffect } from "react";
import { Menu, X, Zap, Search } from "lucide-react";

const navLinks = [
  { href: "#what-is-rl", label: "O Jogo" },
  { href: "#fundamentals", label: "Fundamentos" },
  { href: "#mechanics", label: "Mecânicas" },
  { href: "#library", label: "Biblioteca" },
  { href: "#training", label: "Treinos" },
  { href: "#strategies", label: "Estratégias" },
  { href: "#pros", label: "Pros" },
  { href: "#quiz", label: "Quiz" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled
          ? "rgba(8,11,20,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.15)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <div style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00d4ff, #8b3dff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(0,212,255,0.5)",
            }}>
              <Zap size={18} color="#080b14" fill="#080b14" />
            </div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 700,
              background: "linear-gradient(90deg, #00d4ff, #8b3dff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.05em",
            }}>
              RL ACADEMY
            </span>
          </button>

          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="hidden-mobile">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#7a8aaa",
                  cursor: "pointer",
                  padding: "6px 12px",
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.03em",
                  transition: "color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#00d4ff";
                  (e.target as HTMLElement).style.background = "rgba(0,212,255,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#7a8aaa";
                  (e.target as HTMLElement).style.background = "none";
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#hero")}
              style={{
                marginLeft: 8,
                background: "linear-gradient(90deg, #00d4ff, #8b3dff)",
                border: "none",
                color: "#080b14",
                cursor: "pointer",
                padding: "8px 18px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                letterSpacing: "0.05em",
              }}
            >
              COMEÇAR
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "none",
              border: "none",
              color: "#e8eaf0",
              cursor: "pointer",
              display: "none",
            }}
            className="show-mobile"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: "rgba(8,11,20,0.98)",
          borderTop: "1px solid rgba(0,212,255,0.15)",
          padding: "16px 24px 24px",
        }}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                color: "#7a8aaa",
                cursor: "pointer",
                padding: "12px 0",
                fontSize: 15,
                fontFamily: "var(--font-body)",
                borderBottom: "1px solid rgba(0,212,255,0.07)",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
