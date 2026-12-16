// Dados vivos do perfil, pela API GraphQL do GitHub. No Action, o GITHUB_TOKEN basta: só entram dados públicos.

export type Linguagem = { nome: string; cor: string; pct: number }
export type Repo = { ultimoCommit: string | null; estrelas: number }
export type Dados = {
  geradoEm: string
  contribuicoesAno: number
  commitsAno: number
  diasAtivos: number
  maiorSequencia: number
  repositorios: number
  semanas: number[]
  meses: { indice: number; nome: string }[]
  linguagens: Linguagem[]
  repos: Record<string, Repo>
}

type Dia = { date: string; contributionCount: number }
type NoRepo = {
  name: string
  stargazerCount: number
  defaultBranchRef: { target: { committedDate?: string } } | null
  languages: { edges: { size: number; node: { name: string; color: string | null } }[] }
}

const CONSULTA = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      totalCommitContributions
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositories(ownerAffiliations: OWNER, isFork: false, first: 100, privacy: PUBLIC) {
      totalCount
      nodes {
        name stargazerCount
        defaultBranchRef { target { ... on Commit { committedDate } } }
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name color } } }
      }
    }
  }
}`

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
const LINGUAGENS_VISIVEIS = 5

export async function coletar(login: string, token: string): Promise<Dados> {
  const resposta = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "perfil" },
    body: JSON.stringify({ query: CONSULTA, variables: { login } }),
  })
  if (!resposta.ok) throw new Error(`GitHub GraphQL respondeu ${resposta.status}: ${await resposta.text()}`)
  const corpo = (await resposta.json()) as { data?: { user: any }; errors?: { message: string }[] }
  if (corpo.errors?.length || !corpo.data?.user) {
    throw new Error(`GitHub GraphQL: ${corpo.errors?.map((e) => e.message).join("; ") ?? "usuário não encontrado"}`)
  }
  const usuario = corpo.data.user
  const colecao = usuario.contributionsCollection
  const semanasApi: { contributionDays: Dia[] }[] = colecao.contributionCalendar.weeks
  const repos: NoRepo[] = usuario.repositories.nodes

  return montar({
    hoje: new Date(),
    semanasApi,
    total: colecao.contributionCalendar.totalContributions,
    commits: colecao.totalCommitContributions,
    repositorios: usuario.repositories.totalCount,
    repos,
  })
}

function montar(entrada: {
  hoje: Date
  semanasApi: { contributionDays: Dia[] }[]
  total: number
  commits: number
  repositorios: number
  repos: NoRepo[]
}): Dados {
  const dias = entrada.semanasApi.flatMap((s) => s.contributionDays)
  const semanas = entrada.semanasApi.map((s) => s.contributionDays.reduce((soma, d) => soma + d.contributionCount, 0))

  // rótulo do mês na primeira semana em que ele aparece
  const meses: Dados["meses"] = []
  entrada.semanasApi.forEach((s, indice) => {
    const mes = Number(s.contributionDays[0].date.slice(5, 7)) - 1
    if (meses.at(-1)?.nome !== MESES[mes]) meses.push({ indice, nome: MESES[mes] })
  })

  let sequencia = 0
  let maiorSequencia = 0
  for (const dia of dias) {
    sequencia = dia.contributionCount > 0 ? sequencia + 1 : 0
    maiorSequencia = Math.max(maiorSequencia, sequencia)
  }

  return {
    geradoEm: entrada.hoje.toISOString(),
    contribuicoesAno: entrada.total,
    commitsAno: entrada.commits,
    diasAtivos: dias.filter((d) => d.contributionCount > 0).length,
    maiorSequencia,
    repositorios: entrada.repositorios,
    semanas,
    meses,
    linguagens: linguagens(entrada.repos),
    repos: Object.fromEntries(
      entrada.repos.map((r) => [
        r.name,
        { ultimoCommit: r.defaultBranchRef?.target.committedDate ?? null, estrelas: r.stargazerCount },
      ]),
    ),
  }
}

// participação por tamanho do código, somando os repositórios públicos; o resto vira "outras"
function linguagens(repos: NoRepo[]): Linguagem[] {
  const bytes = new Map<string, { tamanho: number; cor: string }>()
  for (const repo of repos) {
    for (const { size, node } of repo.languages.edges) {
      const atual = bytes.get(node.name)
      bytes.set(node.name, { tamanho: (atual?.tamanho ?? 0) + size, cor: node.color ?? "#64748b" })
    }
  }
  const total = [...bytes.values()].reduce((s, v) => s + v.tamanho, 0) || 1
  const ordenadas = [...bytes.entries()].sort((a, b) => b[1].tamanho - a[1].tamanho)
  const visiveis = ordenadas.slice(0, LINGUAGENS_VISIVEIS).map(([nome, v]) => ({
    nome,
    cor: v.cor,
    pct: (v.tamanho / total) * 100,
  }))
  const resto = 100 - visiveis.reduce((s, l) => s + l.pct, 0)
  return resto > 0.5 ? [...visiveis, { nome: "outras", cor: "#475569", pct: resto }] : visiveis
}

/** Dados inventados e fixos, só para ver o layout sem token (`npm run exemplo`). Nunca vão para o README. */
export function dadosExemplo(): Dados {
  const hoje = new Date("2026-12-16T12:00:00Z")
  const semanasApi = Array.from({ length: 53 }, (_, w) => ({
    contributionDays: Array.from({ length: 7 }, (_, d) => {
      const data = new Date(hoje.getTime() - ((52 - w) * 7 + (6 - d)) * 86_400_000)
      const onda = Math.max(0, Math.sin(w / 5) * 4 + w / 9 + ((w * 7 + d) % 5) - 2)
      return { date: data.toISOString().slice(0, 10), contributionCount: Math.round(onda) }
    }),
  }))
  const repo = (name: string, dias: number): NoRepo => ({
    name,
    stargazerCount: 0,
    defaultBranchRef: { target: { committedDate: new Date(hoje.getTime() - dias * 86_400_000).toISOString() } },
    languages: { edges: [{ size: 1000, node: { name: "Python", color: "#3572A5" } }] },
  })
  return montar({
    hoje,
    semanasApi,
    total: 512,
    commits: 430,
    repositorios: 9,
    repos: [repo("malha-fina", 0), repo("conselho", 1), repo("painel-escolas-fastapi", 20), repo("segundo-cerebro-ia", 8)],
  })
}
