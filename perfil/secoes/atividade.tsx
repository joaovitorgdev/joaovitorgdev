import type { CSSProperties } from "react"
import type { Dados } from "../dados"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Separator } from "../ui/separator"

export const TAMANHO_ATIVIDADE = { largura: 880, altura: 470 }

const GRAFICO = { largura: 816, altura: 130, base: 20 }

export function Atividade({ dados }: { dados: Dados }) {
  const data = new Date(dados.geradoEm).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })
  const numeros = [
    [dados.contribuicoesAno, "contribuições", "no último ano"],
    [dados.commitsAno, "commits", "no último ano"],
    [dados.diasAtivos, "dias ativos", "de 365"],
    [dados.maiorSequencia, "maior sequência", "dias seguidos"],
  ] as const
  return (
    <Card className="h-[470px] w-[880px] gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Atividade</CardTitle>
        <CardDescription>
          Gerado em {data} por um GitHub Action que roda todo dia, só com dados públicos.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid grid-cols-4 gap-3">
          {numeros.map(([valor, rotulo, detalhe]) => (
            <div key={rotulo} className="rounded-lg border bg-background/60 px-4 py-3">
              <div className="font-mono text-3xl font-semibold tabular-nums">{valor.toLocaleString("pt-BR")}</div>
              <div className="mt-1 text-xs font-medium text-primary">{rotulo}</div>
              <div className="text-[11px] text-muted-foreground">{detalhe}</div>
            </div>
          ))}
        </div>
        <Sinal dados={dados} />
        <Separator />
        <Linguagens dados={dados} />
      </CardContent>
    </Card>
  )
}

// contribuições por semana como um sinal: área preenchida e a linha desenhando da esquerda para a direita
function Sinal({ dados }: { dados: Dados }) {
  const { largura, altura, base } = GRAFICO
  const maximo = Math.max(1, ...dados.semanas)
  const passo = largura / Math.max(1, dados.semanas.length - 1)
  const util = altura - base - 8
  const pontos = dados.semanas.map((v, i) => [i * passo, altura - base - (v / maximo) * util] as const)
  const linha = pontos.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  const area = `${linha} L${largura} ${altura - base} L0 ${altura - base} Z`
  const comprimento = Math.round(pontos.reduce((s, [x, y], i) => (i ? s + Math.hypot(x - pontos[i - 1][0], y - pontos[i - 1][1]) : 0), 0))
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>contribuições por semana</span>
        <span>pico: {maximo} numa semana</span>
      </div>
      <svg width={largura} height={altura} aria-hidden="true">
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2dd4bf" stopOpacity=".35" />
            <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#area)" />
        <path
          d={linha}
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="2"
          strokeLinejoin="round"
          className="desenha"
          style={{ "--comprimento": comprimento } as CSSProperties}
        />
        <line x1="0" y1={altura - base} x2={largura} y2={altura - base} stroke="#1e2b45" />
        {dados.meses.map((m) => (
          <text key={`${m.indice}-${m.nome}`} x={m.indice * passo} y={altura - 4} fill="#8a9bb5" fontSize="10" fontFamily="monospace">
            {m.nome}
          </text>
        ))}
      </svg>
    </div>
  )
}

function Linguagens({ dados }: { dados: Dados }) {
  return (
    <div>
      <div className="mb-2 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>linguagens nos repositórios públicos</span>
        <span>por tamanho do código</span>
      </div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
        {dados.linguagens.map((l) => (
          <div key={l.nome} className="h-full" style={{ width: `${l.pct}%`, background: l.cor }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
        {dados.linguagens.map((l) => (
          <span key={l.nome} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: l.cor }} />
            {l.nome}
            <span className="font-mono text-muted-foreground">{l.pct.toFixed(1).replace(".", ",")}%</span>
          </span>
        ))}
      </div>
    </div>
  )
}
