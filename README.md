# João Vitor G Santos

Desenvolvedor Python: back-end, automação e IA aplicada.
Estagiário de desenvolvimento de software (Python) na Secretaria de Estado de Educação de Minas Gerais.
Engenharia de Software na UNINTER, em curso. Grande BH, MG.

## Projetos

| Projeto | O que resolve | Como está provado |
|---|---|---|
| [malha-fina](https://github.com/joaovitorgdev/malha-fina) | Gateway MCP que detecta tentativas de injeção indireta de prompt em documentos públicos em português e barra a ação que manda dados para um endereço tirado do documento | 80 testes, 87% de cobertura e CI; no teste final sintético, escrito por outro modelo, pegou 22 de 36 ataques, com 1 falso positivo em 24 textos limpos; com um agente simulado que obedece a toda injeção, a trava zerou os 11 ataques de exfiltração com documento e envio no mesmo servidor; comparação publicada com Firebreak, catraca e AgentTaint, inclusive nas suítes deles |
| [conselho](https://github.com/joaovitorgdev/conselho) | Vários modelos de IA gratuitos respondem, avaliam as respostas uns dos outros às cegas e um presidente decide (ideia do llm-council de Karpathy, reimplementada como biblioteca e CLI) | 10 testes sem rede e CI; como juiz da Malha Fina, levou o teste cego de 30 para 36 de 36 ataques sem barrar nenhum texto limpo a mais, a custo zero, com 1 ou 2 modelos respondendo por causa do limite do plano grátis |
| [painel-escolas-fastapi](https://github.com/joaovitorgdev/painel-escolas-fastapi) | API REST e painel para uma rede de escolas, com controle de revisão (409 em conflito) | FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, Docker e CI em SQLite e PostgreSQL |
| [segundo-cerebro-ia](https://github.com/joaovitorgdev/segundo-cerebro-ia) | Memória de longo prazo para agentes de IA via hooks | Python puro, sem dependências, com CI |
| [pipeline-video-ia](https://github.com/joaovitorgdev/pipeline-video-ia) | Roteiro em JSON vira vídeo narrado e legendado | ffmpeg, faster-whisper, Playwright e 62 testes de unidade de lógica pura, sem rede |
| [atlas-escolar-demo](https://github.com/joaovitorgdev/atlas-escolar-demo) | Planilhas viram painel com mapa das 47 regionais de MG | [Demo ao vivo](https://joaovitorgdev.github.io/atlas-escolar-demo/), com dados fictícios |

## No dia a dia

Python, FastAPI, SQL (PostgreSQL e SQLite), pytest, Docker, GitHub Actions e Linux.
Programo com o Claude Code como apoio e reviso o código gerado com testes e conferência dos dados contra a fonte.

## In English

Python developer (back-end, automation, applied AI) based in Belo Horizonte, Brazil. Software development intern at the Minas Gerais State Department of Education. English B2.

[LinkedIn](https://www.linkedin.com/in/guimaraesjoaovitor/) · joaovitorg.dev@gmail.com
