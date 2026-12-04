# Zé

Assistente pessoal local para Windows e macOS, com interface roxa, Electron e Qwen 3.5 4B via Ollama. Não depende da API da OpenAI para responder.

## Instalação
Instale o Ollama e baixe `qwen3.5:4b`. Os instaladores são publicados em [Releases](https://github.com/StickJK/ze-assistente/releases).

- Windows x64: instalador EXE, atualizações integradas a partir da v0.2.2.
- Mac Apple Silicon: DMG arm64; Mac Intel: DMG x64. Arraste Zé para Aplicativos. Os builds macOS são experimentais, com assinatura ad-hoc, sem Developer ID ou notarização. Políticas de segurança podem impedir a execução; não contorne controles da empresa.
- O Mac verifica novas versões no aplicativo instalado e abre a página oficial para download. A instalação é manual até a validação de assinatura apropriada.

Conversas, memórias e configurações permanecem locais; não há sincronização. A migração de dados do modo de desenvolvimento para o aplicativo empacotado precisa ser conferida.

## Desenvolvimento e publicação
Node.js 24 ou compatível. `npm install`, `npm run check`, `npm start`. `npm run dist` gera instalador Windows; no Mac, `npm run dist:mac` gera DMG nativo. O workflow compila os dois DMGs e o EXE, confere os arquivos e publica uma única release quando package.json muda na branch main (ou via execução manual). Não substitua releases públicas existentes.

Não publique dados pessoais, modelos, arquivos privados ou tokens. O instalador Windows não possui assinatura Authenticode comercial.

[Roadmap oficial](ROADMAP.md)
