# Zé v0.3.3 — Memory Recall Update

- Reconhece pedidos naturais como “decore”, “guarde”, “anote” e “não esqueça”, além dos comandos existentes. Uma confirmação de armazenamento depende do salvamento local.
- Busca seletiva de trechos relevantes nas outras conversas já existentes, sem precisar recadastrar informações antigas.
- Contexto recuperado com identificação de usuário/assistente; prioriza mensagens do usuário, com até quatro trechos de 380 caracteres.
- Opção de desativar separadamente a consulta ao histórico nas configurações. Desativar memória desativa também a recuperação entre conversas.
- Instruções de personalidade revisadas para respostas mais naturais, com menos cumprimentos exagerados e repetição.
- Testes automatizados de reconhecimento, busca, exclusão, privacidade e limites.

A busca é lexical e limitada, não semântica: pode não encontrar informações com palavras muito diferentes. Excluir uma memória não exclui o texto correspondente de outras conversas. O mecanismo funciona localmente e não envia o histórico à internet. Sem aprendizado autônomo ou sincronização. A compatibilidade de abertura da v0.3.2 foi confirmada pelo usuário no Mac ARM64; a nova recuperação ainda precisa de teste real no Ollama e no Windows.