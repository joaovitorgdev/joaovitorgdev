// SVGs dos READMEs dos repositórios, com o mesmo pipeline do perfil.
//
//   npm run repos      grava em ../<repo>/.github/readme/ (os repositórios clonados ao lado deste)

import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { type Secao, compilarCss, paraSvg } from "../montar"
import { CabecalhoRepo, TAMANHO_CABECALHO_REPO } from "./cabecalho-repo"
import { CENSO, PlacarCenso, QuadroCenso, TAMANHO_PLACAR_CENSO } from "./censo"

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..")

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
