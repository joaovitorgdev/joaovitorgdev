// painel-escolas-fastapi: rede de regionais + a trava otimista (409). O teste das 8 threads está em testes/test_armazenamento.py.
import type { CSSProperties } from "react"
import { Badge } from "../ui/badge"
import { FONTE, Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#f6f8fb",
  texto: "#0f1b2d",
  card: "#ffffff",
  acento: "#05998b",
  acentoTexto: "#ffffff",
  apagado: "#eaeff5",
  apagadoTexto: "#56657a",
  borda: "#d3dbe6",
  secundario: "#e3f4f1",
  secundarioTexto: "#06564e",
  fonte: FONTE.sans,
}
const CONFLITO = "#9a3412"

export const TITULO_PAINEL = "Painel de Escolas: API FastAPI e painel com trava otimista (409 em conflito)"

export function CabecalhoPainel() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <div
        className="absolute -bottom-9 left-5 font-mono text-[150px] leading-none font-bold tracking-tighter text-transparent select-none"
        style={{ WebkitTextStroke: "1.5px #05998b40" }}
        aria-hidden="true"
      >
        409
      </div>
      <div className="absolute top-7 left-8 w-[430px]">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="rounded bg-primary px-1.5 py-0.5 font-semibold text-primary-foreground">API</span>
          FastAPI · SQLAlchemy 2 · Alembic · dados fictícios
        </div>
        <h1 className="mt-3 text-[34px] leading-none font-semibold tracking-tight">Painel de Escolas</h1>
        <p className="mt-2 text-[16px] leading-snug text-foreground/85">
          Parque tecnológico e conectividade de uma rede de escolas: mapa por regional, relatórios e documentos
          da equipe.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["PostgreSQL", "SQLite", "Pydantic", "Docker", "pytest", "CI"].map((item) => (
            <Badge key={item} variant="secondary" className="font-mono text-[11px]">
              {item}
            </Badge>
          ))}
        </div>
      </div>
      <Trava />
    </Moldura>
  )
}

// 8 threads salvam a mesma escola lida na rev 0: exatamente uma grava
function Trava() {
  const atraso = (s: number) => ({ "--atraso": `${s}s` }) as CSSProperties
  return (
    <div className="absolute top-6 right-6 h-[232px] w-[350px] rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-baseline justify-between">
        <span className="text-[14px] font-semibold">Trava otimista</span>
        <span className="font-mono text-[11px] text-foreground/70">8 threads · mesma escola · rev 0</span>
      </div>
      <div className="mt-2 rounded-md bg-muted px-2.5 py-1.5 font-mono text-[10.5px] leading-[15px] text-foreground/80">
        UPDATE escolas SET …, rev = rev + 1<br />
        WHERE id = :id AND rev = :rev_lido
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {Array.from({ length: 8 }, (_, i) => {
          const venceu = i === 0
          return (
            <div
              key={`thread-${i + 1}`}
              className="surge rounded-md border px-1.5 py-1 text-center font-mono text-[10px]"
              style={{
                ...atraso(0.3 + i * 0.12),
                borderColor: venceu ? "#05998b" : `${CONFLITO}66`,
                color: venceu ? "#05998b" : CONFLITO,
                backgroundColor: venceu ? "#e3f4f1" : "#fff4ec",
              }}
            >
              <div className="text-muted-foreground">t{i + 1}</div>
              <div className="font-semibold">{venceu ? "grava" : "409"}</div>
            </div>
          )
        })}
      </div>
      <p className="mt-2.5 text-[11.5px] leading-snug text-muted-foreground">
        Comparar e gravar num comando só: uma vence, as outras recebem <b style={{ color: CONFLITO }}>409 conflito</b>{" "}
        e a página recarrega em vez de apagar a edição alheia.
      </p>
    </div>
  )
}
