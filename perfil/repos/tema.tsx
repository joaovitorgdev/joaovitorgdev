import type { CSSProperties, ReactNode } from "react"
import { cn } from "../ui/utils"

// Paleta de um repositório: sobrescreve as variáveis do tema shadcn (estilo.css) só dentro da moldura
export type Tema = {
  fundo: string
  texto: string
  card: string
  acento: string
  acentoTexto: string
  apagado: string
  apagadoTexto: string
  borda: string
  secundario: string
  secundarioTexto: string
  fonte: string
  contorno?: string // borda externa; nos temas escuros, mais clara que o fundo do GitHub escuro
}

export const FONTE = {
  serif: 'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif',
  sans: '"Segoe UI", "Inter", "Helvetica Neue", Arial, sans-serif',
  mono: '"JetBrains Mono", "Cascadia Code", "Fira Code", Consolas, monospace',
  condensada: '"Bahnschrift", "Arial Narrow", "Roboto Condensed", "Helvetica Neue", sans-serif',
  mao: '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive',
}

export function variaveis(tema: Tema): CSSProperties {
  return {
    "--background": tema.fundo,
    "--foreground": tema.texto,
    "--card": tema.card,
    "--card-foreground": tema.texto,
    "--primary": tema.acento,
    "--primary-foreground": tema.acentoTexto,
    "--muted": tema.apagado,
    "--muted-foreground": tema.apagadoTexto,
    "--border": tema.borda,
    "--secondary": tema.secundario,
    "--secondary-foreground": tema.secundarioTexto,
    fontFamily: tema.fonte,
    color: tema.texto,
  } as CSSProperties
}

export function Moldura({
  tema,
  largura,
  altura,
  className,
  children,
}: { tema: Tema; largura: number; altura: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-xl border bg-background", className)}
      style={{ ...variaveis(tema), width: largura, height: altura, borderColor: tema.contorno }}
    >
      {children}
    </div>
  )
}
