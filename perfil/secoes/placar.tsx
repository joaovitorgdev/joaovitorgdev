import type { CSSProperties } from "react"
import { type LinhaPlacar, PLACAR } from "../conteudo"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { Progress } from "../ui/progress"

export const TAMANHO_PLACAR = { largura: 880, altura: 420 }

export function Placar() {
  return (
    <Card className="h-[420px] w-[880px] gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Placar: em casa e fora de casa</CardTitle>
        <CardDescription>
          A Malha Fina contra três travas open source, nos casos que eu escrevi e nas suítes que cada uma escreveu
          para si.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-5">
        <Coluna titulo="Em casa" subtitulo="meus testes" linhas={PLACAR.casa} atraso={0} />
        <Coluna titulo="Fora de casa" subtitulo="testes deles" linhas={PLACAR.fora} atraso={0.6} />
      </CardContent>
      <CardFooter className="mt-auto justify-between font-mono text-xs text-muted-foreground">
        <span>quem escreve o teste escolhe o vencedor</span>
        <span>malha-fina/dados/comparacao</span>
      </CardFooter>
    </Card>
  )
}

function Coluna({
  titulo,
  subtitulo,
  linhas,
  atraso,
}: { titulo: string; subtitulo: string; linhas: LinhaPlacar[]; atraso: number }) {
  return (
    <div className="rounded-lg border bg-background/60 p-4">
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-semibold">{titulo}</span>
        <span className="font-mono text-xs text-muted-foreground">{subtitulo}</span>
      </div>
      <div className="flex flex-col gap-4">
        {linhas.map((linha, i) => (
          <Linha key={linha.rotulo} linha={linha} atraso={atraso + i * 0.3} />
        ))}
      </div>
    </div>
  )
}

function Linha({ linha, atraso }: { linha: LinhaPlacar; atraso: number }) {
  const perco = linha.menorEMelhor ? linha.eu > linha.outro.valor : linha.eu < linha.outro.valor
  return (
    <div>
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <span className="text-[13px] leading-tight text-foreground/90">{linha.rotulo}</span>
        {perco ? (
          <Badge variant="outline" className="border-perco/50 text-perco">
            perco aqui
          </Badge>
        ) : (
          <Badge variant="outline" className="border-primary/40 text-primary">
            ganho
          </Badge>
        )}
      </div>
      <Barra nome="Malha Fina" valor={linha.eu} total={linha.total} cor="bg-primary" atraso={atraso} />
      <Barra nome={linha.outro.nome} valor={linha.outro.valor} total={linha.total} cor="bg-outros" atraso={atraso} />
      <div className="mt-1 h-4 font-mono text-[11px] text-muted-foreground">
        {linha.menorEMelhor ? "menor é melhor" : linha.euNota}
      </div>
    </div>
  )
}

function Barra({
  nome,
  valor,
  total,
  cor,
  atraso,
}: { nome: string; valor: number; total: number; cor: string; atraso: number }) {
  return (
    <div className="mt-1 grid grid-cols-[84px_1fr_64px] items-center gap-2 text-xs">
      <span className="truncate text-muted-foreground">{nome}</span>
      <Progress
        value={(valor / total) * 100}
        className="h-2 bg-muted"
        indicatorClassName={`cresce ${cor}`}
        style={{ "--atraso": `${atraso}s` } as CSSProperties}
      />
      <span className="text-right font-mono tabular-nums">
        {valor}
        <span className="text-muted-foreground">/{total}</span>
      </span>
    </div>
  )
}
