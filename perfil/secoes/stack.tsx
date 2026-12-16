import { STACK } from "../conteudo"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

export const TAMANHO_STACK = { largura: 880, altura: 290 }

export function Stack() {
  return (
    <Card className="h-[290px] w-[880px] gap-4">
      <CardHeader>
        <CardTitle className="text-xl">No dia a dia</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {STACK.map(([grupo, itens]) => (
          <div key={grupo} className="grid grid-cols-[150px_1fr] items-center gap-3">
            <span className="font-mono text-[11px] tracking-widest text-primary uppercase">{grupo}</span>
            <div className="flex flex-wrap gap-1.5">
              {itens.map((item) => (
                <Badge key={item} variant="secondary" className="px-2.5 py-1 text-[12px]">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-1 text-xs text-muted-foreground">
          Programo com o Claude Code como apoio e reviso o código gerado com testes e conferência dos dados contra a
          fonte.
        </p>
      </CardContent>
    </Card>
  )
}
