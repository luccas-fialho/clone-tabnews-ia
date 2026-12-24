# AGENTS.md

Este documento estabelece o contexto, as diretrizes de desenvolvimento e os padrões operacionais para qualquer agente de IA ou assistente automatizado que atue neste repositório.

---

## 1. Visão Geral do Projeto

- **Descrição:** Implementação de um clone do [TabNews](https://tabnews.com.br) inspirado no [curso.dev](https://curso.dev), desenvolvido e mantido com apoio de agentes de IA.
- **Objetivo:** Construir uma plataforma de compartilhamento de conteúdos com valor concreto, priorizando simplicidade, robustez e boas práticas de engenharia de software.

---

## 2. Stack Tecnológica e Arquitetura

- **Ambiente de Execução:** Node.js com gerenciador de pacotes `npm`.
- **Framework:** Next.js utilizando o paradigma **App Router**.
- **Interface:** React.
- **Dependências e Versões:** Sempre consulte o `package.json` como fonte única da verdade para dependências instaladas e versões vigentes.

---

## 3. Padrão Estrutural

O projeto adota a convenção de organização padrão do Next.js App Router:

- O diretório principal de rotas, layouts e páginas da aplicação reside em `app/`.
- Mantenha uma arquitetura modular ao introduzir novos módulos (ex.: componentes reutilizáveis, bibliotecas utilitárias ou testes), respeitando a separação de responsabilidades.
- Antes de criar ou reestruturar arquivos, inspecione a árvore de diretórios atual para manter a consistência do ecossistema.

---

## 4. Comandos e Scripts de Ciclo de Vida

Consulte a seção `scripts` do `package.json` para verificar os comandos operacionais disponíveis no momento. Por padrão, a aplicação segue as convenções do Next.js:

- `npm run dev`: Inicia o ambiente de desenvolvimento local.
- `npm run build`: Compila e valida o projeto para produção.
- `npm run start`: Inicia o servidor em modo de produção (após build).
- `npm run lint`: Executa a verificação de lint com o ESLint.
- `npm run format`: Formata os arquivos do projeto com o Prettier.
- `npm run format:check`: Verifica se os arquivos estão formatados conforme o padrão do Prettier.
- `npm run services:up`: Sobe o Postgres local no Docker (`infra/compose.yaml`, credenciais em `.env.development`) e espera ele ficar pronto.
- `npm run services:stop` / `npm run services:down`: Para ou remove o container do banco (o volume com os dados é mantido).
- `npm test`: Faz o build e roda os testes com Vitest. Exige o banco no ar (`npm run services:up`).

---

## 5. Diretrizes e Regras de Operação para Agentes

Ao propor, implementar ou revisar código, todo agente deve seguir os princípios abaixo:

### 5.1. Paradigma do Next.js App Router

- **Server Components por padrão:** Só adicione a diretiva `'use client'` quando for estritamente necessário utilizar estado (`useState`), efeitos (`useEffect`) ou manipuladores de eventos do cliente.
- **Acessibilidade e Semântica:** Preserve marcações HTML5 semânticas e garanta que configurações globais de acessibilidade e idioma (como `lang="pt-BR"`) sejam respeitadas.

### 5.2. Qualidade e Integridade do Código

- **Preservação de Contexto:** Não remova comentários, funções ou arquivos existentes sem solicitação explícita ou justificativa documentada.
- **Dependências Enxutas:** Dê preferência aos recursos nativos da plataforma Web, Node.js e React/Next.js antes de sugerir ou instalar novas bibliotecas externas.
- **Validação Obrigatória:** Antes de considerar qualquer modificação concluída, execute o comando de build (`npm run build`) para verificar se não foram introduzidos erros de sintaxe, importações quebradas ou falhas de compilação.

### 5.3. Testes

- **Toda rota precisa de um teste E2E:** cada página ou rota de API criada ou alterada deve ter um teste em `tests/integration/`, espelhando o caminho da rota (ex.: `app/api/v1/status/route.js` → `tests/integration/api/v1/status.test.js`).
- **Servidor e banco de verdade, sem mocks:** o teste faz requisições HTTP reais ao servidor Next.js iniciado pelo `tests/global-setup.js` (use `inject("baseUrl")`) e o servidor usa o Postgres local de verdade. Não substitua o banco, o `fetch` ou módulos internos por mocks.

### 5.4. Idioma e Convenções

- **Interface com o Usuário:** Conteúdos e interface voltados para Português do Brasil (`pt-BR`).
- **Código-fonte:** Nomes de variáveis, funções e componentes devem manter coerência com o padrão existente no projeto.
- **Histórico do Git:** Mensagens de commit devem ser concisas e no imperativo (ou seguindo Conventional Commits), descrevendo com clareza o que foi alterado.

### 5.5. Fluxo de Trabalho (GitHub Flow)

- **Parta sempre da `main` atualizada:** antes de qualquer alteração, execute `git switch main && git pull --ff-only` e crie uma branch nova com nome descritivo (ex.: `git switch -c feat/nome-da-feature`). Nunca faça commit direto na `main`.
- **Integre via Pull Request:** envie a branch para o remoto, abra um PR para a `main` e só faça o merge com as verificações do CI aprovadas.
- **Apague a branch depois do merge:** confirme que o PR foi mergeado, volte para a `main`, atualize-a e remova a branch local (`git branch -d <branch>`) e a remota (`git push origin --delete <branch>`).

### 5.6. Segurança

- Nunca inclua no controle de versão credenciais, tokens, segredos ou arquivos de variáveis locais (`.env*.local`).
- Garanta que artefatos de compilação e diretórios temporários ou de dependências permaneçam ignorados pelo Git.
