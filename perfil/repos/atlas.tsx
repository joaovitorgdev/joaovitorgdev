// atlas-escolar-demo: prancha de atlas impresso. Só a geografia é real (47 regionais); os dados do repositório são fictícios.
import type { CSSProperties } from "react"
import { FONTE, Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#eef1e6",
  texto: "#173126",
  card: "#f7f8f1",
  acento: "#b8501f",
  acentoTexto: "#fffaf3",
  apagado: "#dfe5d4",
  apagadoTexto: "#58705f",
  borda: "#bfcbb2",
  secundario: "#e3eadb",
  secundarioTexto: "#2f5a43",
  fonte: FONTE.serif,
}
const RIO = "#2f6fa8"

export const TITULO_ATLAS = "Atlas Escolar: planilhas viram SQLite e um painel com mapa 2D/3D das 47 regionais de MG"

// curvas de nível: elipses deformadas concêntricas
const CURVAS = Array.from({ length: 7 }, (_, i) => {
  const r = 30 + i * 26
  return `M${640 - r} 150 C ${640 - r} ${150 - r * 0.8}, ${640 + r * 1.1} ${150 - r * 0.7}, ${640 + r} 150 S ${640 - r * 0.6} ${150 + r * 0.9}, ${640 - r} 150 Z`
})

export function CabecalhoAtlas() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <svg className="absolute inset-0" width="880" height="280" aria-hidden="true">
        <defs>
          <pattern id="reticula" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M44 0H0V44" fill="none" stroke="#d3dcc6" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="880" height="280" fill="url(#reticula)" />
        {CURVAS.map((d, i) => (
          <path key={d} d={d} fill="none" stroke={i % 3 === 2 ? "#9fb38d" : "#c3cfb4"} strokeWidth={i % 3 === 2 ? 1.2 : 0.8} />
        ))}
        <path d="M480 280 C 540 230, 600 250, 660 200 S 780 150, 880 170" fill="none" stroke={RIO} strokeWidth="1.6" opacity="0.55" />
      </svg>
      <div className="absolute top-4 bottom-4 left-4 w-[470px] border-r border-dashed border-foreground/20" />
      <div className="absolute top-7 left-9 w-[430px]">
        <div className="text-[11px] tracking-[0.4em] text-muted-foreground uppercase">Prancha I · Minas Gerais</div>
        <h1 className="mt-2 text-[42px] leading-none font-bold tracking-tight">Atlas Escolar</h1>
        <p className="mt-1 text-[13px] tracking-[0.2em] text-primary uppercase">demo com dados fictícios</p>
        <p className="mt-3 font-sans text-[14.5px] leading-snug text-foreground/85">
          Planilhas de Wi-Fi e de parque tecnológico viram um banco SQLite e um painel estático com mapa 2D/3D das 47
          regionais de ensino de MG. Só a biblioteca padrão do Python, sem servidor de aplicação.
        </p>
        <div className="mt-3 flex gap-4 font-mono text-[11px] text-muted-foreground">
          <span>zipfile + xml.etree</span>
          <span>SQLite</span>
          <span>ECharts</span>
          <span>GitHub Pages</span>
        </div>
      </div>
      <Camadas />
      <RosaDosVentos />
    </Moldura>
  )
}

// três planos empilhados: o que entra, o banco e o mapa
function Camadas() {
  const planos = [
    { rotulo: "planilhas .xlsx", cor: "#f7f8f1", texto: "#173126" },
    { rotulo: "infra.db · SQLite", cor: "#e3eadb", texto: "#2f5a43" },
    { rotulo: "mapa 2D/3D · 47 regionais", cor: "#b8501f", texto: "#fffaf3" },
  ]
  return (
    <div className="absolute top-[24px] right-[96px] h-[190px] w-[250px]">
      {planos.map((plano, i) => (
        <div
          key={plano.rotulo}
          className="surge absolute left-0 h-[70px] w-[230px]"
          style={{ bottom: i * 52, "--atraso": `${0.3 + i * 0.4}s` } as CSSProperties}
        >
          <div
            className="relative size-full border border-foreground/30 shadow-[0_6px_0_rgba(23,49,38,0.12)]"
            style={{ backgroundColor: plano.cor, transform: "skewX(-24deg)" }}
          >
            <span
              className="absolute bottom-2 left-6 inline-block font-mono text-[12.5px] font-semibold"
              style={{ color: plano.texto, transform: "skewX(24deg)" }}
            >
              {plano.rotulo}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function RosaDosVentos() {
  return (
    <svg className="absolute right-6 bottom-5" width="62" height="62" viewBox="-31 -31 62 62" aria-hidden="true">
      <circle r="22" fill="none" stroke="#58705f" strokeWidth="0.8" />
      <path d="M0 -28 L5 0 L0 28 L-5 0 Z" fill="#173126" />
      <path d="M-28 0 L0 5 L28 0 L0 -5 Z" fill="#9fb38d" />
      <text y="-21" textAnchor="middle" fontSize="7" fill="#eef1e6" fontFamily="Georgia, serif" fontWeight="bold">
        N
      </text>
    </svg>
  )
}
