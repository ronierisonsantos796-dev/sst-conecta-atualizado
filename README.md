# SST Conecta 6.3 — Projeto Integrador Senac
## Comece aqui
O aplicativo abre diretamente no navegador. Novas instalações começam com registros vazios; esta atualização mantém os registros da versão 6.0 no mesmo site e no mesmo armazenamento local. Escolha acesso **Local** para testar sem publicar. O modo **Compartilhado** usa armazenamento Netlify Blobs e códigos separados por perfil; exige publicar o projeto completo. A biblioteca local é gratuita, mas a IA online exige uma chave da API OpenAI.

### Novidades da versão 6.3 — PIN visível e colaborador sem senha
No modo Local e no Compartilhado (após configurar os mesmos PINs na Netlify), selecione o perfil e informe a chave correspondente:

| Perfil | Chave demonstrativa |
|---|---|
| CEO | 123 |
| RH | 456 |
| Profissional de SST | 789 |
| Colaborador | Não exige chave |

O campo do PIN mostra os números enquanto são digitados, usa teclado numérico em celular e limita a entrada a 3 dígitos. É limpo ao trocar de perfil ou após o login. O colaborador entra sem senha, inclusive no modo Compartilhado. Os PINs são apenas para uma demonstração: são fáceis de descobrir e não impedem a personificação de um gestor por alguém que saiba ou adivinhe o código. Nunca use dados reais. O servidor ainda controla os módulos acessíveis por perfil. A versão 6.3 reutiliza a base da família 6.x sem apagar registros.

### Recursos da versão 6.1 — abertura cinematográfica
- Abertura de cinco segundos em verde e branco, com três poses do técnico de SST negro em cartoon 3D (entrada, ajuste do capacete e cumprimento), partículas, símbolos de prevenção, bem-estar e tecnologia e revelação da marca. Trata-se de ilustrações com animações CSS; não utiliza um vídeo ou modelo 3D em tempo real.
- Slogan: “Conectando pessoas, tecnologia e prevenção.”
- Som curto sintetizado e original, opcional, acionado somente pelo botão Ativar som. Não há reprodução automática. Pular abertura ou pressionar Esc encerra a animação e libera o login. A preferência de movimento reduzido do sistema dispensa a intro. A abertura não depende de conexão, API ou arquivo externo.
- Avatar do chat e jogo foi atualizado para combinar com o mascote negro da intro.
- A versão 6.1 mantém as chaves locais e a base compartilhada da 6.0, sem redefinir os registros. Instalações novas permanecem vazias.

### Recursos preservados da versão 6.0
- Identidade visual verde e branca, personagem original cartoon de técnico em SST no assistente e na abertura. Avatar é ilustrativo; o chat é um assistente educacional, não um profissional humano.
- A abertura utiliza os mesmos arquivos autocontidos do aplicativo, atualizados na versão 6.1.
- Missão SST: jogo educativo para SST, RH e colaboradores. Cada missão sorteia 10 dos 15 cenários, embaralha opções, dá 100 pontos por acerto, registra sequência e apresenta explicações, referências temáticas e revisão ao final. Funciona offline, sem API. A pontuação existe apenas na sessão do jogo, não é enviada ao servidor nem contabilizada como registro operacional; não certifica treinamento.
- Os módulos mapa interativo, matriz 5 × 5 e checklist de inspeção foram removidos, também dos indicadores, exportação e armazenamento ativo. As comunicações de riscos continuam disponíveis, com prioridade preliminar. O QR Code por setor continua no módulo de comunicação de riscos.
- O CEO permanece exclusivamente no relatório executivo e na consulta reservada ao canal dentro dele, sem acesso ao jogo.
- A família 6.x começa vazia em uma instalação nova e não migra nem apaga a base das versões anteriores à 6.0.
- A referência educativa do jogo é o portal oficial de NRs do MTE, não a transcrição de itens normativos.

### Teste local (sem conta)
Extraia o ZIP e abra public/index.html em Chrome ou Edge. Escolha Local, nome fictício e perfil. No modo local os perfis CEO, RH e SST exigem seus PINs demonstrativos; colaborador entra sem chave. Os perfis continuam sendo uma simulação de interface. A versão 6.3 utiliza a mesma chave da 6.0, sem apagar os registros existentes. O local de abertura do arquivo e o navegador podem influenciar a disponibilidade do armazenamento local.

### Publicação compartilhada na Netlify (necessária para a turma)
1. Extraia o ZIP. Crie um repositório privado no GitHub e adicione **o conteúdo da raiz extraída** (public, netlify, package.json, netlify.toml). Não coloque chaves secretas no repositório.
2. Na Netlify, importe o repositório como um novo projeto ou vincule-o ao site correto. A configuração netlify.toml indica public como pasta publicada e netlify/functions como pasta das funções; package.json permite instalar @netlify/blobs. Alternativamente, no computador com Node.js, execute npm install e npx netlify-cli login; depois npx netlify-cli link e npx netlify-cli deploy --prod a partir da raiz do projeto, confirmando o site correto.
3. Na configuração das variáveis de ambiente do site Netlify, substitua os valores anteriores de SST_CODE_CEO, SST_CODE_RH e SST_CODE_SST por três PINs distintos de exatamente 3 dígitos (por exemplo, 123, 456 e 789, respectivamente). Mantenha as variáveis no escopo Functions. SST_CODE_COLAB não é mais necessário e pode ser excluído; a nova versão ignora seu valor. Não publique dados reais e não use esses PINs como autenticação de uma empresa.
4. Publique novamente após a configuração. Abra o endereço do site, escolha Compartilhado, selecione o perfil e informe o código correspondente. Ao cadastrar um risco como colaborador e abrir o painel como SST em outro dispositivo, confirme o aumento dos indicadores (atualização em até aproximadamente seis segundos enquanto a aba estiver ativa e sem janela de edição).
5. O servidor cria o armazenamento vazio na primeira gravação. Não há botão de limpar dados compartilhados: isso evita apagar registros da turma. Uma nova implantação da mesma versão e site mantém a base compartilhada; a 6.3 reaproveita explicitamente a base da 6.0/6.1, separada das anteriores; para uma demonstração nova e vazia, use um novo site ou administre a base Blobs com cuidado.
6. Se aparecer "Modo compartilhado não configurado", confira as três variáveis e se as funções foram implantadas. A publicação manual arrastando somente public não implanta as funções; serve apenas para modo Local.

### Perfis (códigos validados no servidor)
- CEO: entra diretamente no relatório executivo, com todos os gráficos, análise por IA e exportação PDF. Não recebe dados individuais dos módulos operacionais. Dentro do relatório há um botão separado para consultar os textos do canal confidencial, somente leitura. Não tem acesso à biblioteca/chat, ao jogo, aos cadastros ou às notificações.
- Profissional de SST: acesso geral, registros, jogo educativo, EPIs, treinamentos, DDS, relatório executivo, consultas às NRs e tratamento dos relatos.
- RH: bem-estar e psicossociais, com indicadores dessas áreas, biblioteca/assistente, jogo educativo e canal confidencial; pode ler e atualizar o status dos relatos. Não tem relatório executivo nem gráficos gerais.
- Colaborador: registro de riscos, ocorrências, bem-estar, questionário e canal confidencial, biblioteca/assistente e jogo educativo; não lê os registros ou relatos dos outros usuários.
- PINs compartilhados de três dígitos são proteção demonstrativa muito fraca, não contas individuais nem autenticação adequada para dados reais. No modo local o controle de acesso é apenas uma simulação de interface, pois os registros ficam no navegador. Não use dados pessoais, médicos, reais da empresa ou identificáveis. Após atualizar a página é necessário entrar novamente.

### Relatório executivo com IA (CEO e SST)
- O painel calcula números, gráficos por módulo, riscos, ocorrências, evolução de registros, bem-estar, psicossociais, EPI, capacitações e status do canal.
- O resumo automático funciona sem chave e não é chamado de IA. Para gerar uma análise com a IA, entre no modo compartilhado e clique no botão correspondente. A função de servidor valida o código e perfil e consulta a própria base, sem confiar nos números enviados pelo navegador.
- A função usa OPENAI_API_KEY e OPENAI_MODEL (se configurado) descritos abaixo. Apenas números e categorias fixas do painel são enviados à API, sem relatos, nomes, IDs, fotos ou registros individuais. O texto gerado precisa de revisão; não é laudo ou avaliação de conformidade. Análises são geradas sob demanda e sinalizadas quando os indicadores mudam.
- O PDF inclui gráficos e a análise atual (ou resumo automático). Não imprime os textos do canal. O CSV operacional, exclusivo do SST, exclui o canal. Ele pode ser importado manualmente no Power BI, sem conexão direta ao serviço.

### Canal confidencial (demonstração)
- Colaborador, RH e SST podem enviar relato fictício, escolhendo tema e descrição curta. O nome de apresentação, identificação, setor e anexos não são anexados automaticamente ao relato.
- RH e SST leem e alteram apenas o status (Recebido, Em análise, Encerrado); a descrição original não pode ser editada. CEO consulta os relatos somente em uma caixa reservada dentro do relatório: não edita nem abre a tela de gestão.
- Colaborador não recebe a lista de relatos. Nenhuma descrição é enviada à IA ou incluída no PDF ou CSV; somente números agregados são incluídos no relatório executivo.
- Não use como canal de denúncia real. O protótipo não oferece anonimato absoluto, autenticação individual, auditoria de produção, criptografia ponta a ponta ou garantias operacionais de confidencialidade. Use exclusivamente situações fictícias.

### SST Assistente com IA online
A biblioteca de NR-1 a NR-38 possui finalidade, principais temas e exemplo. NR-2 e NR-27 estão claramente marcadas como revogadas. As respostas da biblioteca são resumos próprios, não a íntegra e não confirmam itens específicos.
Para IA que consulta o MTE e fontes oficiais:
1. Crie uma chave em https://platform.openai.com/api-keys. Verifique faturamento e limites do projeto; a assinatura do ChatGPT não inclui necessariamente uso de API.
2. Na Netlify, configure OPENAI_API_KEY no escopo Functions. Opcional: OPENAI_MODEL (padrão gpt-5-mini, deve suportar web_search). Não deixe a chave em arquivos públicos. A IA usa os PINs dos perfis RH/SST no modo compartilhado. Colaboradores podem usar a biblioteca sem código. Para liberar a IA online a colaboradores e usuários do modo local, configure SST_CHAT_ACCESS_CODE (mínimo 12 caracteres, mantenha secreto), um código separado para evitar acesso anônimo à API paga.
3. Publique novamente. Em modo compartilhado, para RH e SST, a IA é usada por padrão; colaboradores podem ativá-la com o código separado, sem senha de login; pode desativá-la para consultar a biblioteca offline. O serviço faz pesquisa oficial, referências clicáveis e explicações estruturadas. Se a chave estiver ausente, houver erro ou não forem encontradas referências oficiais, haverá aviso e resposta alternativa local. Não há garantia de que o modelo resolva toda questão ou encontre todo item/anexo. Perguntas são enviadas à API externa; não informe dados reais. O histórico de chat compartilhado permanece apenas na sessão do dispositivo, não no banco central. A API pode gerar custos; configure limites e não distribua códigos publicamente.

### Roteiro de apresentação
- Entre como colaborador e comunique risco em Produção. O CEO/SST de outra aba/dispositivo vê o aumento do contador.
- SST abre Detalhes > Editar para revisar prioridade preliminar e status dos riscos. O mapa interativo, a matriz 5 × 5 e o checklist de inspeção foram removidos a pedido.
- Envie um relato fictício no canal confidencial. Em outra sessão, verifique como RH/SST conseguem ler e atualizar o status. CEO só consulta o relato dentro do relatório; colaborador não tem acesso à lista.
- Em Comunicação de riscos, clique em QR Code por setor e gere QR Code usando o endereço HTTPS da publicação. Baixe PNG; ao escanear, o colaborador abre o formulário daquele setor após entrar.
- Cadastre entrada e entrega de EPI; saldo é calculado pelas movimentações e não permite estoque negativo. CA não é validado junto ao MTE.
- Registre treinamento ou DDS, participantes fictícios, data e situação.
- RH responde ou acompanha bem-estar e psicossociais. Questionário próprio, não validado e não diagnóstico. Não cite pessoas.
- Em Relatório executivo, CEO/SST visualizam gráficos, cartões e evolução, e solicitam análise por IA com a chave configurada; Salvar PDF abre impressão do navegador, escolha Salvar como PDF. CSV para Power BI (SST): Desktop > Obter dados > Texto/CSV, selecione arquivo, separador ; e UTF-8, ajuste data_iso como Data e quantidade como número. Crie gráfico por categoria, setor, data e prioridade. Atualize reexportando e substituindo o CSV. Não é conexão em tempo real ao Power BI.
- A ausência de registros não comprova ausência de risco.

### Fontes
- Ministério do Trabalho e Emprego: https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/
- Netlify Blobs: https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- OpenAI web search: https://developers.openai.com/api/docs/guides/tools-web-search

### Atualizar um site já publicado
Extraia o pacote 6.3 e envie os arquivos e pastas da raiz ao mesmo repositório sst-conecta, substituindo os existentes. Não envie o ZIP. Na Netlify, edite as três variáveis conforme a seção de publicação e faça uma nova implantação após alterar os valores. Durante a atualização o modo compartilhado pode ficar indisponível até o código e os PINs estarem alinhados. O endereço e a base do mesmo site permanecem os mesmos.

### Testes e limites
Testes de lógica com DOM simulado (node build.cjs e node test-ui.cjs): PINs no formulário de login, PINs cruzados e incorretos rejeitados, colaborador sem PIN, troca de modo/perfil, inicialização, 11 telas, abertura e opção de pular (node test-intro.cjs: temporizador, escape, som opt-in e movimento reduzido), base inicial vazia, 38 explicações, geração de QR, jogo (rodada completa, pontuação, respostas erradas, reinício), estoque e indicadores, exportação, acesso exclusivo do CEO ao relatório, consulta reservada do canal e perfis. Teste de backend com armazenamento simulado (node test-state.mjs): códigos por perfil, autorização, concorrência, conflitos e estoque. Testes de funções de IA com API simulada (node test-ai.mjs e node test-executive.mjs), incluindo bloqueio por perfil, uso de dados agregados e ausência de textos confidenciais na solicitação à IA. Verificação de sintaxe. A estrutura HTML e hashes CSP foram conferidos. Não foi possível executar teste visual real em navegador nem chamada real da Netlify Blobs e OpenAI sem deploy e chave. O teste da publicação e impressão PDF deve ser realizado na sua conta. Não substitui PGR, laudos, registros oficiais, análise técnica, inspeções regulamentares ou investigações.
