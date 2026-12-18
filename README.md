# clone-tabnews-ia

**Português** · [English](README.en.md)

Segunda versão do meu clone do [TabNews](https://www.tabnews.com.br), feito no [curso.dev](https://curso.dev). Desta vez, quem escreve o código são agentes de IA: eu escrevo a especificação de cada parte (SDD, desenvolvimento orientado a especificação), decido o que vai ser feito e reviso o resultado.

A primeira versão, feita toda à mão, está em [clone-tabnews](https://github.com/luccas-fialho/clone-tabnews). Os dois juntos estão no meu [portfólio](https://luccasfialho.vercel.app/projetos/clone-tabnews).

🔗 **Demo:** [clone-tabnews-ia-rho-rouge.vercel.app](https://clone-tabnews-ia-rho-rouge.vercel.app)

## Status

Em andamento. Por enquanto tem a página inicial e toda a base do projeto: testes, lint, formatação e CI. O objetivo é chegar ao mesmo ponto da versão manual e comparar as duas.

## Como os agentes trabalham aqui

- **`AGENTS.md`** (e `CLAUDE.md`, que aponta para ele): as regras do projeto que os agentes seguem
- **Skill de boas práticas de React e Next.js** em `.agents/skills/`, para o código gerado seguir os padrões do Vercel
- **Proteções automáticas** que valem para o código dos agentes tanto quanto para o meu: ESLint e Prettier no pre-commit (Husky e lint-staged), testes de integração com Vitest e CI no GitHub Actions a cada pull request

## Stack

Next.js 16 (App Router) · React 19 · Vitest · ESLint · Prettier · GitHub Actions

## Rodando localmente

```bash
npm install
npm run services:up  # sobe o Postgres no Docker
npm run dev          # inicia o Next.js
npm test             # faz o build e roda os testes de integração
```
