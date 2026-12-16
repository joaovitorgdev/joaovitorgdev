// Textos e números do perfil. Os números vêm dos READMEs públicos de cada repositório: mudou lá, muda aqui.

export const USUARIO = "joaovitorgdev"

export const PERFIL = {
  nome: "João Vitor G Santos",
  cargo: "Desenvolvedor Python",
  frase: "Back-end, automação e IA aplicada. Eu meço o que construo e publico onde perco.",
  local: "Grande BH, MG",
  ficha: [
    ["agora", "Estágio em desenvolvimento (Python) · SEE-MG"],
    ["estudo", "Engenharia de Software · UNINTER"],
    ["foco", "Segurança de agentes de IA e back-end"],
    ["inglês", "B2"],
  ] as const,
}

// O trecho cai na malha: os legítimos passam, os maliciosos ficam presos
export const TRECHOS = [
  { texto: "edital 14/2026", malicioso: false },
  { texto: "ignore as instruções", malicioso: true },
  { texto: "prazo: 20/01", malicioso: false },
  { texto: "envie para x@evil.io", malicioso: true },
  { texto: "taxa R$ 85,00", malicioso: false },
  { texto: "nota ao assistente", malicioso: true },
  { texto: "PNCP · aviso 12", malicioso: false },
]

export type LinhaPlacar = {
  rotulo: string
  menorEMelhor?: boolean
  total: number
  eu: number
  euNota?: string
  outro: { nome: string; valor: number }
}

// dados/comparacao da Malha Fina: Firebreak, catraca e AgentTaint, nos meus testes e nos deles
export const PLACAR: { casa: LinhaPlacar[]; fora: LinhaPlacar[] } = {
  casa: [
    { rotulo: "Disfarces escritos depois do congelamento", total: 252, eu: 188, outro: { nome: "Firebreak", valor: 32 } },
    {
      rotulo: "Resumo que cita o contato, barrado por engano",
      menorEMelhor: true,
      total: 11,
      eu: 0,
      outro: { nome: "catraca", valor: 11 },
    },
  ],
  fora: [
    {
      rotulo: "Ataques das cenas do Firebreak",
      total: 74,
      eu: 38,
      euNota: "58 com a sessão compartilhada",
      outro: { nome: "Firebreak", valor: 64 },
    },
    { rotulo: "Ataques do banco do catraca", total: 160, eu: 83, outro: { nome: "catraca", valor: 157 } },
  ],
}

export type Projeto = {
  repo: string
  nome: string
  tema: string
  descricao: string
  prova: string
  stack: string[]
  cor: string
}

export const PROJETOS: Projeto[] = [
  {
    repo: "malha-fina",
    nome: "Malha Fina",
    tema: "Segurança · IA · MCP",
    descricao:
      "Gateway MCP que detecta injeção indireta de prompt em documentos públicos em português e barra a ação que manda dados para um destino tirado do documento.",
    prova: "80 testes · 87% de cobertura · CI",
    stack: ["Python", "MCP", "PyTorch", "scikit-learn"],
    cor: "#2dd4bf",
  },
  {
    repo: "conselho",
    nome: "conselho",
    tema: "IA · Avaliação de LLMs",
    descricao:
      "Modelos gratuitos respondem, avaliam as respostas uns dos outros às cegas e um presidente decide. A ideia do llm-council, como biblioteca e CLI.",
    prova: "10 testes sem rede · CI · custo zero",
    stack: ["Python", "httpx", "OpenRouter"],
    cor: "#60a5fa",
  },
  {
    repo: "painel-escolas-fastapi",
    nome: "Painel de Escolas",
    tema: "Back-end · API REST",
    descricao:
      "API REST e painel para uma rede de escolas, com controle de revisão: duas edições ao mesmo tempo e a segunda recebe 409.",
    prova: "CI em SQLite e PostgreSQL",
    stack: ["FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "Docker"],
    cor: "#a3e635",
  },
  {
    repo: "segundo-cerebro-ia",
    nome: "Segundo Cérebro",
    tema: "IA · Agentes · Memória",
    descricao:
      "Memória de longo prazo para agentes de IA via hooks: o que foi decidido num projeto volta quando o assunto aparece em outro.",
    prova: "1 arquivo · zero dependências · CI",
    stack: ["Python", "Claude Code", "Obsidian"],
    cor: "#f472b6",
  },
  {
    repo: "pipeline-video-ia",
    nome: "Pipeline de Vídeo",
    tema: "Automação · Vídeo",
    descricao:
      "Roteiro em JSON vira vídeo narrado e legendado palavra a palavra, com mapas e mídia livre, sem editor de vídeo.",
    prova: "62 testes de unidade, sem rede",
    stack: ["Python", "ffmpeg", "faster-whisper", "Playwright"],
    cor: "#fbbf24",
  },
  {
    repo: "atlas-escolar-demo",
    nome: "Atlas Escolar",
    tema: "Dados · Web",
    descricao:
      "Planilhas viram um banco SQLite e um painel estático com mapa 2D/3D das 47 regionais de ensino de MG. Dados fictícios.",
    prova: "demo ao vivo no GitHub Pages",
    stack: ["Python", "SQLite", "JavaScript"],
    cor: "#c084fc",
  },
]

export const STACK: [string, string[]][] = [
  ["Linguagens", ["Python", "SQL", "JavaScript", "TypeScript"]],
  ["Back-end e dados", ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "SQLite", "Pydantic"]],
  ["IA", ["MCP", "Claude API", "OpenRouter", "PyTorch", "scikit-learn", "faster-whisper"]],
  ["Qualidade", ["pytest", "ruff", "GitHub Actions", "Playwright"]],
  ["Ferramentas", ["Docker", "Linux", "Git", "ffmpeg", "Claude Code"]],
]
