import { useState } from "react";
import { Search, X, Star, BookOpen, ChevronRight } from "lucide-react";

const allMechanics = [
  { id: "flip-reset", name: "Flip Reset", category: "Avançado", difficulty: 5, color: "#8b3dff", desc: "Resetar o flip ao tocar a bola com todos os 4 pneus. Permite uma segunda jogada no ar.", tips: ["Aproxime-se da bola pela parte de baixo", "Todos os 4 pneus devem tocar simultaneamente", "Ouça o som de confirmação do reset", "Imediatamente execute o flip após o reset"], training: "Treine lentamente na freeplay. Foque em tocar a bola consistentemente antes de adicionar o flip.", ytId: "dQw4w9WgXcQ" },
  { id: "ceiling-shot", name: "Ceiling Shot", category: "Avançado", difficulty: 5, color: "#00d4ff", desc: "Chute executado vindo do teto da arena, gerando trajetória de bola imprevisível.", tips: ["Suba pelas paredes laterais", "Inverta o carro no teto", "Calcule a trajetória de queda", "Chute em ângulo para o gol"], training: "Comece praticando apenas subir ao teto. Depois adicione o chute.", ytId: "dQw4w9WgXcQ" },
  { id: "air-dribble", name: "Air Dribble", category: "Intermediário", difficulty: 4, color: "#00d4ff", desc: "Carregar a bola no ar com o topo do carro em movimento, criando uma jogada aérea fluida.", tips: ["Primeiro toque suave para lançar a bola", "Fast aerial para alcançar a bola", "Boost em pulsos para manter contato", "Direcione com precisão para o gol"], training: "Treine o primeiro toque separadamente. Depois adicione o aerial.", ytId: "dQw4w9WgXcQ" },
  { id: "musty-flick", name: "Musty Flick", category: "Avançado", difficulty: 5, color: "#ff3366", desc: "Flick para trás e para cima com air roll, criado pelo amustycow. Extremamente imprevisível.", tips: ["Dribble estável é fundamental", "Flip para trás + air roll imediato", "A bola sobe e vai para trás", "Goleiro raramente antecipa"], training: "Domine o ground dribble e os flicks básicos antes de tentar o Musty.", ytId: "dQw4w9WgXcQ" },
  { id: "double-tap", name: "Double Tap", category: "Avançado", difficulty: 4, color: "#ff6b00", desc: "Bater a bola no teto (backboard) e finalizar o rebote antes do adversário se posicionar.", tips: ["Chute com força para o teto adversário", "Voe imediatamente para o rebote", "Antecipe onde a bola vai cair", "Execute rápido antes do goleiro"], training: "Treine o chute no teto consistentemente. Depois adicione o aerial no rebote.", ytId: "dQw4w9WgXcQ" },
  { id: "psycho", name: "Psycho", category: "Expert", difficulty: 5, color: "#8b3dff", desc: "Air dribble com rotação 360° do carro. Quase impossível de ler pelo adversário.", tips: ["Base sólida em air dribble", "Air roll durante o dribble", "Mantenha contato com a bola durante rotação", "Finalize no momento certo"], training: "Centenas de horas de air dribble antes de tentar esta mecânica.", ytId: "dQw4w9WgXcQ" },
  { id: "pinch", name: "Kuxir Pinch", category: "Avançado", difficulty: 5, color: "#ffcc00", desc: "Prender a bola entre o carro e a parede/chão para lançá-la com velocidade extrema.", tips: ["Aproxime-se em ângulo específico", "A bola deve estar encostada na parede", "O carro comprime a bola contra a superfície", "A bola sai em alta velocidade e direção precisa"], training: "Treine com a bola parada na parede primeiro.", ytId: "dQw4w9WgXcQ" },
  { id: "wave-dash", name: "Wave Dash", category: "Intermediário", difficulty: 3, color: "#00ff88", desc: "Ganhar velocidade extra com flip+aterrissagem simultânea sem usar boost.", tips: ["Salte próximo ao chão", "Flip frontal imediato", "Aterrissagem durante o flip", "4 pneus tocam o chão juntos"], training: "Fácil de aprender, difícil de dominar. Pratique em modo freeplay.", ytId: "dQw4w9WgXcQ" },
  { id: "speed-flip", name: "Speed Flip", category: "Intermediário", difficulty: 3, color: "#00d4ff", desc: "Kickoff e aceleração otimizados com flip diagonal + air roll para velocidade máxima.", tips: ["Flip diagonal (frente+lateral)", "Air roll na direção oposta", "Sem perda de velocidade", "Fundamental para kickoffs competitivos"], training: "Pratique o kickoff com Speed Flip diariamente.", ytId: "dQw4w9WgXcQ" },
  { id: "half-flip", name: "Half Flip", category: "Básico", difficulty: 2, color: "#00ff88", desc: "Inversão de direção rápida usando flip traseiro e air roll para cancelar a rotação.", tips: ["Jump > flip traseiro > air roll", "Corrija a orientação rapidamente", "Use boost na aterrissagem", "Essencial para defesa"], training: "Pratique em modo freeplay até ficar automático.", ytId: "dQw4w9WgXcQ" },
  { id: "powershot", name: "Powershot", category: "Básico", difficulty: 1, color: "#ff6b00", desc: "Chute de máxima potência alinhando o nariz do carro na bola com boost.", tips: ["Alinhamento perfeito", "Boost contínuo no contato", "Sem flip", "Direção pelo ângulo de aproximação"], training: "Training Pack: A503-E35E", ytId: "dQw4w9WgXcQ" },
  { id: "breezi-flick", name: "Breezi Flick", category: "Expert", difficulty: 5, color: "#00d4ff", desc: "Flick lateral criado pelo pro Breezi que envia a bola em trajetória completamente inesperada.", tips: ["Bola levemente ao lado do carro", "Air roll + flip lateral", "Bola sai em diagonal", "Extremamente difícil de defender"], training: "Base sólida em todos os outros flicks é necessária.", ytId: "dQw4w9WgXcQ" },
];

const categories = ["Todos", "Básico", "Intermediário", "Avançado", "Expert"];

export function MechanicsLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState<typeof allMechanics[0] | null>(null);

  const filtered = allMechanics.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "Todos" || m.category === category;
    return matchSearch && matchCat;
  });

  return (
    <section id="library" style={{ padding: "100px 0", background: "#080b14" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4ff", letterSpacing: "0.15em", display: "block", marginBottom: 12 }}>
            06 — BIBLIOTECA
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#e8eaf0", letterSpacing: "-0.02em", marginBottom: 16 }}>
            TODAS AS MECÂNICAS
          </h2>
          <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Pesquise e explore todas as mecânicas do jogo com explicações detalhadas.
          </p>
        </div>

        {/* Search + filters */}
        <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: "1 1 300px" }}>
            <Search size={16} color="#7a8aaa" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pesquisar mecânica..."
              style={{
                width: "100%",
                background: "#0d1220",
                border: "1px solid rgba(0,212,255,0.2)",
                borderRadius: 10,
                padding: "12px 12px 12px 40px",
                color: "#e8eaf0",
                fontSize: 14,
                fontFamily: "var(--font-body)",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#7a8aaa" }}>
                <X size={14} />
              </button>
            )}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  background: category === cat ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${category === cat ? "#00d4ff" : "rgba(255,255,255,0.08)"}`,
                  color: category === cat ? "#00d4ff" : "#7a8aaa",
                  borderRadius: 8,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}>
          {filtered.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelected(m)}
              style={{
                background: "#0d1220",
                border: `1px solid rgba(255,255,255,0.06)`,
                borderRadius: 14,
                padding: 20,
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.25s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.border = `1px solid ${m.color}40`;
                el.style.transform = "translateY(-2px)";
                el.style.boxShadow = `0 8px 32px ${m.color}15`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.border = "1px solid rgba(255,255,255,0.06)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: `${m.color}08`, borderRadius: "0 14px 0 60px" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{
                  background: `${m.color}18`,
                  border: `1px solid ${m.color}30`,
                  borderRadius: 6,
                  padding: "3px 10px",
                  fontSize: 11,
                  color: m.color,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                }}>
                  {m.category}
                </div>
                <div style={{ display: "flex", gap: 2 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={9} color={m.color} fill={i < m.difficulty ? m.color : "transparent"} />
                  ))}
                </div>
              </div>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: 16,
                fontWeight: 700,
                color: "#e8eaf0",
                letterSpacing: "0.02em",
                marginBottom: 8,
              }}>
                {m.name}
              </h3>
              <p style={{ color: "#7a8aaa", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>
                {m.desc.slice(0, 80)}...
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: m.color, fontSize: 12, fontWeight: 600 }}>
                <BookOpen size={14} />
                Ver detalhes
                <ChevronRight size={12} />
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0", color: "#7a8aaa" }}>
            <Search size={40} style={{ margin: "0 auto 16px", opacity: 0.3, display: "block" }} />
            <p>Nenhuma mecânica encontrada para "{search}"</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(8px)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0d1220",
              border: `1px solid ${selected.color}30`,
              borderRadius: 20,
              padding: 40,
              maxWidth: 700,
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
            }}
          >
            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: 20,
                right: 20,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8,
                padding: 8,
                cursor: "pointer",
                color: "#7a8aaa",
                display: "flex",
              }}
            >
              <X size={16} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 4, height: 40, background: selected.color, borderRadius: 4 }} />
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "#e8eaf0", letterSpacing: "0.02em" }}>
                  {selected.name}
                </h3>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
                  <span style={{
                    background: `${selected.color}18`,
                    border: `1px solid ${selected.color}30`,
                    borderRadius: 4,
                    padding: "2px 8px",
                    fontSize: 11,
                    color: selected.color,
                    fontFamily: "var(--font-mono)",
                  }}>{selected.category}</span>
                  <div style={{ display: "flex", gap: 2 }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={11} color={selected.color} fill={i < selected.difficulty ? selected.color : "transparent"} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p style={{ color: "#9aa8c0", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>{selected.desc}</p>

            {/* Tips */}
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: 20,
              marginBottom: 20,
            }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: selected.color, letterSpacing: "0.1em", marginBottom: 12 }}>
                ⚡ DICAS DE EXECUÇÃO
              </div>
              {selected.tips.map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{
                    minWidth: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: `${selected.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    color: selected.color,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ color: "#9aa8c0", fontSize: 14, lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>

            {/* Training tip */}
            <div style={{
              background: `${selected.color}08`,
              border: `1px solid ${selected.color}25`,
              borderRadius: 12,
              padding: 16,
            }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: selected.color, letterSpacing: "0.1em", marginBottom: 8 }}>
                🎯 COMO TREINAR
              </div>
              <p style={{ color: "#9aa8c0", fontSize: 14, lineHeight: 1.7 }}>{selected.training}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
