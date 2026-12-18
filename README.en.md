# clone-tabnews-ia

[Português](README.md) · **English**

The second version of my [TabNews](https://www.tabnews.com.br) clone, from the [curso.dev](https://curso.dev) course. This time, AI agents write the code: I write the spec for each part (SDD, spec-driven development), decide what gets built and review the result.

The first version, written entirely by hand, is at [clone-tabnews](https://github.com/luccas-fialho/clone-tabnews). Both are featured together in my [portfolio](https://luccasfialho.vercel.app/en/projects/clone-tabnews).

🔗 **Demo:** [clone-tabnews-ia-rho-rouge.vercel.app](https://clone-tabnews-ia-rho-rouge.vercel.app)

## Status

In progress. So far it has the home page and the whole project foundation: tests, linting, formatting and CI. The goal is to bring it to the same point as the manual version and compare the two.

## How the agents work here

- **`AGENTS.md`** (and `CLAUDE.md`, which points to it): the project rules the agents follow
- **A React and Next.js best-practices skill** in `.agents/skills/`, so the generated code follows Vercel's guidelines
- **Automated guardrails** that apply to the agents' code just as much as to mine: ESLint and Prettier on pre-commit (Husky and lint-staged), Vitest integration tests and CI on GitHub Actions for every pull request

## Stack

Next.js 16 (App Router) · React 19 · Vitest · ESLint · Prettier · GitHub Actions

## Running locally

```bash
npm install
npm run services:up  # starts Postgres in Docker
npm run dev          # starts Next.js
npm test             # builds the app and runs the integration tests
```
