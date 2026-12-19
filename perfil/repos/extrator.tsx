// extrator-editais: esteira de triagem. O schema é o de servidor/extracao.py; as tentativas (10/30/90 s), as de servidor/tarefas.py.
import type { CSSProperties } from "react"
import { FONTE, Moldura, type Tema } from "./tema"

const TEMA: Tema = {
  fundo: "#0c1a1d",
  texto: "#e4f0ee",
  card: "#11252a",
  acento: "#9bd33a",
  acentoTexto: "#0c1a1d",
  apagado: "#17323a",
  apagadoTexto: "#7fa3a8",
  borda: "#22434b",
  secundario: "#17323a",
  secundarioTexto: "#cfe6e2",
  contorno: "#356670",
  fonte: FONTE.sans,
}
const AMBAR = "#f2a33a"

export const TITULO_EXTRATOR = "Extrator de editais: PDF de concurso vira JSON pesquisável por uma fila assíncrona"

const ESTACOES = [
  { rotulo: "POST /editais", nota: "PDF ≤ 10 MB" },
  { rotulo: "202 + id", nota: "responde na hora" },
  { rotulo: "Redis · RQ", nota: "retry 10 · 30 · 90 s" },
  { rotulo: "worker", nota: "pypdf + Claude" },
  { rotulo: "Pydantic", nota: "campo ausente = null" },
  { rotulo: "PostgreSQL", nota: "cargo · UF · salário" },
]

export function CabecalhoExtrator() {
  return (
    <Moldura tema={TEMA} largura={880} altura={280}>
      <div className="absolute top-6 left-8 w-[450px]">
        <div className="font-mono text-[11px] text-muted-foreground">
          <span className="text-primary">$</span> curl -F pdf=@edital.pdf /editais
        </div>
        <h1 className="mt-2.5 text-[36px] leading-none font-bold tracking-tight">Extrator de editais</h1>
        <p className="mt-2 text-[16px] leading-snug text-foreground/90">
          O PDF do concurso entra; órgão, banca, datas, taxa e, para cada cargo, vagas e salário saem em JSON
          pesquisável.
        </p>
        <p className="mt-2 font-mono text-[11.5px] leading-snug text-foreground/70">
          JWT com escopos · idempotência pelo hash · RQ em vez de Celery
        </p>
      </div>
      <Schema />
      <Esteira />
    </Moldura>
  )
}

function Schema() {
  const k = (texto: string) => <span style={{ color: "#7fd4c4" }}>{texto}</span>
  const nulo = <span style={{ color: AMBAR }}> | None</span>
  return (
    <div className="absolute top-5 right-6 w-[330px] rounded-md border bg-card px-3.5 py-2.5 font-mono text-[11px] leading-[16px]">
      <div className="mb-1 text-right text-[9.5px] text-muted-foreground">servidor/extracao.py</div>
      <div>
        <span className="text-primary">class</span> EditalExtraido(BaseModel):
      </div>
      <div className="pl-4">
        <div>{k("orgao")}: str</div>
        <div>{k("banca")}: str{nulo}</div>
        <div>{k("uf")}: str{nulo}</div>
        <div>{k("taxa_inscricao")}: float{nulo}</div>
        <div>{k("data_prova")}: date{nulo}</div>
        <div>{k("cargos")}: list[CargoExtraido]</div>
      </div>
    </div>
  )
}

// trilho com estações; um traço corre de PDF até o banco
function Esteira() {
  const passo = 132
  return (
    <div className="absolute right-8 bottom-6 left-8 h-[62px]">
      <svg className="absolute inset-x-0 top-[9px]" width="816" height="4" aria-hidden="true">
        <line x1="60" y1="2" x2="706" y2="2" stroke="#22434b" strokeWidth="3" />
        <line
          x1="60"
          y1="2"
          x2="706"
          y2="2"
          stroke="#9bd33a"
          strokeWidth="3"
          strokeDasharray="18 120"
          className="flui"
        />
      </svg>
      {ESTACOES.map((estacao, i) => (
        <div
          key={estacao.rotulo}
          className="surge absolute top-0 flex w-[120px] flex-col items-center text-center"
          style={{ left: i * passo + (i === ESTACOES.length - 1 ? -14 : 0), "--atraso": `${0.2 + i * 0.2}s` } as CSSProperties}
        >
          <span
            className="size-[20px] rounded-full border-[3px] bg-background"
            style={{ borderColor: i === 2 ? AMBAR : "#9bd33a" }}
          />
          <span className="mt-1 font-mono text-[11px] font-semibold" style={{ fontFamily: FONTE.mono }}>
            {estacao.rotulo}
          </span>
          <span className="text-[10.5px] leading-tight text-foreground/65">{estacao.nota}</span>
        </div>
      ))}
    </div>
  )
}
