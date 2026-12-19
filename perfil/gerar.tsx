// Renderiza cada seção (React + shadcn/ui + Tailwind) como HTML estático e embrulha num SVG com foreignObject:
// o README do GitHub só aceita imagem, e o CSS (com as animações) vai junto, dentro do próprio arquivo.
//
//   npm run gerar      dados reais (GITHUB_TOKEN ou GH_TOKEN no ambiente)
//   npm run exemplo    dados inventados, só para ver o layout

import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { PROJETOS, USUARIO } from "./conteudo"
import { type Dados, coletar, dadosExemplo } from "./dados"
import { type Secao, compilarCss, paraSvg } from "./montar"
import { Atividade, TAMANHO_ATIVIDADE } from "./secoes/atividade"
import { Cabecalho, TAMANHO_CABECALHO } from "./secoes/cabecalho"
import { Placar, TAMANHO_PLACAR } from "./secoes/placar"
import { CardProjeto, TAMANHO_PROJETO } from "./secoes/projeto"
import { Rodape, TAMANHO_RODAPE } from "./secoes/rodape"
import { Stack, TAMANHO_STACK } from "./secoes/stack"

const PASTA = dirname(fileURLToPath(import.meta.url))
const SAIDA = join(PASTA, "svg")

function secoes(dados: Dados): Secao[] {
  return [
    { nome: "cabecalho", titulo: "João Vitor G Santos, desenvolvedor Python", tamanho: TAMANHO_CABECALHO, elemento: <Cabecalho /> },
    { nome: "placar", titulo: "Placar da Malha Fina em casa e fora de casa", tamanho: TAMANHO_PLACAR, elemento: <Placar /> },
    ...PROJETOS.map((p) => ({
      nome: `projeto-${p.repo}`,
      titulo: `${p.nome}: ${p.descricao}`,
      tamanho: TAMANHO_PROJETO,
      elemento: <CardProjeto projeto={p} repo={dados.repos[p.repo]} agora={dados.geradoEm} />,
    })),
    { nome: "atividade", titulo: "Atividade no GitHub no último ano", tamanho: TAMANHO_ATIVIDADE, elemento: <Atividade dados={dados} /> },
    { nome: "stack", titulo: "Tecnologias do dia a dia", tamanho: TAMANHO_STACK, elemento: <Stack /> },
    { nome: "rodape", titulo: "Obrigado pela visita", tamanho: TAMANHO_RODAPE, elemento: <Rodape /> },
  ]
}

async function main(): Promise<void> {
  const exemplo = process.argv.includes("--exemplo")
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN
  if (!exemplo && !token) throw new Error("Defina GITHUB_TOKEN (ou rode `npm run exemplo` para ver o layout).")
  const dados = exemplo ? dadosExemplo() : await coletar(USUARIO, token as string)
  const css = compilarCss()
  mkdirSync(SAIDA, { recursive: true })
  for (const secao of secoes(dados)) {
    writeFileSync(join(SAIDA, `${secao.nome}.svg`), paraSvg(secao, css), "utf8")
  }
  process.stdout.write(`${secoes(dados).length} SVGs em ${SAIDA}${exemplo ? " (dados de EXEMPLO)" : ""}\n`)
}

main().catch((erro: unknown) => {
  process.stderr.write(`${erro instanceof Error ? erro.message : String(erro)}\n`)
  process.exit(1)
})
