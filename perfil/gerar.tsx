// Renderiza cada seção (React + shadcn/ui + Tailwind) como HTML estático e embrulha num SVG com foreignObject:
// o README do GitHub só aceita imagem, e o CSS (com as animações) vai junto, dentro do próprio arquivo.
//
//   npm run gerar      dados reais (GITHUB_TOKEN ou GH_TOKEN no ambiente)
//   npm run exemplo    dados inventados, só para ver o layout

import { execFileSync } from "node:child_process"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import type { ReactElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { PROJETOS, USUARIO } from "./conteudo"
import { type Dados, coletar, dadosExemplo } from "./dados"
import { Atividade, TAMANHO_ATIVIDADE } from "./secoes/atividade"
import { Cabecalho, TAMANHO_CABECALHO } from "./secoes/cabecalho"
import { Placar, TAMANHO_PLACAR } from "./secoes/placar"
import { CardProjeto, TAMANHO_PROJETO } from "./secoes/projeto"
import { Rodape, TAMANHO_RODAPE } from "./secoes/rodape"
import { Stack, TAMANHO_STACK } from "./secoes/stack"

const PASTA = dirname(fileURLToPath(import.meta.url))
const SAIDA = join(PASTA, "svg")

type Secao = { nome: string; titulo: string; tamanho: { largura: number; altura: number }; elemento: ReactElement }

function compilarCss(): string {
  const cli = join(PASTA, "..", "node_modules", "@tailwindcss", "cli", "dist", "index.mjs")
  const destino = join(PASTA, ".cache", "estilo.css")
  mkdirSync(dirname(destino), { recursive: true })
  execFileSync(process.execPath, [cli, "-i", join(PASTA, "estilo.css"), "-o", destino, "--minify"], {
    cwd: join(PASTA, ".."),
    stdio: ["ignore", "ignore", "inherit"],
  })
  return readFileSync(destino, "utf8")
}

function escaparAtributo(texto: string): string {
  return texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
}

function paraSvg(secao: Secao, css: string): string {
  const { largura, altura } = secao.tamanho
  // dentro do XHTML, o <svg> embutido só vira gráfico com o namespace explícito
  const html = renderToStaticMarkup(secao.elemento).replace(/<svg /g, `<svg xmlns="http://www.w3.org/2000/svg" `)
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" role="img" aria-label="${escaparAtributo(secao.titulo)}">`,
    `<title>${escaparAtributo(secao.titulo)}</title>`,
    `<foreignObject x="0" y="0" width="${largura}" height="${altura}">`,
    `<div xmlns="http://www.w3.org/1999/xhtml" class="font-sans text-foreground antialiased">`,
    `<style><![CDATA[${css}]]></style>`,
    html,
    "</div></foreignObject></svg>\n",
  ].join("")
}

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
