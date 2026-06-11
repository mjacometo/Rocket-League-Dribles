import { useEffect, useRef } from "react";
import { ChevronDown, Zap, Trophy, Target } from "lucide-react";

const HERO_IMG = "https://images.unsplash.com/photo-1645400379459-f6fd3d963fd4?w=1400&h=800&fit=crop&auto=format";

const stats = [
  { icon: <Trophy size={18} />, value: "20M+", label: "Jogadores" },
  { icon: <Zap size={18} />, value: "50+", label: "Mecânicas" },
  { icon: <Target size={18} />, value: "4", label: "Níveis de treino" },
];

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 64,
      }}
    >
      {/* Background image */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url(${HERO_IMG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(0.25) saturate(1.5)",
      }} />

      {/* Gradient overlays */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(8,11,20,0.6) 50%, rgba(139,61,255,0.15) 100%)",
      }} />
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        background: "linear-gradient(to top, #080b14, transparent)",
      }} />

      {/* Animated grid lines */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }} />

      {/* Content */}
      <div style={{
        position: "relative",
        maxWidth: 1280,
        margin: "0 auto",
        padding: "0 24px",
        width: "100%",
      }}>
        <div style={{ maxWidth: 780 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(0,212,255,0.1)",
            border: "1px solid rgba(0,212,255,0.3)",
            borderRadius: 100,
            padding: "6px 16px",
            marginBottom: 32,
          }}>
            <Zap size={14} color="#00d4ff" />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "#00d4ff",
              letterSpacing: "0.1em",
            }}>
              GUIA COMPLETO — BEGINNER AO SSL
            </span>
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(42px, 7vw, 80px)",
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: 24,
            letterSpacing: "-0.02em",
          }}>
            <span style={{
              background: "linear-gradient(90deg, #ffffff 0%, #00d4ff 60%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              DOMINE O
            </span>
            <br />
            <span style={{
              background: "linear-gradient(90deg, #ff6b00, #ff9d00)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              ROCKET LEAGUE
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "#7a8aaa",
            lineHeight: 1.7,
            marginBottom: 40,
            maxWidth: 600,
          }}>
            Aprenda todas as mecânicas, dribles, rotações e estratégias utilizadas por jogadores profissionais. Do primeiro boost ao Flip Reset perfeito.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 64 }}>
            <button
              onClick={() => scrollTo("#what-is-rl")}
              style={{
                background: "linear-gradient(90deg, #00d4ff, #8b3dff)",
                border: "none",
                color: "#080b14",
                cursor: "pointer",
                padding: "14px 32px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                letterSpacing: "0.08em",
                boxShadow: "0 0 32px rgba(0,212,255,0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 48px rgba(0,212,255,0.6)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px rgba(0,212,255,0.4)";
              }}
            >
              COMEÇAR A APRENDER
            </button>
            <button
              onClick={() => scrollTo("#library")}
              style={{
                background: "transparent",
                border: "1px solid rgba(0,212,255,0.4)",
                color: "#00d4ff",
                cursor: "pointer",
                padding: "14px 32px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 600,
                fontFamily: "var(--font-display)",
                letterSpacing: "0.08em",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.1)";
                (e.currentTarget as HTMLElement).style.borderColor = "#00d4ff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.4)";
              }}
            >
              BIBLIOTECA DE MECÂNICAS
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ color: "#00d4ff" }}>{s.icon}</div>
                <div>
                  <div style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#e8eaf0",
                    lineHeight: 1,
                  }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "#7a8aaa", marginTop: 2 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        animation: "bounce 2s infinite",
      }}>
        <span style={{ fontSize: 11, color: "#7a8aaa", letterSpacing: "0.1em" }}>SCROLL</span>
        <ChevronDown size={20} color="#00d4ff" />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}
