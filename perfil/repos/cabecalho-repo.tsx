import type { CSSProperties, ReactNode } from "react"
import { USUARIO } from "../conteudo"
import { Grade } from "../secoes/cabecalho"
import { Badge } from "../ui/badge"

export const TAMANHO_CABECALHO_REPO = { largura: 880, altura: 280 }

export type Repo = {
  repo: string
  nome: string
  tema: string
  frase: string
  descricao: string
  stack: string[]
  cor: string
}

// Cabeçalho do README de um repositório: o mesmo visual do perfil, com um quadro próprio à direita
export function CabecalhoRepo({ repo, quadro }: { repo: Repo; quadro: ReactNode }) {
  const cor = { color: repo.cor } as CSSProperties
  return (
    <div className="relative h-[280px] w-[880px] overflow-hidden rounded-xl border bg-background">
      <Grade altura={280} />
      <div className="absolute top-7 left-8 w-[470px]">
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full" style={{ backgroundColor: repo.cor }} />
          {USUARIO} / {repo.repo} · {repo.tema}
        </div>
        <h1 className="mt-3 text-[36px] leading-none font-bold tracking-tight">{repo.nome}</h1>
        <p className="mt-2 text-lg leading-snug font-medium" style={cor}>
          {repo.frase}
        </p>
        <p className="mt-2 text-[14px] leading-snug text-muted-foreground">{repo.descricao}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.stack.map((item) => (
            <Badge key={item} variant="secondary" className="font-mono text-[11px]">
              {item}
            </Badge>
          ))}
        </div>
      </div>
      <div className="absolute top-6 right-6 h-[232px] w-[340px] overflow-hidden rounded-lg border bg-card/70 p-4">
        {quadro}
      </div>
    </div>
  )
}
