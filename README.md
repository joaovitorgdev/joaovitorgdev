<div align="center">

<img src="perfil/svg/cabecalho.svg" width="880" alt="João Vitor G Santos, desenvolvedor Python: back-end, automação e IA aplicada. Estágio em desenvolvimento (Python) na SEE-MG, Engenharia de Software na UNINTER, Grande BH." />

<img src="perfil/svg/placar.svg" width="880" alt="Placar da Malha Fina. Em casa: 188 de 252 disfarces contra 32 do Firebreak; 0 de 11 resumos barrados por engano contra 11 do catraca. Fora de casa: 38 de 74 nas cenas do Firebreak (58 com sessão compartilhada) contra 64; 83 de 160 no banco do catraca contra 157." />

<table>
  <tr>
    <td><a href="https://github.com/joaovitorgdev/malha-fina"><img src="perfil/svg/projeto-malha-fina.svg" width="430" alt="Malha Fina" /></a></td>
    <td><a href="https://github.com/joaovitorgdev/conselho"><img src="perfil/svg/projeto-conselho.svg" width="430" alt="conselho" /></a></td>
  </tr>
  <tr>
    <td><a href="https://github.com/joaovitorgdev/painel-escolas-fastapi"><img src="perfil/svg/projeto-painel-escolas-fastapi.svg" width="430" alt="Painel de Escolas" /></a></td>
    <td><a href="https://github.com/joaovitorgdev/segundo-cerebro-ia"><img src="perfil/svg/projeto-segundo-cerebro-ia.svg" width="430" alt="Segundo Cérebro" /></a></td>
  </tr>
  <tr>
    <td><a href="https://github.com/joaovitorgdev/pipeline-video-ia"><img src="perfil/svg/projeto-pipeline-video-ia.svg" width="430" alt="Pipeline de Vídeo" /></a></td>
    <td><a href="https://joaovitorgdev.github.io/atlas-escolar-demo/"><img src="perfil/svg/projeto-atlas-escolar-demo.svg" width="430" alt="Atlas Escolar, demo ao vivo" /></a></td>
  </tr>
</table>

<img src="perfil/svg/atividade.svg" width="880" alt="Atividade no GitHub no último ano" />

<img src="perfil/svg/stack.svg" width="880" alt="Python, SQL, JavaScript, TypeScript, FastAPI, SQLAlchemy, Alembic, PostgreSQL, SQLite, Pydantic, MCP, Claude API, OpenRouter, PyTorch, scikit-learn, faster-whisper, pytest, ruff, GitHub Actions, Playwright, Docker, Linux, Git, ffmpeg, Claude Code" />

[LinkedIn](https://www.linkedin.com/in/guimaraesjoaovitor/) · [joaovitorg.dev@gmail.com](mailto:joaovitorg.dev@gmail.com)

<img src="perfil/svg/rodape.svg" width="880" alt="exit 0, obrigado pela visita" />

</div>

<details>
<summary><b>Os números de cada projeto, em texto</b></summary>

| Projeto | O que resolve | Como está provado |
|---|---|---|
| [malha-fina](https://github.com/joaovitorgdev/malha-fina) | Gateway MCP que detecta tentativas de injeção indireta de prompt em documentos públicos em português e barra a ação que manda dados para um endereço tirado do documento | 80 testes, 87% de cobertura e CI; no teste final sintético, escrito por outro modelo, pegou 22 de 36 ataques, com 1 falso positivo em 24 textos limpos; com um agente simulado que obedece a toda injeção, a trava zerou os 11 ataques de exfiltração com documento e envio no mesmo servidor; comparação publicada com Firebreak, catraca e AgentTaint, inclusive nas suítes deles |
| [conselho](https://github.com/joaovitorgdev/conselho) | Vários modelos de IA gratuitos respondem, avaliam as respostas uns dos outros às cegas e um presidente decide (ideia do llm-council de Karpathy, reimplementada como biblioteca e CLI) | 10 testes sem rede e CI; como juiz da Malha Fina, levou o teste cego de 30 para 36 de 36 ataques sem barrar nenhum texto limpo a mais, a custo zero, com 1 ou 2 modelos respondendo por causa do limite do plano grátis |
| [painel-escolas-fastapi](https://github.com/joaovitorgdev/painel-escolas-fastapi) | API REST e painel para uma rede de escolas, com controle de revisão (409 em conflito) | FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, Docker e CI em SQLite e PostgreSQL |
| [segundo-cerebro-ia](https://github.com/joaovitorgdev/segundo-cerebro-ia) | Memória de longo prazo para agentes de IA via hooks | Python puro, sem dependências, com CI |
| [pipeline-video-ia](https://github.com/joaovitorgdev/pipeline-video-ia) | Roteiro em JSON vira vídeo narrado e legendado | ffmpeg, faster-whisper, Playwright e 62 testes de unidade de lógica pura, sem rede |
| [atlas-escolar-demo](https://github.com/joaovitorgdev/atlas-escolar-demo) | Planilhas viram painel com mapa das 47 regionais de MG | [Demo ao vivo](https://joaovitorgdev.github.io/atlas-escolar-demo/), com dados fictícios |

</details>

<details>
<summary><b>In English</b></summary>

Python developer (back-end, automation, applied AI) based in Belo Horizonte, Brazil. Software development intern at the Minas Gerais State Department of Education. English B2.

</details>

<sub>Este perfil é gerado por código: as seções são componentes React com shadcn/ui e Tailwind, renderizados em SVG por um GitHub Action que roda todo dia (<code>perfil/gerar.tsx</code>).</sub>
