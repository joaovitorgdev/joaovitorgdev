// segundo-cerebro-ia: caderno quadriculado com caneta azul e marca-texto. Números da seção "Em uso real" do README (05/12/2026).
import type { CSSProperties } from "react"
import { FONTE, Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#fbfaf4",
  texto: "#1d2b4f",
  card: "#fffef9",
  acento: "#2549b5",
  acentoTexto: "#ffffff",
  apagado: "#eef1f8",
  apagadoTexto: "#5a647c",
  borda: "#cdd5e5",
  secundario: "#fff1a6",
  secundarioTexto: "#3a3200",
  fonte: FONTE.sans,
}
const MARCA_TEXTO = "#ffe866"
const MARGEM = "#e7837a"

export const TITULO_CEREBRO = "Segundo Cérebro: memória de longo prazo para agentes de IA num cofre do Obsidian"
export const TITULO_NOTAS = "Notas no cofre em 05/12/2026: 775 aprendizados, 581 padrões, 438 decisões e 374 sessões"

function Quadriculado({ largura, altura }: { largura: number; altura: number }) {
  return (
    <svg className="absolute inset-0" width={largura} height={altura} aria-hidden="true">
      <defs>
        <pattern id="quadricula" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" fill="none" stroke="#dbe3f1" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={largura} height={altura} fill="url(#quadricula)" />
      <path d={`M58 0V${altura}`} stroke={MARGEM} strokeWidth="1.2" />
    </svg>
  )
}

export function CabecalhoCerebro() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <Quadriculado largura={880} altura={280} />
      <div className="absolute top-6 left-[76px] w-[420px]">
        <div className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">caderno de memória dos agentes</div>
        <h1 className="mt-2 text-[40px] leading-[1.05] text-primary" style={{ fontFamily: FONTE.mao }}>
          Segundo Cérebro
        </h1>
        <p className="mt-2 text-[16px] leading-snug">
          Memória de longo prazo para o <b>Claude Code</b> e o <b>Codex</b>, guardada num cofre do{" "}
          <span className="px-1" style={{ backgroundColor: MARCA_TEXTO }}>
            Obsidian
          </span>
          .
        </p>
        <p className="mt-2 text-[13.5px] leading-snug text-foreground/70">
          Três hooks: antes de cada pedido busca as notas certas de todos os projetos; ao fim de cada entrega, registra
          o que é reutilizável. Python puro, um arquivo, zero dependências.
        </p>
        <div className="mt-3 flex gap-2 font-mono text-[11px]">
          {["SessionStart", "UserPromptSubmit", "Stop"].map((hook, i) => (
            <span
              key={hook}
              className="bg-secondary px-2 py-1 text-secondary-foreground shadow-[1px_2px_0_#e6d77a]"
              style={{ rotate: `${[-1.5, 1, -0.5][i]}deg` }}
            >
              {hook}
            </span>
          ))}
        </div>
      </div>
      <Grafo />
    </Moldura>
  )
}

// notas ligadas por [[wikilinks]], escritas à caneta; as ligações se desenham uma vez
// centro de cada nota; o rótulo tem fundo de papel, então a linha some por baixo dele e parece encostar na borda
const NOTAS = [
  { id: "decisao", rotulo: "[[decisão]]", x: 82, y: 50 },
  { id: "padrao", rotulo: "[[padrão]]", x: 250, y: 44 },
  { id: "aprendizado", rotulo: "[[aprendizado]]", x: 200, y: 122 },
  { id: "sessao", rotulo: "[[sessão]]", x: 72, y: 166 },
  { id: "projeto", rotulo: "[[outro projeto]]", x: 228, y: 186 },
]
const LIGACOES: [string, string, number][] = [
  ["decisao", "padrao", -18],
  ["decisao", "aprendizado", 14],
  ["padrao", "aprendizado", 12],
  ["sessao", "aprendizado", -10],
  ["aprendizado", "projeto", 10],
  ["sessao", "decisao", -16],
]

function curva([de, para, bojo]: [string, string, number]): string {
  const a = NOTAS.find((n) => n.id === de)
  const b = NOTAS.find((n) => n.id === para)
  if (!a || !b) throw new Error(`ligação sem nota: ${de} -> ${para}`)
  const mx = (a.x + b.x) / 2 - (b.y - a.y) * (bojo / 100)
  const my = (a.y + b.y) / 2 + (b.x - a.x) * (bojo / 100)
  return `M${a.x} ${a.y} Q ${mx} ${my}, ${b.x} ${b.y}`
}

function Grafo() {
  return (
    <div className="absolute top-8 right-6 h-[226px] w-[330px] rotate-[1deg] border border-primary/20 bg-card shadow-[3px_3px_0_#dbe3f1]">
      <div className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-4deg] bg-secondary/80" />
      <svg className="absolute inset-0" width="330" height="240" aria-hidden="true">
        {LIGACOES.map((ligacao) => (
          <path
            key={ligacao.join("-")}
            d={curva(ligacao)}
            fill="none"
            stroke="#2549b5"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="desenha"
            style={{ "--comprimento": 260 } as CSSProperties}
          />
        ))}
      </svg>
      {NOTAS.map((nota) => (
        <span
          key={nota.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 bg-card px-1 text-[15px] leading-tight whitespace-nowrap text-primary"
          style={{ left: nota.x, top: nota.y, fontFamily: FONTE.mao }}
        >
          {nota.rotulo}
        </span>
      ))}
      <span className="absolute bottom-2 left-3 font-mono text-[10px] text-muted-foreground">busca TF-IDF, sem API paga</span>
    </div>
  )
}

const CONTAGEM = [
  { tipo: "Aprendizados", nota: "armadilha → causa → solução", valor: 775 },
  { tipo: "Padrões", nota: "reutilizáveis", valor: 581 },
  { tipo: "Decisões", nota: "com motivo", valor: 438 },
]
const MAIOR = 775

export function NotasCerebro() {
  return (
    <Moldura tema={TEMA} largura={880} altura={320}>
      <Quadriculado largura={880} altura={320} />
      <div className="absolute top-5 right-8 left-[76px]">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[26px] text-primary" style={{ fontFamily: FONTE.mao }}>
            Em uso real
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            contagem de 5 de dezembro de 2026 · ~6 semanas
          </span>
        </div>
        <div className="mt-2 flex flex-col gap-2.5">
          {CONTAGEM.map((linha, i) => (
            <div key={linha.tipo} className="grid grid-cols-[180px_1fr_60px] items-center gap-3">
              <div>
                <div className="text-[15px] font-semibold">{linha.tipo}</div>
                <div className="text-[11px] text-muted-foreground">{linha.nota}</div>
              </div>
              <div className="h-[18px]">
                <div
                  className="cresce h-full -skew-x-6 rounded-[3px] border-b-2 border-[#e0c63a]"
                  style={
                    {
                      width: `${(linha.valor / MAIOR) * 100}%`,
                      backgroundColor: MARCA_TEXTO,
                      "--atraso": `${0.2 + i * 0.25}s`,
                    } as CSSProperties
                  }
                />
              </div>
              <div className="text-right text-[22px] text-primary tabular-nums" style={{ fontFamily: FONTE.mao }}>
                {linha.valor}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11.5px] leading-snug text-muted-foreground">
          Notas atômicas de <b>374 sessões</b> em <b>27 projetos</b>. Ninguém escreve essas notas à mão: cada entrega do agente
          gera 1 nota de sessão e, em média, ~5 notas atômicas. Só 4 sessões vieram de importação inicial.
        </p>
      </div>
    </Moldura>
  )
}
