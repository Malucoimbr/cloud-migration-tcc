# Cloud Migration Guide

Este projeto é um Guia Prático de Suporte à Decisão para estratégias de migração de aplicações para a nuvem.

O objetivo é apoiar a avaliação e a comparação de estratégias de migração, considerando critérios, requisitos e características de cada cenário.

<img width="1892" height="944" alt="image" src="https://github.com/user-attachments/assets/8b8c4d91-10d5-401c-ac5f-5c96fb5392f4" />


## Development

Para executar o projeto localmente, você precisa ter Node.js e npm instalados. Caso necessário, você pode instalar o Node.js usando [nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

## Testes

O projeto utiliza [Vitest](https://vitest.dev/) com Testing Library e `jsdom` para os testes de interface.

Para executar toda a suíte de testes:

```sh
npm test
```

Para executar um arquivo específico:

```sh
npx vitest run src/guia/conteudo/conteudo.test.ts
```

Para executar os testes de um diretório:

```sh
npx vitest run src/guia/dominio
```

Outros comandos úteis para validar o projeto:

```sh
npm run lint
npm run build
```
