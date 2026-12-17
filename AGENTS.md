# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- Next.js (App Router)
- React
- PostgreSQL 19.0 (local, via Docker Compose)
- Neon (Postgres do Preview na Vercel, via `DATABASE_URL`)

As versões exatas das dependências estão no `package.json`.

## Estrutura

```
app/            # rotas e páginas (Next.js App Router)
  layout.js     # layout raiz
  page.js       # página inicial ("Em Construção")
  confete.js    # componente cliente com a animação de confete
  globals.css   # estilos globais
  favicon.ico   # ícone da aba (16, 32 e 48 px)
  icon.svg      # ícone em vetor, mesmo desenho do favicon
  api/v1/status/route.js # GET /api/v1/status: hora atual e dados do banco
infra/
  compose.yaml  # Postgres 19.0 (postgres:19.0-alpine) na porta 5432
  database.js   # query(): abre uma conexão, consulta e fecha; prefere a DATABASE_URL (com SSL)
.env.development # credenciais do banco local (só desenvolvimento)
AGENTS.md       # orientações para agentes de IA
CLAUDE.md       # importa o AGENTS.md
eslint.config.mjs # configuração do ESLint (eslint-config-next/core-web-vitals e Vitest nos testes)
.prettierrc     # configuração do Prettier (padrões)
.prettierignore # arquivos que o Prettier ignora (skills de terceiros)
.github/workflows/linting.yaml # CI: ESLint e Prettier em pull requests
.github/workflows/tests.yaml # CI: sobe o Postgres e roda npm test em pull requests
.husky/         # hooks do Git (pre-commit roda o lint-staged)
.lintstagedrc.json # ESLint e Prettier nos arquivos em stage
next.config.js  # configuração do Next.js (CSS embutido no HTML)
vitest.config.mjs # configuração do Vitest (carrega o .env.development)
tests/          # testes de integração (Vitest)
  servidor.mjs  # sobe o `next start` numa porta livre e o desliga no fim
  paginas.test.mjs # home retorna 200 com o título "Em Construção"; rota inexistente, 404
  api/v1/status/get.test.mjs # E2E do GET /api/v1/status contra o servidor e o banco
package.json    # dependências e scripts npm
```

## Comandos

```bash
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm run start  # servir o build de produção
npm test       # build de produção + testes com Vitest (precisa do services:up)
npm run lint   # verificar o código com ESLint
npm run lint:fix # corrigir automaticamente o que for possível
npm run format # formatar os arquivos com Prettier
npm run format:check # verificar se os arquivos estão formatados
npm run services:up   # subir o Postgres local no Docker e esperar ficar pronto
npm run services:stop # parar o container (mantém os dados)
npm run services:down # remover o container
```

## Testes

Toda rota precisa de um teste E2E. O teste faz requisições HTTP ao servidor
de verdade (o `next start` que o `tests/servidor.mjs` sobe) e o servidor fala
com o banco de verdade (o Postgres do Docker). Nada de mocks do banco ou de
chamar a função da rota direto. Os testes ficam em `tests/`, espelhando o
caminho da rota (ex.: `GET /api/v1/status` → `tests/api/v1/status/get.test.mjs`).
Antes de rodar `npm test`, suba o banco com `npm run services:up`.

## Hook de pre-commit

O Husky é ativado pelo script `prepare` ao rodar `npm install`. A cada commit, o lint-staged roda `eslint --fix` e `prettier --write` nos arquivos em stage. Problemas de formatação são corrigidos automaticamente; erros de lint ou de sintaxe bloqueiam o commit.
