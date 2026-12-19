// pipeline-video-ia: ilha de edição. Trilhas e números (blocos de 90 s, -14 LUFS, 3840x2160) vêm do README.
import type { CSSProperties } from "react"
import { FONTE, Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#111215",
  texto: "#eef1f5",
  card: "#181a1f",
  acento: "#ff7a45",
  acentoTexto: "#111215",
  apagado: "#22252c",
  apagadoTexto: "#8b93a1",
  borda: "#2c3039",
  secundario: "#1f2a2e",
  secundarioTexto: "#7dd3e0",
  contorno: "#454b57",
  fonte: FONTE.condensada,
}
const CIANO = "#4cc9da"

export const TITULO_PIPELINE = "Pipeline de Vídeo com IA: roteiro em JSON vira vídeo narrado e legendado, sem editor"

export function CabecalhoPipeline() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <Cantoneiras />
      <div className="absolute top-8 left-10 w-[420px]">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-primary" />
          REC · 16:9 · pt-BR
        </div>
        <h1 className="mt-3 text-[40px] leading-none font-bold tracking-tight uppercase">Pipeline de Vídeo</h1>
        <p className="mt-2 text-[18px] leading-snug" style={{ color: CIANO }}>
          JSON entra, vídeo narrado e legendado sai.
        </p>
        <p className="mt-2 font-sans text-[13px] leading-snug text-muted-foreground">
          Narração neural, legenda palavra a palavra sincronizada com a fala, mapas de satélite com contornos do IBGE,
          mídia de licença livre e render para MP4, sem abrir um editor de vídeo.
        </p>
        <div className="mt-3.5 flex gap-x-4 font-mono text-[12px] text-foreground/75">
          {["edge-tts", "faster-whisper", "HyperFrames", "ffmpeg"].map((item) => (
            <span key={item}>
              <span className="text-primary">▸</span> {item}
            </span>
          ))}
        </div>
      </div>
      <Timeline />
    </Moldura>
  )
}

// cantoneiras de enquadramento, como no monitor de gravação
function Cantoneiras() {
  const canto = "absolute size-5 border-muted-foreground/50"
  return (
    <>
      <div className={`${canto} top-4 left-4 border-t-2 border-l-2`} />
      <div className={`${canto} top-4 right-4 border-t-2 border-r-2`} />
      <div className={`${canto} bottom-4 left-4 border-b-2 border-l-2`} />
      <div className={`${canto} right-4 bottom-4 border-r-2 border-b-2`} />
    </>
  )
}

const TRILHAS = [
  { nome: "V1", clipes: [["mapa 3840×2160", 0, 46, CIANO], ["foto CC BY", 47, 30, "#a9b4c4"], ["vídeo PD", 78, 22, "#a9b4c4"]] },
  { nome: "A1", clipes: [["narração edge-tts", 0, 100, "#ff7a45"]] },
  { nome: "LEG", clipes: [["palavra a palavra", 0, 100, "#e8c547"]] },
] as const
const PALAVRAS = ["cada", "palavra", "entra", "na", "hora", "da", "fala"]

function Timeline() {
  return (
    <div className="absolute top-6 right-7 h-[232px] w-[340px] rounded-md border bg-card p-3 font-mono">
      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>roteiro.json</span>
        <span>00:01:30:00 · bloco de 90 s</span>
      </div>
      <div className="mt-2 flex h-[74px] items-center justify-center gap-1 rounded bg-black/60 text-[15px] tracking-wide">
        {PALAVRAS.map((palavra, i) => (
          <span
            key={palavra}
            className="surge rounded px-0.5"
            style={
              {
                "--atraso": `${0.4 + i * 0.3}s`,
                color: i === 4 ? "#111215" : "#eef1f5",
                backgroundColor: i === 4 ? "#e8c547" : "transparent",
                fontFamily: FONTE.condensada,
              } as CSSProperties
            }
          >
            {palavra}
          </span>
        ))}
      </div>
      <div className="relative mt-2.5 flex flex-col gap-1.5">
        {TRILHAS.map((trilha) => (
          <div key={trilha.nome} className="flex items-center gap-2">
            <span className="w-7 text-[9.5px] text-muted-foreground">{trilha.nome}</span>
            <div className="relative h-[18px] flex-1 rounded-sm bg-muted">
              {trilha.clipes.map(([rotulo, inicio, largura, cor]) => (
                <div
                  key={rotulo}
                  className="absolute inset-y-0 truncate rounded-sm px-1 text-[9.5px] leading-[18px] text-black/85"
                  style={{ left: `${inicio}%`, width: `${largura}%`, backgroundColor: cor }}
                >
                  {rotulo}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div
          className="percorre absolute -top-1 -bottom-1 left-9 w-0.5 bg-primary shadow-[0_0_6px_#ff7a45]"
          style={{ "--ate": "282px", "--dur": "7s" } as CSSProperties}
        />
      </div>
      <div className="mt-2 flex justify-between text-[9.5px] text-muted-foreground">
        <span>vídeo: concat -c copy</span>
        <span>áudio: -14 LUFS</span>
        <span>final.mp4</span>
      </div>
    </div>
  )
}
