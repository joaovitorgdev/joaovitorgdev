// Compila o Tailwind e embrulha o HTML de uma seção num SVG com foreignObject:
// o README do GitHub só aceita imagem, e o CSS (com as animações) vai junto, dentro do próprio arquivo.

import { execFileSync } from "node:child_process"
import { mkdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import type { ReactElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

const PASTA = dirname(fileURLToPath(import.meta.url))

export type Secao = { nome: string; titulo: string; tamanho: { largura: number; altura: number }; elemento: ReactElement }

export function compilarCss(): string {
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

export function paraSvg(secao: Secao, css: string): string {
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
