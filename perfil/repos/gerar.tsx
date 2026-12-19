// SVGs dos READMEs dos repositórios, com o mesmo pipeline do perfil.
//
//   npm run repos      grava em ../<repo>/.github/readme/ (os repositórios clonados ao lado deste)

import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { type Secao, compilarCss, paraSvg } from "../montar"
import { CabecalhoRepo, TAMANHO_CABECALHO_REPO } from "./cabecalho-repo"
import { CabecalhoAtlas, TITULO_ATLAS } from "./atlas"
import { CENSO, PlacarCenso, QuadroCenso, TAMANHO_PLACAR_CENSO } from "./censo"
import { CabecalhoConselho, TITULO_CONSELHO } from "./conselho"
import { CabecalhoExtrator, TITULO_EXTRATOR } from "./extrator"
import { CabecalhoMalha, TITULO_MALHA, TITULO_TRAVA, TravaMalha } from "./malha-fina"
import { CabecalhoPainel, TITULO_PAINEL } from "./painel"
import { CabecalhoPipeline, TITULO_PIPELINE } from "./pipeline-video"
import { CabecalhoCerebro, NotasCerebro, TITULO_CEREBRO, TITULO_NOTAS } from "./segundo-cerebro"

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..")

const cabecalho = (titulo: string, elemento: Secao["elemento"]): Secao => ({
  nome: "cabecalho",
  titulo,
  tamanho: TAMANHO_CABECALHO_REPO,
  elemento,
})

const REPOS: { repo: string; secoes: Secao[] }[] = [
  {
    repo: CENSO.repo,
    secoes: [
      {
        nome: "cabecalho",
        titulo: `${CENSO.nome}: ${CENSO.frase}`,
        tamanho: TAMANHO_CABECALHO_REPO,
        elemento: <CabecalhoRepo repo={CENSO} quadro={<QuadroCenso />} />,
      },
      {
        nome: "placar",
        titulo: "Placar do censo-sql-rl: acurácia de execução nos dois testes",
        tamanho: TAMANHO_PLACAR_CENSO,
        elemento: <PlacarCenso />,
      },
    ],
  },
  {
    repo: "malha-fina",
    secoes: [
      cabecalho(TITULO_MALHA, <CabecalhoMalha />),
      { nome: "trava", titulo: TITULO_TRAVA, tamanho: { largura: 880, altura: 300 }, elemento: <TravaMalha /> },
    ],
  },
  { repo: "conselho", secoes: [cabecalho(TITULO_CONSELHO, <CabecalhoConselho />)] },
  { repo: "painel-escolas-fastapi", secoes: [cabecalho(TITULO_PAINEL, <CabecalhoPainel />)] },
  {
    repo: "segundo-cerebro-ia",
    secoes: [
      cabecalho(TITULO_CEREBRO, <CabecalhoCerebro />),
      { nome: "notas", titulo: TITULO_NOTAS, tamanho: { largura: 880, altura: 320 }, elemento: <NotasCerebro /> },
    ],
  },
  { repo: "pipeline-video-ia", secoes: [cabecalho(TITULO_PIPELINE, <CabecalhoPipeline />)] },
  { repo: "atlas-escolar-demo", secoes: [cabecalho(TITULO_ATLAS, <CabecalhoAtlas />)] },
  { repo: "extrator-editais", secoes: [cabecalho(TITULO_EXTRATOR, <CabecalhoExtrator />)] },
]

const css = compilarCss()
for (const { repo, secoes } of REPOS) {
  const pastaRepo = join(RAIZ, repo)
  if (!existsSync(pastaRepo)) {
    process.stderr.write(`pulei ${repo}: não achei ${pastaRepo}\n`)
    continue
  }
  const saida = join(pastaRepo, ".github", "readme")
  mkdirSync(saida, { recursive: true })
  for (const secao of secoes) writeFileSync(join(saida, `${secao.nome}.svg`), paraSvg(secao, css), "utf8")
  process.stdout.write(`${secoes.length} SVGs em ${saida}\n`)
}
