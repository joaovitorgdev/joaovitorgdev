import type { CSSProperties } from "react"
import type { Projeto } from "../conteudo"
import type { Repo } from "../dados"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"

export const TAMANHO_PROJETO = { largura: 430, altura: 260 }

const DIA = 86_400_000

export function quando(isoCommit: string, isoAgora: string): string {
  const dias = Math.floor((Date.parse(isoAgora) - Date.parse(isoCommit)) / DIA)
  if (dias <= 0) return "commit hoje"
  if (dias === 1) return "commit ontem"
  if (dias < 60) return `commit há ${dias} dias`
  return `commit há ${Math.floor(dias / 30)} meses`
}

export function CardProjeto({ projeto, repo, agora }: { projeto: Projeto; repo?: Repo; agora: string }) {
  return (
    <Card
      className="relative h-[260px] w-[430px] gap-3 overflow-hidden py-5"
      style={{ "--cor": projeto.cor } as CSSProperties}
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--cor)]/25">
        <div className="varre h-full w-[120px] bg-gradient-to-r from-transparent via-[var(--cor)] to-transparent" />
      </div>
      <CardHeader className="gap-2 px-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-widest text-[var(--cor)] uppercase">{projeto.tema}</span>
          {repo?.ultimoCommit && (
            <Badge variant="outline" className="gap-1.5 font-mono text-[10px] text-muted-foreground">
              <span className="size-1.5 animate-pulse rounded-full bg-[var(--cor)]" />
              {quando(repo.ultimoCommit, agora)}
            </Badge>
          )}
        </div>
        <CardTitle className="text-2xl tracking-tight">{projeto.nome}</CardTitle>
      </CardHeader>
      <CardContent className="px-5">
        <p className="line-clamp-3 text-[13.5px] leading-snug text-muted-foreground">{projeto.descricao}</p>
        <p className="mt-2.5 font-mono text-xs text-foreground/90">
          <span className="text-[var(--cor)]">✓ </span>
          {projeto.prova}
        </p>
      </CardContent>
      <CardFooter className="mt-auto flex-wrap gap-1.5 px-5">
        {projeto.stack.map((item) => (
          <Badge key={item} variant="secondary" className="font-mono text-[10.5px]">
            {item}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  )
}
