# Roadmap oficial — Zé Personal Intelligence

> Planejamento de desenvolvimento aprovado para registro. As versões futuras são metas, não promessas de prazo ou de equivalência com modelos comerciais.

## Visão

Transformar o Zé em um assistente pessoal independente, com identidade visual roxa, memória, ferramentas, criação de conteúdo, integrações e automação. A referência é a experiência funcional pública do ChatGPT, não seu código-fonte ou pesos privados. A aplicação deve ser modular e independente da API da OpenAI para gerar respostas.

## Estado atual — v0.2.3 (Update Test)

- [x] Aplicativo desktop Windows x64 em Electron.
- [x] Identidade própria: Zé, símbolo roxo sem texto incorporado ao ícone, temas claro e escuro.
- [x] Inferência local via Ollama e Qwen 3.5 4B.
- [x] Chat com respostas em tempo real, interrupção, modos rápido e raciocínio.
- [x] Histórico local e múltiplas conversas.
- [x] Atualizações pelo GitHub Actions, GitHub Releases e electron-updater.
- [x] Teste de atualização v0.2.2 → v0.2.3: 10/10 aprovados pelo usuário, incluindo detecção, aviso, notas, progresso, instalação, reinício, versão, conversas, tema e funcionamento sem PowerShell.
- [ ] Auditoria das dependências: a compilação anterior apontou seis vulnerabilidades moderadas e uma alta; confirmar alcance e corrigir.
- [ ] Assinatura digital comercial do instalador (avaliar necessidade e custo).

**Hardware de referência:** Ryzen 5 5600GT (6 núcleos/12 threads), Radeon integrada, 11,9 GB RAM, 808,85 GB livres no diagnóstico, Windows 10 22H2. Modelo carregado: 3,1 GB reportados pelo Ollama, CPU 100%, contexto de 4.096 tokens, aproximadamente 13 tokens/s nos testes iniciais. Esses valores não garantem desempenho em outras tarefas. Custo de software e hospedagem até a v0.2.3: R$ 0,00.

## v0.3 — Intelligence Update

**Objetivo:** inteligência, personalidade e memória.

- [ ] Memória persistente de longo prazo.
- [ ] Reconhecimento de preferências do usuário.
- [ ] Recuperação de informações relevantes de conversas anteriores.
- [ ] Aprendizado de informações fornecidas pelo usuário via memória, sem retreinamento contínuo.
- [ ] Consultar, editar e excluir memórias; respeitar exclusões e desativação.
- [ ] Personalidade natural, contextualizada e menos robótica.
- [ ] Instruções personalizadas.
- [ ] Controle de tamanho e estilo das respostas.
- [ ] Modo de raciocínio automático conforme a complexidade, mantendo escolha manual.
- [ ] Melhor gerenciamento do contexto, com limites e recuperação seletiva.
- [ ] Central de configurações.
- [ ] Auditoria e correção das vulnerabilidades das dependências.

## v0.4 — Experience Update

**Objetivo:** experiência de utilização e interface.

- [ ] Markdown completo (títulos, negrito, listas e tabelas).
- [ ] Blocos de código com destaque de sintaxe e botão de copiar.
- [ ] Editar mensagens enviadas.
- [ ] Gerar outra resposta.
- [ ] Continuar respostas interrompidas.
- [ ] Curtir e avaliar respostas.
- [ ] Renomear, fixar, arquivar e excluir conversas.
- [ ] Pesquisa no histórico.
- [ ] Conversas temporárias sem memória persistente.
- [ ] Ramificações de conversas.
- [ ] Animações e transições suaves.
- [ ] Melhorias no modo claro e escuro, espaçamentos e responsividade.
- [ ] Backup e restauração de conversas, memórias e configurações.

A formatação e correções visuais poderão ser antecipadas para a v0.3 se não comprometerem a estabilidade.

## v0.5 — Multimodal Update

**Objetivo:** interpretação de imagens e arquivos.

- [ ] Anexar imagens.
- [ ] Interpretar fotografias e prints de tela.
- [ ] Identificar objetos.
- [ ] Extrair texto de imagens (OCR quando necessário).
- [ ] Interpretar gráficos.
- [ ] Ler PDF.
- [ ] Ler Word.
- [ ] Ler Excel.
- [ ] Ler arquivos de programação e texto.
- [ ] Analisar múltiplos anexos.
- [ ] Comparar documentos.
- [ ] Resumir arquivos extensos.
- [ ] Arrastar e soltar arquivos na conversa.

Dependências: validar a capacidade visual real do modelo; extrair e dividir documentos em trechos, com referências à origem, sem exceder a janela de contexto. Definir limites de anexos e proteção de dados.

## v0.6 — Web Intelligence

**Objetivo:** acesso a informações atualizadas.

- [ ] Pesquisa na internet.
- [ ] Abrir e ler sites.
- [ ] Resumir páginas.
- [ ] Pesquisar notícias.
- [ ] Comparar preços.
- [ ] Consultar meteorologia.
- [ ] Consultar cotações.
- [ ] Apresentar fontes clicáveis.
- [ ] Verificar informações em múltiplas fontes.
- [ ] Pesquisa aprofundada em várias etapas.
- [ ] Relatórios de pesquisa.
- [ ] Identificar automaticamente quando pesquisar.

Dependências: selecionar provedores e verificar custos/licenças; separar conteúdo externo não confiável das instruções do sistema; informar quando não houver acesso ou fonte verificável.

## v0.7 — Creation Update

**Objetivo:** produzir trabalhos e arquivos utilizáveis.

- [ ] Criar documentos Word.
- [ ] Criar arquivos PDF.
- [ ] Criar planilhas Excel.
- [ ] Criar apresentações PowerPoint.
- [ ] Criar gráficos.
- [ ] Gerar relatórios profissionais.
- [ ] Criar páginas HTML.
- [ ] Criar pequenos sistemas web.
- [ ] Criar scripts.
- [ ] Gerar pacotes ZIP.
- [ ] Editar arquivos existentes.
- [ ] Pré-visualizar arquivos.
- [ ] Área de edição de textos e códigos.
- [ ] Criar calculadoras interativas.
- [ ] Executar código em ambiente isolado para cálculos e análise de dados.

A geração de arquivos pode ser feita por bibliotecas locais. Validar a estrutura e o conteúdo dos arquivos produzidos, limitar recursos e nunca executar código gerado com acesso irrestrito ao computador.

## v0.8 — Voice Update

**Objetivo:** conversar por áudio.

- [ ] Microfone integrado.
- [ ] Voz para texto.
- [ ] Respostas em voz.
- [ ] Voz masculina em português brasileiro.
- [ ] Escolher vozes.
- [ ] Controlar velocidade da fala.
- [ ] Interromper a fala do Zé.
- [ ] Conversação contínua.
- [ ] Transcrição de áudios.
- [ ] Animação visual durante a conversa.
- [ ] Ativação opcional por “Olá, Zé”.

Candidatos a avaliar: Whisper (reconhecimento) e Piper (síntese). Verificar licenças de código/modelos/vozes e desempenho local. Microfone com permissão e indicador visível.

## v0.9 — Studio Update

**Objetivo:** central criativa visual.

- [ ] Gerar imagens por texto.
- [ ] Editar imagens por instruções.
- [ ] Remover fundo.
- [ ] Melhorar resolução.
- [ ] Redimensionar imagens.
- [ ] Criar logos.
- [ ] Criar materiais publicitários.
- [ ] Criar stories para Instagram.
- [ ] Criar miniaturas.
- [ ] Gerar GIFs.
- [ ] Biblioteca de imagens geradas.
- [ ] Configurações de resolução e proporção.

Priorizar operações simples e processamento local. Geração e edição generativas avançadas exigem modelos específicos e podem precisar de GPU dedicada ou nuvem. Nenhuma contratação sem autorização.

## v1.0 — Personal Intelligence

**Objetivo:** consolidar o ecossistema em uma primeira versão estável.

- [ ] Biblioteca central de arquivos.
- [ ] Projetos separados por assunto.
- [ ] Memória exclusiva por projeto.
- [ ] Criar assistentes especializados.
- [ ] Base de conhecimento personalizada.
- [ ] Selecionar diferentes modelos de IA.
- [ ] Baixar e gerenciar modelos.
- [ ] Seleção inteligente de modelo por tarefa.
- [ ] Monitorar CPU, RAM e GPU.
- [ ] Otimização de desempenho.
- [ ] Diagnóstico interno de problemas.
- [ ] Central de privacidade.
- [ ] Sistema de permissões.
- [ ] Backup completo.
- [ ] Revisão geral de segurança e estabilidade.

A versão 1.0 depende da estabilidade e qualidade dos recursos essenciais; recursos experimentais não são obrigatórios para a promoção a 1.0.

## v1.1 — Agent Update

**Objetivo:** autonomia controlada e execução de tarefas.

- [ ] Criar planos de execução.
- [ ] Realizar tarefas em múltiplas etapas.
- [ ] Consultar ferramentas automaticamente.
- [ ] Criar e organizar arquivos autorizados.
- [ ] Automatizar tarefas repetitivas.
- [ ] Criar lembretes.
- [ ] Agendar tarefas.
- [ ] Monitorar sites.
- [ ] Gerar relatórios periódicos.
- [ ] Solicitar autorização antes de ações importantes.
- [ ] Histórico de ações executadas.

Automação local exige computador ligado ou infraestrutura disponível. Definir limites, registro de ações, cancelamento e recuperação de falhas.

## v1.2 — Computer Control

**Objetivo:** interação segura com o computador.

- [ ] Interpretar a tela do Windows.
- [ ] Abrir aplicativos.
- [ ] Navegar em sites.
- [ ] Preencher formulários.
- [ ] Organizar pastas autorizadas.
- [ ] Auxiliar na instalação de programas.
- [ ] Identificar erros na tela.
- [ ] Auxiliar no desenvolvimento de sistemas.
- [ ] Executar comandos previamente autorizados.
- [ ] Compartilhamento de tela.
- [ ] Botão de emergência para interromper ações.

Exigir isolamento, menor privilégio, permissões restritas, confirmação explícita para ações sensíveis ou destrutivas e proteção de credenciais.

## v1.3 — Connect Update

**Objetivo:** conectar outros aplicativos ao Zé.

- [ ] GitHub.
- [ ] Gmail.
- [ ] Google Calendar.
- [ ] Google Drive.
- [ ] Google Sheets.
- [ ] Discord.
- [ ] Evolve AI.
- [ ] Rabbit Financeiro.
- [ ] Rabbit Papelaria.
- [ ] Outras APIs e conectores.

Integrações independentes, com autenticação adequada, autorização do usuário, controle de escopo e separação de dados. Não reutilizar chaves privadas de outros projetos automaticamente.

## v1.4 — Everywhere Update

**Objetivo:** acesso em qualquer dispositivo.

- [ ] Android.
- [ ] iOS.
- [ ] Web.
- [ ] macOS.
- [ ] Login seguro.
- [ ] Sincronização de conversas.
- [ ] Sincronização de memórias.
- [ ] Acesso remoto ao modelo.
- [ ] Notificações no celular.
- [ ] Opção de processamento local ou na nuvem.

Acesso com o computador desligado depende de infraestrutura externa disponível. Avaliar custos, autenticação, criptografia, privacidade e sincronização antes de contratar.

## v2.0 — Evolution

**Objetivo:** evolução de longo prazo.

- [ ] Modelos mais avançados.
- [ ] Múltiplos agentes especializados.
- [ ] Personalização por fine-tuning.
- [ ] Aprimoramento baseado em feedback das respostas, com avaliação e consentimento.
- [ ] Planejamento inteligente de tarefas.
- [ ] Assistente proativo.
- [ ] Gerenciamento de projetos complexos.
- [ ] Ecossistema próprio de extensões.
- [ ] Criação de ferramentas personalizadas.
- [ ] Infraestrutura independente de inferência.
- [ ] Pesquisa para desenvolvimento de modelos próprios.

Treinar um modelo competitivo do zero não é requisito e não é viável com o hardware inicial. Avaliar alternativas, licenças, dados e investimento separadamente.

## Arquitetura conceitual

```mermaid
flowchart TD
  UI[Zé: desktop, web e mobile] --> O[Orquestrador inteligente]
  O --> M[Memória e conhecimento]
  O --> L[Modelo de linguagem intercambiável]
  O --> T[Ferramentas com permissões]
  T --> W[Internet e pesquisa]
  T --> F[Arquivos e código]
  T --> V[Voz e imagens]
  T --> A[Agentes e automações]
  T --> I[Conectores e ecossistema]
```

O modelo interpreta e gera respostas; a aplicação controla a memória, recuperação de conhecimento, ferramentas, permissões, execução e persistência. Evitar acoplamento ao Qwen e permitir substituição futura do motor de inferência.

## Viabilidade no hardware de referência

| Recursos | Estimativa inicial |
| --- | --- |
| Chat, memória, personalização | Alta |
| Pesquisa web, documentos, planilhas, programação e integrações | Alta para implementação, qualidade a validar |
| Automações simples | Alta com permissões e limites |
| Análise de imagens e voz | A testar |
| Agentes autônomos e controle do computador | Limitada pelo modelo, memória e segurança |
| Geração avançada de imagens e vídeos | Hardware limitado |
| Treinamento de grandes modelos | Hardware insuficiente |

## Regras permanentes de desenvolvimento e publicação

1. Preservar conversas, memórias, configurações e identidade visual nas atualizações. Planejar migração e backup antes de alterar o armazenamento.
2. Não depender da API da OpenAI para geração de respostas.
3. Priorizar soluções locais e gratuitas; não contratar serviços pagos sem autorização explícita.
4. Não publicar dados pessoais, chaves, arquivos privados ou pesos de modelos no repositório. Verificar licenças e dependências.
5. Implementar permissões, confirmação de ações sensíveis e proteção contra conteúdo externo malicioso.
6. Trabalhar em versões incrementais. Cada versão deve ter notas, testes de regressão, validação de sintaxe e, quando pertinente, testes de integração e segurança.
7. Publicar por GitHub Actions e GitHub Releases, validando instalador, blockmap e latest.yml antes de liberar. Não substituir releases públicas existentes.
8. Testar no Windows do usuário quando necessário. Não marcar funcionalidades como concluídas apenas porque o código foi escrito ou compilou.
9. Não sacrificar estabilidade, privacidade ou desempenho por quantidade de funcionalidades.
10. Atualizar este roadmap conforme os resultados: marcar itens após validação, registrar bloqueios e ajustar a ordem quando necessário.

## Critérios de aceite de uma atualização

- [ ] Código validado e regressões relevantes testadas.
- [ ] Dependências e riscos revisados.
- [ ] Notas de lançamento e versão coerentes.
- [ ] Build Windows e release completos.
- [ ] Atualização pelo aplicativo sem perda de dados.
- [ ] Recursos novos testados e resultados registrados.
- [ ] Limitações e pendências documentadas.

**Próxima etapa:** v0.3 — Intelligence Update, começando por auditoria de segurança, memória persistente, personalidade, formatação básica e configurações. A ordem das entregas internas pode ser ajustada; nenhuma funcionalidade futura está marcada como implementada.

## Registro de desenvolvimento — v0.3.0 (etapa 1)

Implementação inicial: memória explícita local com controles, personalidade, tamanho das respostas, instruções personalizadas, seleção de contexto, raciocínio automático experimental e ajustes de interface. Testes unitários incluídos na CI; auditoria de dependências registrada no log. Itens permanecem pendentes até validação da compilação e dos testes no Windows. Recuperação automática de conversas antigas e Markdown avançado ficam para etapas seguintes.

## Registro de desenvolvimento — v0.3.1 (Multiplatform Update)

Antecipação parcial da v1.4: build DMG arm64 e x64, ícone macOS, busca local do Ollama, verificação de releases e abertura do download. Instalação e substituição manual no Mac; atualização automática nativa depende de assinatura Apple apropriada. DMGs de teste não notarizados, execução em ambiente corporativo sujeita à autorização. Compilação e testes de uso pendentes. Sem sincronização entre dispositivos. A Intelligence Update permanece em validação.

## v0.3.2 — macOS Startup Fix

Correção experimental de inicialização: nome técnico ASCII no pacote macOS, validação do DMG montado e teste de inicialização quando o runner for nativo. Relato ARM64/macOS 26.3.1 com SIGTRAP; causa ainda não confirmada. Validação de execução em Apple Silicon pendente.

## v0.3.3 — Memory Recall Update

O usuário confirmou a abertura da v0.3.2 no Mac ARM64. O teste de recuperar um número de outra conversa falhou: o comando “decore” não era reconhecido e não havia busca entre chats. Nesta revisão, ampliar pedidos explícitos, implementar busca lexical limitada em conversas locais, adicionar controle separado de histórico e testes de regressão. Recuperação semântica, aprendizado autônomo, auditoria/correção de dependências e validação prática ainda pendentes.


## Integração estratégica — Zé Fitness / Evolve AI (proposta aprovada em 08/12/2026)

Objetivo de longo prazo: permitir que o Zé seja o motor de inteligência artificial do Evolve AI e, após validação, substitua a dependência atual da API OpenAI (assistente Will). Manter a inferência local via Ollama, inicialmente Qwen 3.5 4B, sem custo por chamada. A aplicação Zé e o modelo de linguagem são componentes distintos: não é necessário treinar um modelo do zero. O custo de energia, hardware e eventual infraestrutura não é zero; priorizar soluções locais gratuitas e não contratar serviços sem autorização.

### Sequência de entregas (prioridade estratégica, sem renumerar versões existentes)

- [ ] **Zé Memory** — aprimorar memória persistente, recuperação seletiva entre conversas, preferências, isolamento por projeto e controles de edição/exclusão. Continuidade da v0.3.
- [ ] **Zé Server** — serviço independente da janela Electron, API autenticada, endpoints de saúde, estado do modelo, limites, cancelamento, timeout e diagnóstico. Conexão remota privada pelo celular, inclusive fora de casa; avaliar Tailscale e seus termos/limites. Manter Ollama em interface local, sem exposição pública direta. Segredos fora do repositório e do cliente.
- [ ] **Zé Tools** — chamadas estruturadas de ferramentas com esquemas e validação determinística, permissões mínimas, confirmação prévia de gravações, trilha de auditoria e proteção contra comandos maliciosos. Nenhuma ação executada somente com base em texto livre produzido pelo modelo.
- [ ] **Zé Vision** — validar suporte multimodal real do modelo e do hardware; análise de rótulos, fotos de refeições e documentos. Avaliar qualidade, latência e RAM; não inventar nutrientes, medidas ou conclusões a partir de imagens.
- [ ] **Zé Fitness** — perfil especializado separado para Evolve AI: criar/editar fichas, consultar histórico, sugerir carga com regras conservadoras, registrar hidratação/refeições, analisar desempenho, imagens de alimentos e, somente após testes, comparações corporais. Preferir cálculos determinísticos e dados registrados; mudanças de metas ou ficha dependem de confirmação. Nenhum diagnóstico médico ou estimativa corporal apresentada como medição real.
- [ ] **Zé Ecosystem** — expandir a interface modular para Rabbit Financeiro, Rabbit Papelaria e outros sistemas autorizados.

### Arquitetura e migração

Evolve AI (Android) → conexão privada autenticada → API/orquestrador Zé → Ollama (motor intercambiável). Supabase permanece responsável pelos registros e sincronização do Evolve AI. Preferir o aplicativo/backend autorizado fornecer contexto mínimo e validar propostas; evitar acesso direto e irrestrito do modelo ao banco ou às credenciais. Separar dados fitness das conversas pessoais. Não enviar dados pessoais ou imagens a serviços externos sem autorização.

O backend atual do Evolve AI usa OpenAI em /coach, /analyze e /body-progress. Planejar um adaptador de provedor com contratos existentes, autenticação e validações preservadas. Na transição, manter Will/OpenAI como opção e adicionar Zé experimental, sem fallback pago silencioso. O usuário poderá selecionar o provedor e comparar os mesmos casos de teste. Migrar primeiro funções textuais e ações estruturadas, depois recursos visuais que atingirem qualidade suficiente. A indisponibilidade do Zé não deve impedir uso convencional do Evolve AI, acesso a histórico ou sincronização.

### Critérios de aceite antes da substituição

- [ ] Validar português, contexto de conversas, precisão factual, criação/edição de fichas e ações de água/refeições, com testes de dados válidos, entradas adversariais e falhas.
- [ ] Comparar qualidade, consistência de JSON, latência, consumo de RAM/CPU e robustez em relação ao fluxo atual no computador de referência (Ryzen 5 5600GT, 11,9 GB RAM, Qwen 3.5 4B). Qualidade visual não presumida.
- [ ] Validar rede local e acesso remoto seguro, autenticação, revogação, isolamento entre projetos, timeout, desconexão e comportamento offline. Computador precisa estar ligado e disponível para inferência remota.
- [ ] Preservar dados, login, biometria, backups, sincronização e recursos do Evolve AI. Mudanças autorizadas e reversíveis; nenhuma gravação automática sem confirmação.
- [ ] Remover dependência da OpenAI somente após validação comparativa e autorização do usuário. Recursos visuais podem permanecer separados se o Zé não alcançar qualidade suficiente.

A estratégia complementa as etapas existentes de inteligência, multimodal, ferramentas, Connect e Everywhere. Priorizar a infraestrutura necessária para o Evolve AI quando a memória estiver estável; as datas e a ordem exata das versões serão definidas durante o desenvolvimento. Nenhum recurso desta seção está implementado ou validado por este registro.

## v0.3.4 — Context Intelligence

O usuário relatou que a v0.3.3 passou no exemplo simples, mas não recuperou contexto de outras conversas de forma satisfatória. Esta revisão inclui busca híbrida lexical/conceitual com títulos e mensagens vizinhas, seleção assistida pelo Qwen local, fontes clicáveis e testes de regressão. A recuperação semântica vetorial integral não está implementada. Validação de ponta a ponta e auditoria de dependências continuam pendentes.
