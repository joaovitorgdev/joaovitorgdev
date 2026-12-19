// conselho: plenário em vinho e ouro. Três membros (a configuração padrão), avaliação cruzada às cegas e o presidente.
// Sem placar: o repositório não mede nada sozinho.
import type { CSSProperties } from "react"
import { Badge } from "../ui/badge"
import { Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#1b1014",
  texto: "#f4eadf",
  card: "#25161b",
  acento: "#d6a54f",
  acentoTexto: "#1b1014",
  apagado: "#2f1d23",
  apagadoTexto: "#c9b2a3",
  borda: "#4a2d35",
  secundario: "#33212a",
  secundarioTexto: "#ecd9c3",
  contorno: "#6e4753",
  fonte: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
}
const OURO = "#d6a54f"

export const TITULO_CONSELHO = "conselho: modelos gratuitos respondem, avaliam uns aos outros às cegas e um presidente decide"

// assentos dos três membros num arco, e o presidente embaixo, no centro
const MEMBROS = [
  { letra: "A", x: 70, y: 96 },
  { letra: "B", x: 170, y: 46 },
  { letra: "C", x: 270, y: 96 },
]
const PRESIDENTE = { x: 170, y: 168 }

export function CabecalhoConselho() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <div className="absolute inset-x-0 top-0 h-1 bg-primary/70" />
      <Plenario />
      <div className="absolute top-8 right-10 w-[440px]">
        <div className="text-[11px] tracking-[0.35em] text-primary uppercase">sessão deliberativa · custo zero</div>
        <h1 className="mt-3 text-[50px] leading-none font-bold tracking-tight">conselho</h1>
        <p className="mt-2.5 text-[17px] leading-snug italic">
          Vários modelos respondem, julgam as respostas uns dos outros sem saber de quem são, e um presidente escreve a
          final.
        </p>
        <p className="mt-2 font-sans text-[13px] leading-snug text-muted-foreground">
          A ideia do llm-council de Karpathy, reimplementada do zero como biblioteca e CLI em Python, só com planos
          gratuitos (OpenRouter, Groq, Gemini).
        </p>
        <div className="mt-3.5 flex gap-1.5 font-mono">
          {["Python", "httpx", "OpenRouter", "CLI"].map((item) => (
            <Badge key={item} variant="outline" className="rounded-full border-primary/50 text-[11px] text-primary">
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </Moldura>
  )
}

function Plenario() {
  const atraso = (s: number) => ({ "--atraso": `${s}s` }) as CSSProperties
  const pares = MEMBROS.flatMap((a, i) => MEMBROS.slice(i + 1).map((b) => [a, b] as const))
  return (
    <div className="absolute top-6 left-7 h-[236px] w-[340px]">
      <svg width="340" height="200" aria-hidden="true">
        <path d="M30 120 A 140 104 0 0 1 310 120" fill="none" stroke="#4a2d35" strokeWidth="1" strokeDasharray="2 5" />
        {pares.map(([a, b]) => (
          <line key={a.letra + b.letra} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={OURO} strokeOpacity="0.55" strokeDasharray="4 4" />
        ))}
        {MEMBROS.map((m) => (
          <line key={`p-${m.letra}`} x1={m.x} y1={m.y} x2={PRESIDENTE.x} y2={PRESIDENTE.y} stroke="#8c6a5c" strokeWidth="1.2" />
        ))}
        {MEMBROS.map((m) => (
          <g key={m.letra}>
            <circle cx={m.x} cy={m.y} r="19" fill="#25161b" stroke={OURO} strokeWidth="1.6" />
            <text x={m.x} y={m.y + 6} textAnchor="middle" fontSize="17" fontFamily="Palatino Linotype, Georgia, serif" fill="#f4eadf">
              {m.letra}
            </text>
          </g>
        ))}
        <rect x={PRESIDENTE.x - 48} y={PRESIDENTE.y - 14} width="96" height="28" rx="4" fill={OURO} />
        <text x={PRESIDENTE.x} y={PRESIDENTE.y + 5} textAnchor="middle" fontSize="13" fontFamily="Palatino Linotype, Georgia, serif" fill="#1b1014">
          presidente
        </text>
      </svg>
      <div className="flex justify-between gap-2 font-sans text-[11.5px] text-muted-foreground">
        {["1 · cada um responde", "2 · ranking às cegas", "3 · o presidente redige"].map((etapa, i) => (
          <span key={etapa} className="surge whitespace-nowrap" style={atraso(0.3 + i * 0.35)}>
            {etapa}
          </span>
        ))}
      </div>
    </div>
  )
}
