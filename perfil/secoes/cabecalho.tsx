import type { CSSProperties } from "react"
import { PERFIL, TRECHOS } from "../conteudo"
import { Badge } from "../ui/badge"
import { Separator } from "../ui/separator"

export const TAMANHO_CABECALHO = { largura: 880, altura: 340 }

const X_PASSA = [18, 150, 60, 168] // posição horizontal dos trechos legítimos
const X_SEGURA = [14, 136, 44] // barrados empilham na malha, cada um numa fileira
const FILEIRA = 26
const ALTURA_MALHA = 178 // onde a malha fica, a partir do topo da caixa
const TOPO_TRECHO = 30

export function Cabecalho() {
  return (
    <div className="relative h-[340px] w-[880px] overflow-hidden rounded-xl border bg-background">
      <Grade />
      <div className="absolute top-7 left-8 w-[500px]">
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-primary" />
          {PERFIL.local} · aberto a oportunidades
        </div>
        <h1 className="mt-3 text-[40px] leading-none font-bold tracking-tight">{PERFIL.nome}</h1>
        <p className="mt-2 text-lg font-medium text-primary">{PERFIL.cargo}</p>
        <p className="mt-1.5 text-[15px] leading-snug text-muted-foreground">{PERFIL.frase}</p>
        <Separator className="my-4" />
        <dl className="grid grid-cols-[72px_1fr] gap-y-1.5 text-sm">
          {PERFIL.ficha.map(([rotulo, valor]) => (
            <div key={rotulo} className="contents">
              <dt className="font-mono text-[11px] leading-5 tracking-widest text-primary uppercase">{rotulo}</dt>
              <dd className="text-foreground/90">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
      <CaixaMalha />
    </div>
  )
}

export function Grade({ altura = 340 }: { altura?: number }) {
  return (
    <svg className="absolute inset-0 opacity-40" width="880" height={altura} aria-hidden="true">
      <defs>
        <pattern id="grade" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0V22" fill="none" stroke="#15213a" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="880" height={altura} fill="url(#grade)" />
    </svg>
  )
}

// Trechos de um documento caem na malha: os legítimos atravessam, os maliciosos ficam presos
function CaixaMalha() {
  return (
    <div className="absolute top-6 right-6 h-[292px] w-[300px] overflow-hidden rounded-lg border bg-card/70">
      <div className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        documento público
      </div>
      {TRECHOS.map((trecho, i) => {
        const ordem = TRECHOS.slice(0, i).filter((t) => t.malicioso === trecho.malicioso).length
        const pare = ALTURA_MALHA - TOPO_TRECHO - 22 - ordem * FILEIRA
        return (
        <span
          key={trecho.texto}
          className={
            trecho.malicioso
              ? "segura absolute rounded-md border border-pego/50 bg-pego/15 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-pego"
              : "passa absolute rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-foreground/80"
          }
          style={
            {
              left: trecho.malicioso ? X_SEGURA[ordem] : X_PASSA[ordem],
              top: TOPO_TRECHO,
              "--atraso": `-${i * 0.9}s`, // negativo: já em movimento quando a imagem abre
              "--dur": "6.3s",
              "--pare": `${pare}px`,
            } as CSSProperties
          }
        >
          {trecho.texto}
        </span>
        )
      })}
      <Rede />
      <div className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        segue para o agente
      </div>
      <div className="absolute right-3 bottom-2 flex gap-1.5">
        <Badge variant="outline" className="border-primary/40 font-mono text-[10px] text-primary">
          passa
        </Badge>
        <Badge variant="outline" className="border-pego/50 font-mono text-[10px] text-pego">
          barrado
        </Badge>
      </div>
    </div>
  )
}

function Rede() {
  const largura = 300
  const passo = 12
  const pontos = Array.from({ length: largura / passo + 1 }, (_, i) => `${i * passo},${i % 2 ? 10 : 2}`).join(" ")
  return (
    <svg
      className="absolute left-0"
      style={{ top: ALTURA_MALHA - 6 }}
      width={largura}
      height="14"
      aria-hidden="true"
    >
      <line x1="0" y1="2" x2={largura} y2="2" stroke="#2dd4bf" strokeOpacity=".5" />
      <line x1="0" y1="10" x2={largura} y2="10" stroke="#2dd4bf" strokeOpacity=".5" />
      <polyline points={pontos} fill="none" stroke="#2dd4bf" strokeWidth="1.2" />
    </svg>
  )
}
