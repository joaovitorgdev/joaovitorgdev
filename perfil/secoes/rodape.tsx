export const TAMANHO_RODAPE = { largura: 880, altura: 70 }

export function Rodape() {
  return (
    <div className="relative flex h-[70px] w-[880px] items-center justify-center overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 h-px bg-border">
        <div className="varre h-px w-[120px] bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
      <span className="relative rounded-full border bg-card px-4 py-1 font-mono text-xs text-muted-foreground">
        <span className="text-primary">exit 0</span> · obrigado pela visita
        <span className="pisca ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-primary" />
      </span>
    </div>
  )
}
