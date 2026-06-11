import { Zap, Github, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{
      background: "#060910",
      borderTop: "1px solid rgba(0,212,255,0.1)",
      padding: "60px 0 32px",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 48,
          marginBottom: 48,
        }}
          className="rl-footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00d4ff, #8b3dff)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
              }}>
                RL ACADEMY
              </span>
            </div>
            <p style={{ color: "#7a8aaa", fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              O guia mais completo do Rocket League em português. Do Bronze ao SSL, temos tudo que você precisa para evoluir.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { icon: <Youtube size={16} />, href: "#" },
                { icon: <Twitter size={16} />, href: "#" },
                { icon: <Github size={16} />, href: "#" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#7a8aaa",
                    transition: "color 0.2s, border-color 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#00d4ff";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#7a8aaa";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Aprendizado", links: [{ label: "O Jogo", href: "#what-is-rl" }, { label: "Fundamentos", href: "#fundamentals" }, { label: "Mecânicas", href: "#mechanics" }, { label: "Biblioteca", href: "#library" }] },
            { title: "Treino", links: [{ label: "Plano de Treino", href: "#training" }, { label: "Estratégias", href: "#strategies" }, { label: "Pros", href: "#pros" }, { label: "Vídeos", href: "#videos" }] },
            { title: "Recursos", links: [{ label: "Quiz", href: "#quiz" }, { label: "Começar", href: "#hero" }] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: 12,
                fontWeight: 700,
                color: "#e8eaf0",
                letterSpacing: "0.1em",
                marginBottom: 16,
              }}>
                {col.title.toUpperCase()}
              </div>
              {col.links.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    display: "block",
                    background: "none",
                    border: "none",
                    color: "#7a8aaa",
                    cursor: "pointer",
                    padding: "4px 0",
                    fontSize: 14,
                    fontFamily: "var(--font-body)",
                    transition: "color 0.2s",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#00d4ff"; }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#7a8aaa"; }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#7a8aaa" }}>
            © 2025 RL Academy — Conteúdo educacional independente. Não afiliado à Psyonix ou Epic Games.
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Rocket League tutorial", "Air Dribble", "Flip Reset", "RL Mecânicas"].map((tag) => (
              <span key={tag} style={{
                background: "rgba(0,212,255,0.06)",
                border: "1px solid rgba(0,212,255,0.12)",
                borderRadius: 4,
                padding: "2px 8px",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "#7a8aaa",
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .rl-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .rl-footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
