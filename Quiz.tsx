import { useState } from "react";
import { Circle, Zap, Users, ChevronRight } from "lucide-react";

const fundamentals = [
  {
    id: "ball-control",
    icon: <Circle size={22} />,
    color: "#00d4ff",
    title: "Controle da Bola",
    subtitle: "Ball Control",
    steps: [
      { label: "Posicionamento do Carro", desc: "Sempre posicione seu carro perpendicular à bola para maximizar o poder e precisão do toque. Evite ângulos fechados que desviam a bola lateralmente sem controle." },
      { label: "Primeiros Toques", desc: "O primeiro toque é o mais importante da jogada. Toque suave (soft touch) usa menos velocidade para manter a bola próxima. Toque forte (power touch) usa todo boost e velocidade para chutes de média distância." },
      { label: "Direcionamento", desc: "Para direcionar a bola use o ângulo de aproximação do carro. Vindo pela esquerda empurra para direita. Use o teto do carro para toques por cima e o capô para empurrar a bola para frente com controle." },
    ],
    tips: [
      "Pratique no modo de treino livre diariamente",
      "Use câmera centrada na bola para melhor percepção",
      "Aprenda a tocar com todas as partes do carro",
    ],
  },
  {
    id: "boost",
    icon: <Zap size={22} />,
    color: "#ff6b00",
    title: "Boost Management",
    subtitle: "Gerenciamento de Combustível",
    steps: [
      { label: "Economizando Boost", desc: "Não use boost em linha reta — use o impulso natural do carro e pequenas rajadas. Reserve boost para momentos críticos: aéreos, salvadas e contra-ataques rápidos." },
      { label: "Rotas de Boost", desc: "Existem 6 pads grandes (100% boost) nos cantos e meio-campo, e 28 pads pequenos (12% cada) distribuídos pelo mapa. Aprenda as rotas que coletam boost enquanto você volta para posição defensiva." },
      { label: "Erros Comuns", desc: "Gastar todo o boost no kickoff e ficar sem para a jogada seguinte. Voar sem motivo claro. Não coletar boost no retorno. Usar boost em bola 50/50 quando você é o terceiro homem." },
    ],
    tips: [
      "Nunca fique com 0 de boost na defesa",
      "Colete pads no caminho, não só pads grandes",
      "Saiba quando NÃO usar boost é tão importante quanto saber quando usar",
    ],
  },
  {
    id: "positioning",
    icon: <Users size={22} />,
    color: "#8b3dff",
    title: "Posicionamento",
    subtitle: "Rotações e Funções",
    steps: [
      { label: "Primeiro Homem (1st Man)", desc: "O jogador mais avançado. Responsável por pressionar o time adversário, criar oportunidades de gol e fazer finalizações. Deve ter bom boost e visão de jogo para não entrar em jogadas de risco." },
      { label: "Segundo Homem (2nd Man)", desc: "Posição de suporte. Fica atrás do primeiro homem, pronto para pegar qualquer rebote ou sobra de bola. Deve estar sempre em ângulo para cobrir as possíveis trajetórias da bola." },
      { label: "Terceiro Homem (3rd Man)", desc: "O goleiro ou último da fila. É a âncora do time. Não deve nunca ir para a bola se os outros dois já estão comprometidos. Sua função é cobertura máxima e rotação para pegar boost grande." },
    ],
    tips: [
      "Rotação básica: 1st → ataca, vai para trás. 2nd → vira 1st. 3rd → vira 2nd",
      "Nunca dois jogadores devem chasing a mesma bola",
      "Comunique-se com callouts simples (I got it / You got it)",
    ],
  },
];

function DiagramField({ type }: { type: string }) {
  const players = type === "1st" ? [
    { x: 60, y: 35, color: "#00d4ff", label: "1st", active: true },
    { x: 40, y: 55, color: "#8b3dff", label: "2nd" },
    { x: 50, y: 75, color: "#ff6b00", label: "3rd" },
  ] : type === "2nd" ? [
    { x: 65, y: 30, color: "#00d4ff", label: "1st" },
    { x: 45, y: 50, color: "#8b3dff", label: "2nd", active: true },
    { x: 50, y: 72, color: "#ff6b00", label: "3rd" },
  ] : [
    { x: 65, y: 30, color: "#00d4ff", label: "1st" },
    { x: 45, y: 50, color: "#8b3dff", label: "2nd" },
    { x: 50, y: 72, color: "#ff6b00", label: "3rd", active: true },
  ];

  return (
    <svg viewBox="0 0 100 100" style={{ width: "100%", maxWidth: 240, margin: "0 auto", display: "block" }}>
      {/* Field */}
      <rect x="5" y="5" width="90" height="90" rx="4" fill="rgba(0,212,255,0.05)" stroke="rgba(0,212,255,0.2)" strokeWidth="0.5" />
      {/* Center line */}
      <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5" />
      {/* Center circle */}
      <circle cx="50" cy="50" r="12" fill="none" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5" />
      {/* Goals */}
      <rect x="37" y="5" width="26" height="6" rx="1" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5" />
      <rect x="37" y="89" width="26" height="6" rx="1" fill="rgba(255,107,0,0.1)" stroke="rgba(255,107,0,0.3)" strokeWidth="0.5" />
      {/* Ball */}
      <circle cx="55" cy="28" r="3" fill="white" opacity="0.9" />
      {/* Players */}
      {players.map((p) => (
        <g key={p.label}>
          <circle
            cx={p.x}
            cy={p.y}
            r={p.active ? 5 : 4}
            fill={p.active ? p.color : `${p.color}60`}
            stroke={p.color}
            strokeWidth="0.5"
          />
          {p.active && (
            <circle cx={p.x} cy={p.y} r={8} fill="none" stroke={p.color} strokeWidth="0.3" opacity="0.5" />
          )}
          <text x={p.x} y={p.y + 0.7} textAnchor="middle" dominantBaseline="middle"
            style={{ fontSize: 3, fill: p.active ? "#080b14" : p.color, fontWeight: "bold", fontFamily: "monospace" }}>
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Fundamentals() {
  const [active, setActive] = useState(0);
  const fund = fundamentals[active];

  return (
    <section id="fundamentals" style={{
      padding: "100px 0",
      background: "linear-gradient(180deg, #080b14 0%, #0a0f1e 100%)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            color: "#ff6b00",
            letterSpacing: "0.15em",
            display: "block",
            marginBottom: 12,
          }}>
            02 — FUNDAMENTOS
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            color: "#e8eaf0",
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}>
            BASE DO JOGO
          </h2>
          <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Sem uma boa base, mecânicas avançadas são inúteis. Domine os fundamentos primeiro.
          </p>
        </div>

        {/* Tab selector */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48, flexWrap: "wrap" }}>
          {fundamentals.map((f, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: active === i ? `${f.color}18` : "rgba(255,255,255,0.03)",
                border: `2px solid ${active === i ? f.color : "rgba(255,255,255,0.08)"}`,
                color: active === i ? f.color : "#7a8aaa",
                borderRadius: 12,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                letterSpacing: "0.05em",
                transition: "all 0.25s",
              }}
            >
              {f.icon}
              {f.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          alignItems: "start",
        }}
          className="rl-grid-cols-1"
        >
          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {fund.steps.map((step, i) => (
              <div key={i} style={{
                background: "#0d1220",
                border: `1px solid ${fund.color}20`,
                borderLeft: `3px solid ${fund.color}`,
                borderRadius: 12,
                padding: 24,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    background: `${fund.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    color: fund.color,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <h4 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#e8eaf0",
                    letterSpacing: "0.03em",
                  }}>
                    {step.label}
                  </h4>
                </div>
                <p style={{ color: "#7a8aaa", fontSize: 14, lineHeight: 1.7, paddingLeft: 36 }}>
                  {step.desc}
                </p>
              </div>
            ))}

            {/* Tips */}
            <div style={{
              background: `${fund.color}08`,
              border: `1px solid ${fund.color}25`,
              borderRadius: 12,
              padding: 20,
            }}>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: fund.color,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}>
                ⚡ DICAS PRO
              </div>
              {fund.tips.map((tip, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  marginBottom: 8,
                  color: "#9aa8c0",
                  fontSize: 13,
                }}>
                  <ChevronRight size={14} color={fund.color} style={{ flexShrink: 0, marginTop: 2 }} />
                  {tip}
                </div>
              ))}
            </div>
          </div>

          {/* Diagram + visual */}
          <div>
            <div style={{
              background: "#0d1220",
              border: `1px solid ${fund.color}20`,
              borderRadius: 16,
              padding: 32,
              marginBottom: 24,
            }}>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: fund.color,
                letterSpacing: "0.1em",
                marginBottom: 20,
                textAlign: "center",
              }}>
                DIAGRAMA DE CAMPO
              </div>
              {fund.id === "positioning" ? (
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {["1st", "2nd", "3rd"].map((t) => (
                    <div key={t} style={{ flex: "1 1 120px" }}>
                      <div style={{ textAlign: "center", marginBottom: 8, fontSize: 11, color: "#7a8aaa", fontFamily: "var(--font-mono)" }}>
                        {t} MAN
                      </div>
                      <DiagramField type={t} />
                    </div>
                  ))}
                </div>
              ) : (
                <DiagramField type="1st" />
              )}
            </div>

            {/* Info cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {fund.id === "boost" && [
                { label: "Pads Grandes", value: "6 no mapa", sub: "100% boost" },
                { label: "Pads Pequenos", value: "28 no mapa", sub: "12% boost cada" },
                { label: "Tempo de Respawn", value: "10 segundos", sub: "pads grandes" },
                { label: "Velocidade Máxima", value: "2300 u/s", sub: "com boost" },
              ].map((c) => (
                <div key={c.label} style={{
                  background: "#0d1220",
                  border: "1px solid rgba(255,107,0,0.15)",
                  borderRadius: 10,
                  padding: 16,
                }}>
                  <div style={{ fontSize: 11, color: "#7a8aaa", marginBottom: 4 }}>{c.label}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 16, color: "#ff6b00", fontWeight: 700 }}>{c.value}</div>
                  <div style={{ fontSize: 11, color: "#7a8aaa" }}>{c.sub}</div>
                </div>
              ))}
              {fund.id !== "boost" && [
                { label: "Velocidade Max", value: "2300", unit: "u/s" },
                { label: "Boost Max", value: "100", unit: "%" },
                { label: "Salto", value: "1.5s", unit: "janela" },
                { label: "Aerial", value: "0.05s", unit: "timing" },
              ].map((c) => (
                <div key={c.label} style={{
                  background: "#0d1220",
                  border: `1px solid ${fund.color}15`,
                  borderRadius: 10,
                  padding: 16,
                }}>
                  <div style={{ fontSize: 11, color: "#7a8aaa", marginBottom: 4 }}>{c.label}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: fund.color, fontWeight: 800 }}>
                    {c.value} <span style={{ fontSize: 12 }}>{c.unit}</span>
                  </div>
                </div>
              ))}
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
