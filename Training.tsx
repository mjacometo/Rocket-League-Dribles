import { useState } from "react";
import { ChevronRight, Zap, Star, AlertTriangle, CheckCircle } from "lucide-react";

const DIFFICULTY = {
  easy: { label: "Iniciante", color: "#00ff88", stars: 1 },
  medium: { label: "Intermediário", color: "#ffcc00", stars: 2 },
  hard: { label: "Avançado", color: "#ff6b00", stars: 3 },
  expert: { label: "Expert", color: "#ff3366", stars: 4 },
};

const basicMechanics = [
  {
    id: "powershot",
    name: "Powershot",
    difficulty: "easy",
    color: "#00d4ff",
    tagline: "O chute mais poderoso do jogo",
    what: "O Powershot (ou Nose Boost) é quando você alinha o nariz do carro diretamente na bola e usa boost enquanto colide. Gera o máximo de força possível e é o chute padrão do jogo competitivo.",
    when: "Use quando você tem ângulo direto na bola, com pelo menos 40% de boost disponível e o goleiro adversário está mal posicionado.",
    steps: [
      "Posicione-se atrás e alinhado com a bola",
      "Acelere em direção à bola com boost",
      "No momento do contato, mantenha boost pressionado",
      "Direcione o nariz do carro para o ângulo desejado",
      "NÃO faça flip — deixe o boost fazer o trabalho",
    ],
    tips: ["Pratique no Training Pack: A503-E35E", "O ângulo de contato determina a direção", "Funciona no chão e no ar"],
    common_errors: ["Fazer flip no contato (cancela o poder)", "Boost muito baixo", "Ângulo fechado demais"],
  },
  {
    id: "front-flip",
    name: "Front Flip Shot",
    difficulty: "easy",
    color: "#ff6b00",
    tagline: "Velocidade e potência combinadas",
    what: "O Front Flip Shot combina a velocidade do carro com um double jump (flip frontal) para aumentar dramaticamente o poder do chute. É uma das mecânicas mais comuns no jogo.",
    when: "Ideal para bolas paradas ou lentas no chão quando você vem em alta velocidade. Garante poder extra sem precisar de muito boost.",
    steps: [
      "Acelere em direção à bola",
      "Chegando perto, execute um salto simples (jump)",
      "Imediatamente pressione jump novamente para frente (flip)",
      "Direcione o nariz do carro para a bola durante o flip",
      "O momento do contato é durante o flip, não antes",
    ],
    tips: ["Timing é tudo — nem cedo nem tarde", "Use em chutes de média distância", "Combine com boost para maximum speed"],
    common_errors: ["Flip muito cedo (não chega na bola)", "Flip muito tarde (perde força)", "Direção errada durante o flip"],
  },
  {
    id: "fast-aerial",
    name: "Fast Aerial",
    difficulty: "medium",
    color: "#8b3dff",
    tagline: "Subida aérea ultra-rápida",
    what: "O Fast Aerial é a forma mais eficiente de subir no ar rapidamente. Usando um timing específico de jump + boost + segundo jump, você sobe muito mais rápido que o aereal normal.",
    when: "Use sempre que precisar alcançar uma bola aérea rapidamente. É a base para todos os aéreos avançados e uma das mecânicas mais importantes do jogo.",
    steps: [
      "Pressione Jump (1º salto)",
      "Imediatamente segure Boost",
      "Antes do carro começa a cair, pressione Jump novamente (2º salto)",
      "Direcione o nariz para cima com o analógico esquerdo",
      "Continue segurando Boost enquanto sobe",
    ],
    tips: ["O timing do 2º jump deve ser ~0.1s após o 1º", "Pratique altitude crescente", "Rollout (air roll) estabiliza a subida"],
    common_errors: ["Segurar boost antes do 1º jump", "2º jump muito tarde", "Não direcionar o nariz para cima"],
  },
  {
    id: "half-flip",
    name: "Half Flip",
    difficulty: "medium",
    color: "#00ff88",
    tagline: "Inversão instantânea de direção",
    what: "O Half Flip permite que você inverta a direção do carro em um tempo muito menor que uma curva normal. Essencial para volta rápida após uma jogada.",
    when: "Use quando você precisa voltar para a defesa rapidamente após um ataque. É a mecânica de recuperação mais importante do jogo competitivo.",
    steps: [
      "Execute um salto simples (Jump)",
      "Faça um flip para trás (analógico para baixo + Jump)",
      "Imediatamente após o flip, use Air Roll (direita ou esquerda)",
      "Corrija o carro para que o topo fique para cima",
      "Aterrisse e pressione Boost",
    ],
    tips: ["Air roll cancela a rotação do flip traseiro", "Pratique lentamente até ganhar timing", "Essencial para defesa rápida em 2v2 e 3v3"],
    common_errors: ["Air roll muito tarde", "Air roll muito cedo", "Não usar boost na aterrissagem"],
  },
];

const intermediateMechanics = [
  {
    id: "air-dribble",
    name: "Air Dribble",
    difficulty: "hard",
    color: "#00d4ff",
    tagline: "Condução aérea perfeita",
    what: "Air Dribble é carregar a bola no ar, mantendo-a presa ao teto do carro enquanto se move em alta velocidade. É uma das mecânicas mais bonitas e efetivas do jogo.",
    when: "Use para criar jogadas imprevisíveis que o adversário não consegue ler. É extremamente difícil de defender quando executado com precisão.",
    steps: [
      "PREPARAÇÃO: Aproxime-se da bola em alta velocidade diagonal",
      "1º TOQUE: Toque suave para lançar a bola para cima",
      "SUBIDA: Use fast aerial para alcançar a bola antes que caia",
      "CONTROLE: Toque a bola com o topo do carro delicadamente",
      "MANUTENÇÃO: Pequenos boosts para manter a bola grudada",
      "FINALIZAÇÃO: Direcione para o gol e chute com precisão",
    ],
    tips: [
      "Bola deve estar ligeiramente acima de você sempre",
      "Use boost em pulsos curtos para controle",
      "Treine no modo de treino livre por horas",
      "Assista replays de pros como Jstn e Atomic",
    ],
    common_errors: [
      "Aproximação muito rápida (perde a bola)",
      "1º toque muito forte",
      "Boost contínuo ao invés de pulsado",
    ],
  },
  {
    id: "ground-dribble",
    name: "Ground Dribble",
    difficulty: "medium",
    color: "#ff6b00",
    tagline: "Condução perfeita no chão",
    what: "Ground Dribble é equilibrar a bola em cima do carro enquanto se move pelo chão. Técnica fundamental para criar jogadas e confundir defensores.",
    when: "Use para criar vantagem de 1v1, preparar flicks e posicionamento para finalização. Muito efetivo contra defensores agressivos.",
    steps: [
      "Encosta na bola lentamente pela parte traseira",
      "Deslize até que a bola suba sobre o teto do carro",
      "Iguale a velocidade do carro à da bola",
      "Incline levemente para frente para manter a bola equilibrada",
      "Varie a velocidade com boost suave para manter controle",
    ],
    tips: [
      "Deadzone pequena no analógico ajuda muito",
      "Prática em freestyling melhora feeling de bola",
      "Olhe a bola, não o chão",
    ],
    common_errors: [
      "Velocidade inconsistente",
      "Pressionar muito o analógico",
      "Panic boost quando perde o controle",
    ],
  },
  {
    id: "flicks",
    name: "Flicks",
    difficulty: "hard",
    color: "#8b3dff",
    tagline: "Finalização a partir do dribble",
    what: "Flick é a técnica de soltar a bola do dribble de forma explosiva para finalizar. Existem vários tipos, cada um com direção e timing diferente.",
    when: "Use para finalizar após um dribble de chão ou aéreo. Essencial no 1v1 e muito efetivo para gols em 2v2.",
    steps: [
      "Execute um ground dribble estável",
      "Posicione-se com a bola no teto do carro",
      "Execute um salto para lançar a bola",
      "Imediatamente direcione o flip para o ângulo desejado",
      "A bola seguirá a direção e força do flip",
    ],
    tips: [
      "Front Flick: analógico para frente no flip",
      "45° Flick: analógico diagonal",
      "Musty Flick: flip traseiro + correção rápida",
      "Quanto mais velocidade, mais força no flick",
    ],
    common_errors: [
      "Timing do salto incorreto",
      "Bola muito para frente ou atrás",
      "Velocidade insuficiente no momento do flick",
    ],
  },
];

function MechanicCard({ mechanic, isOpen, onToggle }: { mechanic: typeof basicMechanics[0], isOpen: boolean, onToggle: () => void }) {
  const diff = DIFFICULTY[mechanic.difficulty as keyof typeof DIFFICULTY];

  return (
    <div style={{
      background: "#0d1220",
      border: `1px solid ${isOpen ? mechanic.color + "40" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 16,
      overflow: "hidden",
      transition: "border-color 0.3s",
    }}>
      {/* Header */}
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: "20px 24px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          textAlign: "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 46,
            height: 46,
            borderRadius: 10,
            background: `${mechanic.color}18`,
            border: `1px solid ${mechanic.color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <Zap size={20} color={mechanic.color} />
          </div>
          <div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontWeight: 700,
              color: "#e8eaf0",
              letterSpacing: "0.03em",
              marginBottom: 4,
            }}>
              {mechanic.name}
            </div>
            <div style={{ fontSize: 12, color: "#7a8aaa" }}>{mechanic.tagline}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: `${diff.color}18`,
            border: `1px solid ${diff.color}30`,
            borderRadius: 6,
            padding: "4px 10px",
          }}>
            <div style={{ display: "flex", gap: 2 }}>
              {Array.from({ length: diff.stars }).map((_, i) => (
                <Star key={i} size={10} color={diff.color} fill={diff.color} />
              ))}
            </div>
            <span style={{ fontSize: 11, color: diff.color, fontFamily: "var(--font-mono)" }}>{diff.label}</span>
          </div>
          <ChevronRight
            size={18}
            color="#7a8aaa"
            style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.3s" }}
          />
        </div>
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${mechanic.color}15` }}>
          <div style={{ paddingTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="rl-grid-cols-1">
            {/* Left */}
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: mechanic.color,
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}>O QUE É</div>
                <p style={{ color: "#9aa8c0", fontSize: 14, lineHeight: 1.7 }}>{mechanic.what}</p>
              </div>
              <div>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: mechanic.color,
                  letterSpacing: "0.1em",
                  marginBottom: 8,
                }}>QUANDO USAR</div>
                <p style={{ color: "#9aa8c0", fontSize: 14, lineHeight: 1.7 }}>{mechanic.when}</p>
              </div>
            </div>

            {/* Right */}
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: mechanic.color,
                  letterSpacing: "0.1em",
                  marginBottom: 12,
                }}>PASSO A PASSO</div>
                {mechanic.steps.map((step, i) => (
                  <div key={i} style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: 8,
                    alignItems: "flex-start",
                  }}>
                    <div style={{
                      minWidth: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: `${mechanic.color}20`,
                      border: `1px solid ${mechanic.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      color: mechanic.color,
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                    }}>
                      {i + 1}
                    </div>
                    <span style={{ color: "#9aa8c0", fontSize: 13, lineHeight: 1.5 }}>{step}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{
                  background: "rgba(0,255,136,0.05)",
                  border: "1px solid rgba(0,255,136,0.2)",
                  borderRadius: 8,
                  padding: 14,
                }}>
                  <div style={{ fontSize: 11, color: "#00ff88", fontFamily: "var(--font-mono)", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
                    <CheckCircle size={12} /> DICAS
                  </div>
                  {mechanic.tips.map((t, i) => (
                    <div key={i} style={{ fontSize: 12, color: "#9aa8c0", marginBottom: 4 }}>• {t}</div>
                  ))}
                </div>
                <div style={{
                  background: "rgba(255,51,102,0.05)",
                  border: "1px solid rgba(255,51,102,0.2)",
                  borderRadius: 8,
                  padding: 14,
                }}>
                  <div style={{ fontSize: 11, color: "#ff3366", fontFamily: "var(--font-mono)", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
                    <AlertTriangle size={12} /> ERROS
                  </div>
                  {mechanic.common_errors.map((e, i) => (
                    <div key={i} style={{ fontSize: 12, color: "#9aa8c0", marginBottom: 4 }}>• {e}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const advancedMechanics = [
  { id: "ceiling", name: "Ceiling Shot", difficulty: "expert", color: "#00d4ff", desc: "Acertar a bola vindo do teto da arena. Requer controle aéreo avançado e timing perfeito. Uma das mecânicas mais espetaculares do jogo.", steps: ["Suba pelo teto usando as paredes laterais", "Posicione-se no teto de cabeça para baixo", "Veja a bola pelo retrovisor (câmera)", "Calcule a trajetória e desça", "Chute no momento do contato"] },
  { id: "flip-reset", name: "Flip Reset", difficulty: "expert", color: "#8b3dff", desc: "Resetar o flip do carro ao tocar todos os 4 pneus na bola em pleno voo. Permite uma segunda jogada no ar — a mecânica mais difícil e mais impressionante do Rocket League.", steps: ["Execute um fast aerial", "Aproxime-se da bola pelo lado ou de baixo", "Toque a bola com todos os 4 pneus simultaneamente", "Você escuta um som de 'reset' — agora tem um novo flip", "Execute o flip para chutar a bola em direção ao gol"] },
  { id: "double-tap", name: "Double Tap", difficulty: "expert", color: "#ff6b00", desc: "Chutar a bola no teto e finalizar o rebote antes que o goleiro tenha tempo de reposicionar. Extremamente difícil de defender.", steps: ["Posicione-se em ângulo para atingir o teto", "Chute a bola com força para o teto", "Imediatamente voe para o rebote", "Calcule onde a bola vai descer", "Chute o rebote para o gol"] },
  { id: "wave-dash", name: "Wave Dash", difficulty: "hard", color: "#00ff88", desc: "Usar o dash de uma superficie para ganhar velocidade extra sem usar boost. Combina salto com flip e aterrissagem simultânea para criar burst de velocidade.", steps: ["Salte próximo ao chão", "Imediatamente faça um flip frontal", "Aterrisse no momento do flip (não depois)", "Os 4 pneus tocam o chão durante o flip", "Ganhe velocidade extra sem boost"] },
  { id: "speed-flip", name: "Speed Flip", difficulty: "hard", color: "#ffcc00", desc: "A versão mais rápida do kickoff e de aceleração geral. Combina flip diagonal com air roll para atingir a velocidade máxima mais rapidamente que o flip normal.", steps: ["Pressione Jump", "Flip diagonal (frente-direita ou frente-esquerda)", "Imediatamente pressione Air Roll na direção oposta do flip", "O carro rotaciona e mantém velocidade máxima", "Sem perda de velocidade na aterrissagem"] },
  { id: "musty-flick", name: "Musty Flick", difficulty: "expert", color: "#ff3366", desc: "Inventado pelo Youtuber amustycow, é um flick acima do carro (backboard flip + air roll) que envia a bola para trás e para cima de forma imprevisível.", steps: ["Execute um dribble de chão estável", "Salte e faça flip traseiro", "Imediatamente air roll (geralmente direita)", "A bola é lançada para cima e para trás", "O adversário raramente espera"] },
  { id: "psycho", name: "Psycho", difficulty: "expert", color: "#8b3dff", desc: "Variação do air dribble onde você gira o carro 360° enquanto mantem contato com a bola. Extremamente difícil de executar mas quase impossível de ler.", steps: ["Inicie um air dribble", "Durante o air dribble, execute um air roll completo (360°)", "Mantenha a bola no topo do carro durante a rotação", "Escolha o momento para finalizar no final da rotação", "Alta dificuldade — requer centenas de horas de prática"] },
  { id: "breezi-flick", name: "Breezi Flick", difficulty: "expert", color: "#00d4ff", desc: "Flick criado pelo pro Breezi onde você chuta a bola lateralmente com o lado do carro, criando uma trajetória completamente inesperada.", steps: ["Dribble estável pelo chão", "Posicione a bola levemente ao lado do carro", "Salte e air roll na direção do flick", "A bola é empurrada lateralmente", "Difícil de defender por ser imprevisível"] },
];

export function Mechanics() {
  const [basicOpen, setBasicOpen] = useState<string | null>(null);
  const [interOpen, setInterOpen] = useState<string | null>(null);
  const [advTab, setAdvTab] = useState(0);

  return (
    <>
      {/* Basic Mechanics */}
      <section id="mechanics" style={{ padding: "100px 0", background: "#0a0f1e" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#8b3dff", letterSpacing: "0.15em", display: "block", marginBottom: 12 }}>
              03 — MECÂNICAS BÁSICAS
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#e8eaf0", letterSpacing: "-0.02em", marginBottom: 16 }}>
              PRIMEIROS PASSOS
            </h2>
            <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
              Mecânicas essenciais que todo jogador deve dominar antes de avançar.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {basicMechanics.map((m) => (
              <MechanicCard
                key={m.id}
                mechanic={m}
                isOpen={basicOpen === m.id}
                onToggle={() => setBasicOpen(basicOpen === m.id ? null : m.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Intermediate Mechanics */}
      <section style={{ padding: "100px 0", background: "#080b14" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#ff6b00", letterSpacing: "0.15em", display: "block", marginBottom: 12 }}>
              04 — MECÂNICAS INTERMEDIÁRIAS
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#e8eaf0", letterSpacing: "-0.02em", marginBottom: 16 }}>
              PRÓXIMO NÍVEL
            </h2>
            <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
              Mecânicas que separam jogadores comuns dos competitivos.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {intermediateMechanics.map((m) => (
              <MechanicCard
                key={m.id}
                mechanic={m}
                isOpen={interOpen === m.id}
                onToggle={() => setInterOpen(interOpen === m.id ? null : m.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Mechanics */}
      <section style={{ padding: "100px 0", background: "linear-gradient(180deg, #0a0f1e 0%, #080b14 100%)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#ff3366", letterSpacing: "0.15em", display: "block", marginBottom: 12 }}>
              05 — MECÂNICAS AVANÇADAS
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#e8eaf0", letterSpacing: "-0.02em", marginBottom: 16 }}>
              NÍVEL PRO
            </h2>
            <p style={{ color: "#7a8aaa", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
              As mecânicas mais difíceis e impressionantes do Rocket League.
            </p>
          </div>

          {/* Tab nav */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 40 }}>
            {advancedMechanics.map((m, i) => (
              <button
                key={m.id}
                onClick={() => setAdvTab(i)}
                style={{
                  background: advTab === i ? `${m.color}18` : "rgba(255,255,255,0.03)",
                  border: `1px solid ${advTab === i ? m.color : "rgba(255,255,255,0.08)"}`,
                  color: advTab === i ? m.color : "#7a8aaa",
                  borderRadius: 8,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.04em",
                  transition: "all 0.2s",
                }}
              >
                {m.name}
              </button>
            ))}
          </div>

          {/* Content */}
          {(() => {
            const m = advancedMechanics[advTab];
            return (
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
                background: "#0d1220",
                border: `1px solid ${m.color}25`,
                borderRadius: 20,
                padding: 40,
              }}
                className="rl-grid-cols-1"
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 4, height: 40, background: m.color, borderRadius: 4 }} />
                    <div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "#e8eaf0", letterSpacing: "0.02em" }}>
                        {m.name}
                      </h3>
                      <div style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        background: "rgba(255,51,102,0.1)",
                        border: "1px solid rgba(255,51,102,0.3)",
                        borderRadius: 4,
                        padding: "2px 8px",
                        marginTop: 4,
                      }}>
                        {Array.from({ length: 4 }).map((_, i) => (
                          <Star key={i} size={10} color="#ff3366" fill="#ff3366" />
                        ))}
                        <span style={{ fontSize: 10, color: "#ff3366", fontFamily: "var(--font-mono)" }}>EXPERT</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ color: "#9aa8c0", fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>{m.desc}</p>

                  {/* Visual placeholder */}
                  <div style={{
                    background: `${m.color}08`,
                    border: `1px solid ${m.color}20`,
                    borderRadius: 12,
                    padding: 24,
                    textAlign: "center",
                  }}>
                    <div style={{ fontSize: 48, marginBottom: 8 }}>
                      {m.id === "flip-reset" ? "🔄" : m.id === "ceiling" ? "🏗️" : m.id === "double-tap" ? "💥" : m.id === "speed-flip" ? "⚡" : m.id === "wave-dash" ? "🌊" : m.id === "musty-flick" ? "🪄" : m.id === "psycho" ? "🌀" : "🎯"}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: m.color }}>
                      ANIMAÇÃO DEMONSTRATIVA
                    </div>
                    <div style={{ fontSize: 12, color: "#7a8aaa", marginTop: 4 }}>
                      Veja os vídeos na seção de tutoriais
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: m.color, letterSpacing: "0.1em", marginBottom: 16 }}>
                    SEQUÊNCIA DE EXECUÇÃO
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {m.steps.map((step, i) => (
                      <div key={i} style={{
                        display: "flex",
                        gap: 12,
                        background: "rgba(255,255,255,0.03)",
                        border: `1px solid ${m.color}15`,
                        borderRadius: 10,
                        padding: "12px 16px",
                        alignItems: "flex-start",
                      }}>
                        <div style={{
                          minWidth: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: `${m.color}20`,
                          border: `1px solid ${m.color}50`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--font-mono)",
                          fontSize: 12,
                          color: m.color,
                          fontWeight: 700,
                        }}>
                          {i + 1}
                        </div>
                        <span style={{ color: "#9aa8c0", fontSize: 14, lineHeight: 1.5, paddingTop: 4 }}>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .rl-grid-cols-1 { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
