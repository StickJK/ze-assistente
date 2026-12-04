# Zé

Assistente pessoal local para Windows, com interface roxa, Electron e Qwen 3.5 4B via Ollama. Não depende da API da OpenAI para responder.

## Instalação
Instale o Ollama e baixe `qwen3.5:4b`. Os instaladores oficiais do projeto são publicados em [Releases](https://github.com/StickJK/ze-assistente/releases). A partir da versão 0.2.2, o aplicativo verifica novas versões e permite baixar e instalar mediante confirmação. As conversas e configurações permanecem no computador.

## Desenvolvimento e publicação
Node.js 24 ou compatível. `npm install`, `npm run check`, `npm start`. `npm run dist` gera o instalador local. O workflow Windows compila e publica uma release quando `package.json` muda na branch main (também pode ser executado manualmente). Aumente a versão antes de publicar; não substitua releases públicas existentes. O instalador, blockmap e latest.yml precisam estar na release pública.

Não publique dados pessoais, modelos, arquivos de configuração privados ou tokens. Os instaladores ainda não possuem assinatura Authenticode comercial.

Status: implantação inicial do sistema de atualizações; teste de ponta a ponta no Windows pendente.
