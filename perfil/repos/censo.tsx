// censo-sql-rl: números do placar do README (acurácia de execução, IC de 95% de Wilson). Mudou lá, muda aqui.
import type { CSSProperties } from "react"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { Progress } from "../ui/progress"
import type { Repo } from "./cabecalho-repo"

export const CENSO: Repo = {
  repo: "censo-sql-rl",
  nome: "censo-sql-rl",
  tema: "IA · Text-to-SQL",
  frase: "Text-to-SQL em português com um modelo de 1,7B",
  descricao:
    "Perguntas sobre o Censo Escolar 2025 (INEP) viram consultas DuckDB. Qwen3-1.7B numa RTX 5070 de 12 GB: SFT com LoRA e GRPO com recompensa de execução.",
  stack: ["Python", "DuckDB", "PyTorch", "TRL", "PEFT", "sqlglot"],
  cor: "#38bdf8",
}

// pergunta e gabarito de verdade, do benchmark/teste.jsonl (C-005)
const PERGUNTA = "Quantas escolas públicas da zona rural estão funcionando no Maranhão?"
const GABARITO = [
  "SELECT count(*) FROM escola",
  "WHERE sg_uf = 'MA'",
  "  AND tp_dependencia IN (1, 2, 3)",
  "  AND tp_localizacao = 2",
  "  AND tp_situacao_funcionamento = 1",
]

export function QuadroCenso() {
  const atraso = (s: number) => ({ "--atraso": `${s}s` }) as CSSProperties
  return (
    <div className="flex h-full flex-col font-mono text-[11px]">
      <div className="text-[10px] tracking-widest text-muted-foreground uppercase">pergunta · teste C-005</div>
      <p className="surge mt-1 font-sans text-[13px] leading-snug text-foreground" style={atraso(0.2)}>
        {PERGUNTA}
      </p>
      <div className="mt-3 text-[10px] tracking-widest text-muted-foreground uppercase">gabarito · DuckDB</div>
      <div className="mt-1 leading-[15px]">
        {GABARITO.map((linha, i) => (
          <div key={linha} className="surge whitespace-pre" style={{ ...atraso(0.6 + i * 0.25), color: CENSO.cor }}>
            {linha}
          </div>
        ))}
      </div>
      <div className="surge mt-auto leading-[16px] text-muted-foreground" style={atraso(2)}>
        <div>▸ o SQL do modelo roda isolado, só leitura</div>
        <div>
          <span className="text-primary">✓</span> acerto = mesmo resultado do gabarito
          <span className="pisca ml-0.5 text-foreground">▌</span>
        </div>
      </div>
    </div>
  )
}

type Nota = { valor: number; ic?: [number, number] }
type Modelo = { nome: string; novo: Nota; categorias: Nota; destaque?: boolean; empate?: boolean }

const MODELOS: Modelo[] = [
  { nome: "Qwen3-1.7B, sem treino", novo: { valor: 3.1 }, categorias: { valor: 9.4 } },
  { nome: "SFT v1: só templates", novo: { valor: 6.9 }, categorias: { valor: 46.8 } },
  {
    nome: "SFT v2: templates + perguntas novas",
    novo: { valor: 45.5, ic: [39.8, 51.3] },
    categorias: { valor: 68.1, ic: [61.9, 73.7] },
    destaque: true,
  },
  {
    nome: "SFT v2 + GRPO",
    novo: { valor: 44.8, ic: [39.2, 50.6] },
    categorias: { valor: 69.4, ic: [63.2, 74.9] },
    empate: true,
  },
]

export const TAMANHO_PLACAR_CENSO = { largura: 880, altura: 380 }

export function PlacarCenso() {
  return (
    <Card className="h-[380px] w-[880px] gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Placar: acurácia de execução</CardTitle>
        <CardDescription>
          Conta acerto quando a consulta do modelo devolve o mesmo resultado do gabarito. Consulta gulosa, IC de 95%
          (Wilson).
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-5">
        <Coluna titulo="Teste novo" subtitulo="288 perguntas fora dos templates" chave="novo" atraso={0} />
        <Coluna titulo="Teste das 10 categorias" subtitulo="235 perguntas" chave="categorias" atraso={0.6} />
      </CardContent>
      <CardFooter className="mt-auto flex-col items-start gap-1 font-mono text-xs text-muted-foreground">
        <span>GRPO vs SFT v2: sem diferença (McNemar p = 0,81 e 0,51). O ganho veio dos dados, não do RL.</span>
        <span>O teste novo tem o estilo dos agentes que escreveram o treino: não mede perguntas de gente real.</span>
      </CardFooter>
    </Card>
  )
}

function Coluna({
  titulo,
  subtitulo,
  chave,
  atraso,
}: { titulo: string; subtitulo: string; chave: "novo" | "categorias"; atraso: number }) {
  return (
    <div className="rounded-lg border bg-background/60 p-4">
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-semibold">{titulo}</span>
        <span className="font-mono text-xs text-muted-foreground">{subtitulo}</span>
      </div>
      <div className="flex flex-col gap-2.5">
        {MODELOS.map((modelo, i) => (
          <Linha key={modelo.nome} modelo={modelo} nota={modelo[chave]} atraso={atraso + i * 0.2} />
        ))}
      </div>
    </div>
  )
}

const virgula = (n: number) => n.toFixed(1).replace(".", ",")

function Linha({ modelo, nota, atraso }: { modelo: Modelo; nota: Nota; atraso: number }) {
  const cor = modelo.destaque || modelo.empate ? CENSO.cor : "#64748b"
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs">
        <span className={modelo.destaque ? "font-semibold text-foreground" : "text-foreground/85"}>
          {modelo.nome}
          {modelo.empate && (
            <Badge variant="outline" className="ml-1.5 border-perco/50 px-1.5 py-0 text-[10px] text-perco">
              empate
            </Badge>
          )}
        </span>
        <span className="font-mono tabular-nums">
          {virgula(nota.valor)}%
          {nota.ic && (
            <span className="ml-1 text-[10px] text-muted-foreground">
              IC {virgula(nota.ic[0])}–{virgula(nota.ic[1])}
            </span>
          )}
        </span>
      </div>
      <div className="relative">
        <Progress
          value={nota.valor}
          className="h-2 bg-muted"
          indicatorClassName="cresce bg-(--cor)"
          style={{ "--atraso": `${atraso}s`, "--cor": cor } as CSSProperties}
        />
        {nota.ic && (
          <div
            className="absolute -top-[4px] h-[16px] border-x-2 border-foreground bg-foreground/15"
            style={{ left: `${nota.ic[0]}%`, width: `${nota.ic[1] - nota.ic[0]}%` }}
          />
        )}
      </div>
    </div>
  )
}
