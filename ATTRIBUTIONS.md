import { useState } from "react";
import { Trophy, Users, Star, Gamepad2, TrendingUp, Globe } from "lucide-react";

const IMG = "https://images.unsplash.com/photo-1633545495735-25df17fb9f31?w=800&h=500&fit=crop&auto=format";

const topics = [
  {
    icon: <Gamepad2 size={20} />,
    title: "O que é Rocket League?",
    color: "#00d4ff",
    content: "Rocket League é um jogo de futebol com carros com propulsão a foguete, desenvolvido pela Psyonix e lançado em 2015. O objetivo é simples: fazer gol com um carro voador numa arena fechada. Com física complexa e curva de aprendizado elevada, tornou-se um dos maiores esportes eletrônicos do mundo.",
  },
  {
    icon: <Trophy size={20} />,
    title: "Sistema de Ranking",
    color: "#ff6b00",
    content: "O ranking vai de Bronze a Supersonic Legend (SSL). As divisões são: Bronze, Prata, Ouro, Platina, Diamante, Champion, Grand Champion e Supersonic Legend. Cada divisão tem 3 subdivisões (I, II, III) e você sobe ou desce com base nos resultados das partidas ranqueadas.",
  },
  {
    icon: <Users size={20} />,
    title: "Modos de Jogo",
    color: "#8b3dff",
    content: "Os principais modos são: 1v1 (Duelo), 2v2 (Duplas) e 3v3 (Padrão). Existem também modos extras como Hoops (basquete), Dropshot (sem goleiro), Snow Day (com disco de hockey) e Rumble (com poderes especiais). Cada modo tem seu próprio rank.",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "MMR e Como Funciona",
    color: "#00ff88",
    content: "O MMR (Matchmaking Rating) é uma pontuação oculta que determina seu nível real. Ganhar partidas contra oponentes de MMR maior concede mais pontos, enquanto perder para oponentes menores remove mais. O sistema garante que você jogue sempre contra pessoas de nível similar.",
  },
  {
    icon: <Star size={20} />,
    title: "Cenário Competitivo",
    color: "#ffcc00",
    content: "O RLCS (Rocket League Championship Series) é o campeonato mundial organizado pela Psyonix/Epic. Times profissionais de todo o mundo competem por milhões de dólares em premiação. As regiões principais são América do Norte, Europa e Oceania. Brasil tem forte representação no cenário.",
  },
  {
    icon: <Globe size={20} />,
    title: "História do Jogo",
    color: "#ff6b00",
    content: "Lançado em 2015 como sucessor do Supersonic Acrobatic Rocket-Powered Battle-Cars (2008), Rocket League foi gratuito em 2020 após ser adquirido pela Epic Games. Hoje conta com mais de 100 milhões de jogadores registrados e é um dos jogos mais assistidos no mundo competitivo.",
  },
];

export function WhatIsRL() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="what-is-rl" style={{ padding: "100px 0", background: "#080b14" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            color: "#00d4ff",
            letterSpacing: "0.15em",
            display: "block",
            marginBottom: 12,
          }}>
            01 — INTRODUÇÃO
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            color: "#e8eaf0",
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}>
            O QUE É ROCKET LEAGUE?
          </h2>
          <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 560, margin: "0 auto" }}>
            Entenda a fundo o jogo que mistura futebol, física newtoniana e habilidade mecânica extrema.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "start",
        }}
          className="rl-grid-cols-1"
        >
          {/* Image + tabs */}
          <div>
            <div style={{
              borderRadius: 16,
              overflow: "hidden",
              border: "1px solid rgba(0,212,255,0.15)",
              marginBottom: 24,
              position: "relative",
            }}>
              <img
                src={IMG}
                alt="Rocket League esports arena"
                style={{ width: "100%", height: 280, objectFit: "cover", display: "block" }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(8,11,20,0.7) 0%, transparent 60%)",
              }} />
              <div style={{
                position: "absolute",
                bottom: 20,
                left: 20,
                display: "flex",
                gap: 8,
              }}>
                {[{ label: "RLCS", val: "World Championship" }, { label: "Prize", val: "$6M+" }].map((b) => (
                  <div key={b.label} style={{
                    background: "rgba(0,212,255,0.15)",
                    border: "1px solid rgba(0,212,255,0.3)",
                    borderRadius: 8,
                    padding: "6px 12px",
                  }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#00d4ff" }}>{b.label}</div>
                    <div style={{ fontSize: 12, color: "#e8eaf0", fontWeight: 600 }}>{b.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Topic tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {topics.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  style={{
                    background: activeTab === i ? `${t.color}18` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activeTab === i ? t.color : "rgba(255,255,255,0.08)"}`,
                    color: activeTab === i ? t.color : "#7a8aaa",
                    borderRadius: 8,
                    padding: "8px 14px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {t.icon}
                  {t.title.split(" ")[0]} {t.title.split(" ")[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Content panel */}
          <div>
            <div style={{
              background: "#0d1220",
              border: "1px solid rgba(0,212,255,0.12)",
              borderRadius: 16,
              padding: 32,
              minHeight: 300,
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: `${topics[activeTab].color}18`,
                  border: `1px solid ${topics[activeTab].color}40`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: topics[activeTab].color,
                }}>
                  {topics[activeTab].icon}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#e8eaf0",
                  letterSpacing: "0.02em",
                }}>
                  {topics[activeTab].title}
                </h3>
              </div>
              <p style={{
                color: "#9aa8c0",
                lineHeight: 1.8,
                fontSize: 15,
              }}>
                {topics[activeTab].content}
              </p>

              {/* Rank ladder (only for Sistema de Ranking) */}
              {activeTab === 1 && (
                <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Bronze", "Prata", "Ouro", "Platina", "Diamante", "Champion", "Grand Champion", "SSL"].map((r, i) => {
                    const colors = ["#cd7f32", "#c0c0c0", "#ffd700", "#4fc3f7", "#29b6f6", "#7c4dff", "#ff6b00", "#00d4ff"];
                    return (
                      <span key={r} style={{
                        background: `${colors[i]}18`,
                        border: `1px solid ${colors[i]}40`,
                        borderRadius: 6,
                        padding: "4px 10px",
                        fontSize: 11,
                        color: colors[i],
                        fontWeight: 600,
                        fontFamily: "var(--font-mono)",
                      }}>{r}</span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .rl-grid-cols-1 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
