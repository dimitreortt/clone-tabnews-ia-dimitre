# AGENTS.md

Instruções e contexto para agentes de IA que trabalham neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br), desenvolvida para o [curso.dev](https://curso.dev) com o auxílio de agentes de IA.

## Ferramentas

- **npm**: `.npmrc` fixa o registry público (`https://registry.npmjs.org/`) para que o `package-lock.json` não aponte para registries privados, o que quebra o `npm ci` no CI.

- **ESLint**: flat config em `eslint.config.mjs` usando `eslint-config-next/core-web-vitals`. Rode com `npm run lint`.

- **Prettier**: configurado em `.prettierrc.json` e ignorado em `.prettierignore`. Rode com `npm run format` (formatar) ou `npm run format:check` (verificar).

- **Husky + lint-staged**: hook `pre-commit` em `.husky/pre-commit` roda `npx lint-staged` (config em `package.json`): `eslint --fix` + `prettier --write` em JS; `prettier --write --ignore-unknown` no resto. O script `prepare` ativa o Husky após `npm install`.

- **Vitest**: `npm test` roda `next build` e depois `vitest run`. O `globalSetup` em `tests/global-setup.mjs` sobe `next start` na porta `3100` (ou `TEST_PORT`), espera o servidor responder, expõe a URL via `inject("baseUrl")` e desliga o servidor ao final. Testes ficam em `tests/`.

- **GitHub Actions**: `.github/workflows/linting.yaml` roda `npm run lint` (ESLint) e `npm run format:check` (Prettier) em jobs separados a cada pull request. `.github/workflows/tests.yaml` roda `npm test` (build + Vitest) a cada pull request.

- **Chrome DevTools MCP**: configurado em `.vscode/mcp.json` (`chrome-devtools-mcp` via `npx`), usando o Chrome do Linux (`/usr/bin/google-chrome-stable`) no WSL2 com WSLg, em perfil isolado (`--isolated`).

## Diretrizes para agentes

- Mantenha este arquivo atualizado quando houver decisões sobre stack, arquitetura, comandos e convenções.
