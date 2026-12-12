# AGENTS.md

Instruções e contexto para agentes de IA que trabalham neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br), desenvolvida para o [curso.dev](https://curso.dev) com o auxílio de agentes de IA.

## Ferramentas

- **npm**: `.npmrc` fixa o registry público (`https://registry.npmjs.org/`) para que o `package-lock.json` não aponte para registries privados, o que quebra o `npm ci` no CI.

- **ESLint**: flat config em `eslint.config.mjs` usando `eslint-config-next/core-web-vitals` e `@vitest/eslint-plugin` (regras `recommended` em `tests/**`). Rode com `npm run lint`.

- **Prettier**: configurado em `.prettierrc.json` e ignorado em `.prettierignore`. Rode com `npm run format` (formatar) ou `npm run format:check` (verificar).

- **Husky + lint-staged**: hook `pre-commit` em `.husky/pre-commit` roda `npx lint-staged` (config em `package.json`): `eslint --fix` + `prettier --write` em JS; `prettier --write --ignore-unknown` no resto. O script `prepare` ativa o Husky após `npm install`.

- **Vitest**: `npm test` sobe o Postgres (`npm run services:up`), roda `next build` e depois `vitest run`. O `globalSetup` em `tests/global-setup.mjs` carrega `.env.development`, sobe `next start` na porta `3100` (ou `TEST_PORT`), espera o servidor responder, expõe a URL via `inject("baseUrl")` e desliga o servidor ao final. Testes ficam em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status.test.mjs`).

- **GitHub Actions**: `.github/workflows/linting.yaml` roda `npm run lint` (ESLint) e `npm run format:check` (Prettier) em jobs separados a cada pull request. `.github/workflows/tests.yaml` roda `npm test` (build + Vitest) a cada pull request.

- **Postgres (local)**: `postgres:19.0-alpine3.25` via Docker Compose em `infra/compose.yaml`, porta `5432`. Credenciais em `.env.development` (só para desenvolvimento local, versionado). Suba com `npm run services:up` (espera o healthcheck); pare com `npm run services:stop` ou remova com `npm run services:down`. Acesso ao banco via `infra/database.js` (`pg`, um `Client` por query).

## Rotas

- `GET /api/v1/status` (`app/api/v1/status/route.js`): retorna `updated_at` e `dependencies.database` (`version`, `max_connections`, `opened_connections`).

- **Chrome DevTools MCP**: configurado em `.vscode/mcp.json` (`chrome-devtools-mcp` via `npx`), usando o Chrome do Linux (`/usr/bin/google-chrome-stable`) no WSL2 com WSLg, em perfil isolado (`--isolated`).

## Diretrizes para agentes

- **Toda rota precisa de um teste E2E** em `tests/`, que faz requisições HTTP ao servidor real (`inject("baseUrl")`) com o banco de dados real. Sem mocks de servidor ou de banco.

- Mantenha este arquivo atualizado quando houver decisões sobre stack, arquitetura, comandos e convenções.
