# Zé v0.3.4 — Context Intelligence

- Busca local aprimorada: considera termos relacionados, títulos, trechos de mensagens longas e mensagens vizinhas.
- Recuperação de conversas recentes em pedidos de continuidade e de assunto em perguntas de acompanhamento.
- Seleção assistida pelo Qwen local em perguntas de recuperação ou contexto pessoal com candidatos ambíguos. Usa um catálogo limitado, resposta estruturada e fallback local se a seleção falhar ou exceder 20 segundos.
- Mostra links das conversas consultadas abaixo da resposta. Os links indicam o contexto enviado ao modelo, não certificam a exatidão da resposta.
- Preserva memórias explícitas, histórico, controles de privacidade e a identidade visual.

Sem nova API externa, sem download obrigatório de modelo e sem sincronização. A busca não é um índice vetorial completo e não carrega todas as conversas ao mesmo tempo: pesquisa até 500 conversas, 12 mil mensagens e cerca de 2,4 milhões de caracteres; seleciona até 24 candidatos e quatro trechos. Pode não recuperar fatos antigos sem pistas suficientes; a etapa de seleção local pode acrescentar latência. Desativar a recuperação ou excluir a conversa remove sua elegibilidade para buscas futuras; respostas anteriores podem continuar contendo dados. Validação prática no Mac e Windows pendente.
