# Zé v0.3.2 — macOS Startup Fix

- Nome técnico do pacote macOS sem acento (Ze.app e executável Ze), para evitar divergências de nomes de arquivos e auxiliares no Electron. A marca Zé continua na interface.
- Verificação da assinatura e arquitetura dentro do DMG montado e teste de inicialização em CI quando a arquitetura do runner for compatível.
- Mantém identificador br.ze.assistente, versão Windows, modelo e armazenamento lógico do histórico.

Correção experimental para o encerramento imediato reportado no Mac ARM64 com macOS 26.3.1. A causa exata não foi confirmada; o teste nativo em Apple Silicon permanece necessário. Sem notarização Apple; políticas corporativas continuam aplicáveis. Não excluir dados de suporte ao substituir o aplicativo anterior.
