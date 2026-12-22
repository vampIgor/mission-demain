export default {
  dim: {
    R: {
      label: 'Fazer e manipular',
      short: 'Concreto',
      archetype: 'Construtor(a)',
      summary: 'Gostas do concreto: construir, manipular, ver o resultado das tuas mãos.',
      desc: 'Preferes agir, testar, construir. As ferramentas, as máquinas e o trabalho manual falam contigo.',
    },
    I: {
      label: 'Compreender e analisar',
      short: 'Curioso(a)',
      archetype: 'Explorador(a)',
      summary: 'Gostas de compreender, de procurar e de resolver enigmas.',
      desc: 'Fazes perguntas, gostas das ciências, da lógica e das investigações.',
    },
    A: {
      label: 'Criar e imaginar',
      short: 'Criativo(a)',
      archetype: 'Criativo(a)',
      summary: 'Gostas de imaginar, de te exprimir e de criar coisas novas.',
      desc: 'Tens ideias a mais na cabeça. Desenho, escrita, música, vídeo ou design: gostas de dar forma às tuas ideias.',
    },
    S: {
      label: 'Ajudar e acompanhar',
      short: 'Humano',
      archetype: 'Ajudante',
      summary: 'Gostas de ouvir, de ajudar e de cuidar dos outros.',
      desc: 'Estás atento(a) aos outros. Explicar, cuidar, acompanhar dá-te energia.',
    },
    E: {
      label: 'Convencer e liderar',
      short: 'Líder',
      archetype: 'Líder',
      summary: 'Gostas de convencer, de organizar projetos e de guiar os outros.',
      desc: 'Tomas facilmente o teu lugar num grupo. Vender, defender uma ideia ou conduzir um projeto motiva-te.',
    },
    C: {
      label: 'Organizar e gerir',
      short: 'Metódico(a)',
      archetype: 'Organizador(a)',
      summary: 'Gostas do método, dos números e das coisas bem arrumadas.',
      desc: 'És fiável e rigoroso(a). Planear, classificar e seguir regras precisas tranquiliza-te.',
    },
  },
  quiz: {
    questions: {
      q1: 'Arranjar, construir ou fabricar uma coisa com as minhas mãos.',
      q2: 'Procurar compreender como as coisas funcionam, fazer experiências ou investigações.',
      q3: 'Desenhar, escrever, filmar, tocar música ou imaginar histórias.',
      q4: 'Ajudar alguém, ouvi-lo, explicar-lhe uma coisa ou cuidar dele.',
      q5: 'Organizar um projeto, convencer os outros ou falar à frente de um grupo.',
      q6: 'Arrumar, planear, gerir um orçamento ou fazer tabelas bem limpas.',
      q7: 'Usar ferramentas, máquinas ou material técnico.',
      q8: 'Resolver problemas de matemática, de lógica ou enigmas.',
      q9: 'Criar um logótipo, um site, um cartaz ou um vídeo.',
      q10: 'Trabalhar com crianças, alunos, doentes ou pessoas idosas.',
      q11: 'Vender um produto, defender uma ideia ou dirigir uma equipa.',
      q12: 'Seguir instruções precisas, classificar informações ou tratar de contas.',
    },
    answers: {
      a0: { label: 'Nada', hint: 'Não gosto disto' },
      a1: { label: 'Um pouco', hint: 'De vez em quando' },
      a2: { label: 'Depende', hint: 'Nem sim, nem não' },
      a3: { label: 'Bastante', hint: 'Gosto bem' },
      a4: { label: 'Adoro', hint: 'Gostava de fazer muitas vezes' },
    },
    subjects: {
      maths: 'Matemática',
      francais: 'Francês',
      histoire: 'História e geografia',
      langues: 'Línguas vivas',
      sciences: 'Ciências (PC / SVT)',
      techno: 'Tecnologia',
      arts: 'Artes plásticas',
      musique: 'Música',
      eps: 'EPS',
      info: 'Informática / programação',
    },
    voiePrefs: {
      general: {
        label: 'Liceu geral',
        desc: 'Disciplinas gerais e 3 disciplinas de especialidade a escolher no 11.º ano.',
      },
      techno: {
        label: 'Liceu tecnológico',
        desc: 'Disciplinas concretas e aplicadas: STMG, STI2D, ST2S, STD2A…',
      },
      pro: {
        label: 'Liceu profissional ou CAP',
        desc: 'Uma profissão em mente, com muita prática e estágios.',
      },
      unsure: {
        label: 'Ainda não sei',
        desc: 'É normal! Vemos juntos o que te pode servir.',
      },
    },
  },
  quetes: {
    quiz: {
      title: 'Faz o teste de 3 minutos',
      hint: 'Responde às perguntas para descobrires o teu perfil.',
      cta: 'Fazer o teste',
      ctaDone: 'Ver o meu perfil',
      short: 'Fazer o teste',
      shortDone: 'Perfil',
    },
    metiers: {
      title: 'Acrescenta 3 profissões aos teus favoritos',
      hint: 'No teu perfil ou em Profissões, toca no coração de uma profissão de que gostes.',
      cta: 'Explorar as profissões',
      short: 'Explorar',
    },
    packs: {
      title: 'Assinala 2 percursos que te agradem',
      hint: 'Põe um coração nas especialidades e famílias de profissões que te atraem.',
      cta: 'Ver os percursos',
      short: 'Percursos',
    },
    search: {
      title: 'Procura os liceus à tua volta',
      hint: 'Indica o teu código postal ou a tua morada no separador Liceus.',
      cta: 'Procurar um liceu',
      short: 'Procurar',
    },
    lycees: {
      title: 'Guarda 2 liceus na tua lista',
      hint: 'Toca em « Guardar este liceu » nos liceus que te agradam.',
      cta: 'Ver os liceus',
      short: 'Liceus',
    },
    jeux: {
      title: 'Experimenta 2 jogos de descoberta',
      hint: 'Adivinha a profissão, Verdadeiro ou falso, Duelo de salários: escolhe o teu jogo no separador Profissões.',
      cta: 'Jogar',
      short: 'Jogar',
    },
    missions: {
      title: 'Supera 2 missões do dado',
      hint: 'Lança o dado da orientação e supera os desafios propostos.',
      cta: 'Lançar o dado',
      short: 'O dado',
    },
  },
  badges: {
    first: { label: 'Primeiro passo', desc: 'Teste concluído' },
    explorer: { label: 'Explorador(a)', desc: '3 profissões favoritas' },
    coeur: { label: 'Escolha do coração', desc: '2 percursos de que gostaste' },
    chasseur: { label: 'Caçador(a) de liceus', desc: 'Pesquisa lançada' },
    liste: { label: 'Lista pronta', desc: '2 liceus guardados' },
    des: { label: 'Dado lançado', desc: '1 missão superada' },
    joueur: { label: 'Espírito de jogador', desc: '2 jogos descobertos' },
    mission: { label: 'Mission Demain', desc: 'Nível máximo atingido' },
  },
  missions: {
    interview: {
      title: 'Faz perguntas a um adulto sobre a sua profissão',
      text: 'Pergunta-lhe o que gosta, o que é difícil e como chegou lá.',
    },
    'portes-ouvertes': {
      title: 'Descobre um dia aberto num liceu',
      text: 'Procura a data do dia aberto de um liceu perto de ti.',
    },
    entourage: {
      title: 'Pergunta a 2 pessoas próximas o que sabiam no 9.º ano',
      text: 'Talvez tivessem as mesmas dúvidas que tu.',
    },
    'metier-inconnu': {
      title: 'Descobre uma profissão que não conhecias',
      text: 'Olha para a profissão que saiu no dado e procura uma informação surpreendente sobre ela.',
    },
    'prof-principal': {
      title: 'Prepara uma pergunta para o teu diretor de turma',
      text: 'Escreve-a no telemóvel ou no caderno antes da próxima aula.',
    },
    'trois-lycees': {
      title: 'Compara 3 liceus à tua volta',
      text: 'Anota o que gostas mais e porquê.',
    },
    'psy-en': {
      title: 'Fala das tuas pistas com um adulto que saiba ouvir',
      text: 'Diretor de turma, psy-EN, CPE ou CIO: faz uma pergunta sobre a tua orientação.',
    },
    stage: {
      title: 'Encontra uma profissão para observar mais tarde',
      text: 'Pensa num estágio ou numa mini-empresa numa área que te atrai.',
    },
    specs: {
      title: 'Procura uma especialidade ligada à tua disciplina preferida',
      text: 'No Onisep ou na ficha de um liceu, vê que especialidades existem.',
    },
    video: {
      title: 'Vê um vídeo sobre uma profissão que te desperta curiosidade',
      text: 'Uma reportagem ou um testemunho de 3 minutos chega.',
    },
    avocat: {
      title: 'Defende uma via que não é a tua primeira escolha',
      text: 'Encontra um bom argumento para cada via: geral, tecnológica, profissional.',
    },
    reve: {
      title: 'Imagina o teu dia daqui a 3 anos',
      text: 'Onde estás? O que fazes? Escreve-o em 2 frases.',
    },
  },
  levels: {
    curieux: 'Curioso(a)',
    explorateur: 'Explorador(a)',
    pisteur: 'Rastreador(a)',
    decideur: 'Decisor(a)',
    mission: 'Mission Demain',
  },
  metiers: {
    mecanicien: {
      nom: 'Mecânico(a) de automóveis',
      pitch: 'Diagnosticar e reparar carros, motas ou veículos pesados.',
      apres: 'CAP ou Bac pro Métiers de l’automobile, depois BTS.',
      quotidien:
        'Diagnosticar uma avaria, substituir peças, experimentar o veículo e explicar a reparação ao cliente.',
      salaire: '1 900 – 2 300 €',
    },
    menuisier: {
      nom: 'Marceneiro(a)',
      pitch: 'Fabricar e montar móveis, janelas e estruturas de madeira.',
      apres: 'CAP Menuisier, Bac pro Menuiserie.',
      quotidien:
        'Tirar as medidas, cortar e montar a madeira e depois instalar móveis, janelas ou escadas em casa do cliente.',
      salaire: '1 850 – 2 300 €',
    },
    electricien: {
      nom: 'Eletricista',
      pitch: 'Instalar, manter e reparar redes e equipamentos elétricos.',
      apres: 'CAP ou Bac pro Métiers de l’électricité.',
      quotidien:
        'Passar cabos, instalar tomadas e quadros elétricos e depois verificar que tudo funciona em segurança.',
      salaire: '1 900 – 2 400 €',
    },
    cuisinier: {
      nom: 'Cozinheiro(a)',
      pitch: 'Criar pratos, trabalhar os produtos e gerir o serviço na cozinha.',
      apres: 'CAP Cuisine, Bac pro Cuisine.',
      quotidien:
        'Preparar os produtos, cozinhar os pratos à medida que são pedidos e arrumar a cozinha respeitando a higiene.',
      salaire: '1 800 – 2 300 €',
    },
    paysagiste: {
      nom: 'Paisagista',
      pitch: 'Criar e cuidar de jardins e espaços verdes.',
      apres: 'Bac pro Aménagements paysagers, BTS.',
      quotidien:
        'Preparar os solos, plantar, podar e cuidar de jardins, parques ou espaços verdes.',
      salaire: '1 800 – 2 200 €',
    },
    maintenance: {
      nom: 'Técnico(a) de manutenção',
      pitch: 'Prevenir avarias e reparar as máquinas de uma fábrica.',
      apres: 'Bac pro Maintenance, BTS Maintenance.',
      quotidien:
        'Vigiar as máquinas, detetar uma avaria e repará-la depressa para evitar a paragem da fábrica.',
      salaire: '2 000 – 2 500 €',
    },
    pompier: {
      nom: 'Bombeiro(a)',
      pitch: 'Socorrer, proteger as pessoas e intervir em incêndios.',
      apres: 'Recrutamento depois do bac ou do 9.º ano (JSP), concurso.',
      quotidien:
        'Intervir em incêndios, acidentes e socorro a pessoas, e treinar entre duas intervenções.',
      salaire: '2 000 – 2 500 €',
    },
    ingenieur: {
      nom: 'Engenheiro(a)',
      pitch: 'Conceber e melhorar produtos, edifícios ou sistemas.',
      apres: 'Bac général (Maths, PC, SI ou NSI), depois escola de engenharia.',
      quotidien:
        'Estudar uma necessidade, desenhar uma solução, calcular a sua resistência e acompanhar a produção.',
      salaire: '2 800 – 3 600 €',
    },
    medecin: {
      nom: 'Médico(a)',
      pitch: 'Examinar, diagnosticar e tratar os pacientes.',
      apres: 'Bac général (Maths, PC, SVT), depois PASS / LAS.',
      quotidien:
        'Ouvir o paciente, fazer o diagnóstico, receitar um tratamento e acompanhar os cuidados.',
      salaire: '3 800 – 4 800 €',
    },
    labo: {
      nom: 'Técnico(a) de laboratório',
      pitch: 'Realizar análises e experiências para a investigação ou a saúde.',
      apres: 'Bac techno STL, BTS ou BUT.',
      quotidien: 'Preparar amostras, lançar análises e registar os resultados com precisão.',
      salaire: '1 900 – 2 300 €',
    },
    dev: {
      nom: 'Programador(a) web',
      pitch: 'Criar sites e aplicações com código.',
      apres: 'Bac général (Maths, NSI), STI2D, depois BTS SIO ou BUT.',
      quotidien: 'Escrever código, testar um site ou uma aplicação e corrigir os bugs.',
      salaire: '2 400 – 3 000 €',
    },
    chercheur: {
      nom: 'Investigador(a)',
      pitch: 'Fazer perguntas e procurar novos conhecimentos.',
      apres: 'Bac général, licenciatura, mestrado, doutoramento.',
      quotidien:
        'Ler os trabalhos existentes, fazer experiências, analisar os resultados e publicar as suas descobertas.',
      salaire: '2 300 – 2 800 €',
    },
    veterinaire: {
      nom: 'Veterinário(a)',
      pitch: 'Tratar os animais e aconselhar os seus donos.',
      apres: 'Bac général (Maths, PC, SVT), depois concurso.',
      quotidien: 'Examinar os animais, tratar feridas, vacinar e tranquilizar os donos.',
      salaire: '2 500 – 3 200 €',
    },
    data: {
      nom: 'Analista de dados',
      pitch: 'Encontrar tendências nos dados para ajudar a decidir.',
      apres: 'Bac général (Maths, NSI, SES), depois licenciatura ou escola.',
      quotidien: 'Limpar dados, criar gráficos e explicar à equipa o que mostram.',
      salaire: '2 600 – 3 200 €',
    },
    graphiste: {
      nom: 'Designer gráfico(a)',
      pitch: 'Criar logótipos, cartazes e identidades visuais.',
      apres: 'Bac STD2A, BTS Design graphique.',
      quotidien:
        'Trocar ideias com o cliente, procurar ideias, desenhar maquetes e retocá-las até ao resultado final.',
      salaire: '1 900 – 2 400 €',
    },
    architecte: {
      nom: 'Arquiteto(a)',
      pitch: 'Imaginar e desenhar edifícios e espaços.',
      apres: 'Bac général ou STD2A, depois escola de arquitetura.',
      quotidien:
        'Ouvir o projeto, desenhar as plantas, cumprir as regras de construção e acompanhar a obra.',
      salaire: '2 300 – 2 900 €',
    },
    video: {
      nom: 'Editor(a) de vídeo',
      pitch: 'Contar uma história com imagens e som.',
      apres: 'Bac général ou techno, BTS Audiovisuel.',
      quotidien:
        'Selecionar as imagens, cortar os planos, acrescentar som e efeitos para contar uma história.',
      salaire: '1 900 – 2 400 €',
    },
    musicien: {
      nom: 'Músico(a)',
      pitch: 'Compor, tocar e dar vida à música.',
      apres: 'Bac S2TMD, conservatório, escolas de música.',
      quotidien:
        'Ensaiar, compor, tocar em concerto ou gravar temas e, por vezes, dar aulas.',
      salaire: '1 600 – 2 500 €',
    },
    journaliste: {
      nom: 'Jornalista',
      pitch: 'Procurar a informação e contá-la com palavras, imagens ou som.',
      apres: 'Bac général (HLP, LLCER, HGGSP), licenciatura, escola de jornalismo.',
      quotidien:
        'Procurar uma informação, verificar os factos, entrevistar testemunhas e escrever ou gravar um tema.',
      salaire: '2 100 – 2 600 €',
    },
    designer: {
      nom: 'Designer de produto',
      pitch: 'Imaginar objetos ao mesmo tempo bonitos e práticos.',
      apres: 'Bac STD2A, depois BTS ou escola de design.',
      quotidien: 'Observar os usos, desenhar objetos, fabricar maquetes e testá-las.',
      salaire: '2 000 – 2 500 €',
    },
    styliste: {
      nom: 'Estilista / Criador(a) de moda',
      pitch: 'Desenhar e fabricar roupa e coleções.',
      apres: 'Bac STD2A, BTS Métiers de la mode.',
      quotidien:
        'Procurar tendências, desenhar modelos, escolher os tecidos e apresentar uma coleção.',
      salaire: '1 900 – 2 400 €',
    },
    infirmier: {
      nom: 'Enfermeiro(a)',
      pitch: 'Tratar os pacientes e acompanhá-los no dia a dia.',
      apres: 'Bac général, ST2S ou Bac pro ASSP, depois IFSI.',
      quotidien:
        'Receber o paciente, fazer os cuidados, dar os medicamentos e registar a sua evolução.',
      salaire: '2 000 – 2 500 €',
    },
    enseignant: {
      nom: 'Professor(a)',
      pitch: 'Transmitir saberes e ajudar os alunos a progredir.',
      apres: 'Bac général, licenciatura, concurso de professorado.',
      quotidien:
        'Preparar as aulas, explicar, pôr os alunos a trabalhar e avaliar os seus progressos.',
      salaire: '2 100 – 2 500 €',
    },
    educateur: {
      nom: 'Educador(a) especializado(a)',
      pitch: 'Acompanhar crianças ou adultos em dificuldade.',
      apres: 'Bac général ou ST2S, depois diploma estatal.',
      quotidien:
        'Encontrar os jovens, organizar atividades e acompanhá-los nos seus projetos.',
      salaire: '1 900 – 2 400 €',
    },
    'aide-soignant': {
      nom: 'Auxiliar de saúde',
      pitch: 'Cuidar dos pacientes e ajudá-los nos gestos do dia a dia.',
      apres: 'Bac pro ASSP ou Bac général, depois formação de auxiliar de saúde.',
      quotidien:
        'Ajudar os pacientes a levantar-se, a lavar-se e a comer, e transmitir as informações à equipa.',
      salaire: '1 800 – 2 100 €',
    },
    'assistant-social': {
      nom: 'Assistente social',
      pitch: 'Ouvir as pessoas e ajudá-las a encontrar soluções.',
      apres: 'Bac général ou ST2S, depois diploma estatal.',
      quotidien:
        'Ouvir as pessoas, estudar a sua situação e orientá-las para os apoios certos.',
      salaire: '2 000 – 2 400 €',
    },
    psy: {
      nom: 'Psicólogo(a)',
      pitch: 'Ouvir e acompanhar as pessoas nas suas dificuldades.',
      apres: 'Bac général, licenciatura em psicologia, mestrado.',
      quotidien:
        'Receber pessoas, ouvi-las e ajudá-las a compreender o que vivem, com testes se necessário.',
      salaire: '2 200 – 2 800 €',
    },
    kine: {
      nom: 'Fisioterapeuta',
      pitch: 'Ajudar os pacientes a recuperar os movimentos através de exercícios.',
      apres: 'Bac général (Maths, PC, SVT) ou ST2S, depois IFMK.',
      quotidien:
        'Avaliar as dificuldades de movimento, mandar fazer exercícios e acompanhar os progressos do paciente.',
      salaire: '2 100 – 2 700 €',
    },
    commercial: {
      nom: 'Comercial',
      pitch: 'Vender produtos ou serviços e construir uma relação com o cliente.',
      apres: 'Bac STMG ou Bac général (SES, Maths), BTS NDRC.',
      quotidien: 'Prospear clientes, apresentar-lhes um produto e negociar uma venda.',
      salaire: '2 100 – 2 800 €',
    },
    'chef-projet': {
      nom: 'Gestor(a) de projeto',
      pitch: 'Organizar, planear e coordenar um projeto e a sua equipa.',
      apres: 'Bac général ou STMG, depois licenciatura ou escola.',
      quotidien:
        'Definir as etapas, repartir o trabalho, cumprir os prazos e resolver os problemas.',
      salaire: '2 600 – 3 300 €',
    },
    entrepreneur: {
      nom: 'Empreendedor(a)',
      pitch: 'Criar a sua empresa e desenvolver uma ideia.',
      apres: 'Bac général ou STMG, depois experiência + formação.',
      quotidien:
        'Encontrar uma ideia, testar o mercado, gerir os clientes e as finanças da sua empresa.',
      salaire: 'Variável',
    },
    avocat: {
      nom: 'Advogado(a)',
      pitch: 'Defender os interesses dos seus clientes e explicar a lei.',
      apres: 'Bac général (HGGSP, SES, HLP), licenciatura em direito, mestrado.',
      quotidien:
        'Estudar um processo, procurar os textos de lei e pleitear para defender o seu cliente.',
      salaire: '2 500 – 3 500 €',
    },
    communication: {
      nom: 'Gestor(a) de comunicação',
      pitch: 'Dar a conhecer uma marca, uma ideia ou um evento.',
      apres: 'Bac général (SES, LLCER, HLP) ou STMG, BTS Com.',
      quotidien:
        'Preparar uma campanha, escrever mensagens e escolher os canais certos para chegar ao público.',
      salaire: '2 000 – 2 500 €',
    },
    hotelier: {
      nom: 'Hoteleiro(a) / Restaurador(a)',
      pitch: 'Receber clientes e gerir um estabelecimento ou um restaurante.',
      apres: 'Bac techno STHR, BTS Hôtellerie-restauration.',
      quotidien:
        'Receber os clientes, coordenar a equipa e gerir o orçamento do estabelecimento.',
      salaire: '2 000 – 2 600 €',
    },
    comptable: {
      nom: 'Contabilista',
      pitch: 'Manter as contas e verificar os números de uma empresa.',
      apres: 'Bac STMG (CFE), depois BTS Comptabilité.',
      quotidien:
        'Registar as faturas, verificar as contas e preparar as declarações da empresa.',
      salaire: '2 000 – 2 500 €',
    },
    'assistant-direction': {
      nom: 'Assistente de direção',
      pitch: 'Organizar a agenda, as reuniões e a informação de um responsável.',
      apres: 'Bac STMG, Bac pro AGOrA, BTS Support à l’action managériale.',
      quotidien: 'Gerir a agenda, preparar as reuniões e redigir as atas.',
      salaire: '2 000 – 2 500 €',
    },
    banquier: {
      nom: 'Consultor(a) bancário(a)',
      pitch: 'Aconselhar os clientes e gerir as suas contas e os seus projetos.',
      apres: 'Bac STMG ou général, BTS Banque.',
      quotidien:
        'Receber os clientes, estudar os seus projetos e propor produtos ou créditos adequados.',
      salaire: '2 100 – 2 600 €',
    },
    logisticien: {
      nom: 'Logístico(a)',
      pitch: 'Organizar o transporte e o armazenamento de mercadorias.',
      apres: 'Bac pro Logistique, BTS Transport.',
      quotidien: 'Planear as entregas, acompanhar os stocks e organizar o armazém.',
      salaire: '1 900 – 2 300 €',
    },
    gestionnaire: {
      nom: 'Gestor(a) administrativo(a)',
      pitch: 'Tratar processos, correspondência e dados com rigor.',
      apres: 'Bac pro AGOrA, Bac STMG, BTS.',
      quotidien:
        'Arquivar processos, atualizar os dados e responder aos pedidos administrativos.',
      salaire: '1 900 – 2 300 €',
    },
  },
  packs: {
    'sciences-ingenierie': {
      nom: 'Ciências, matemática & engenharia',
      tagline: 'Para compreender o mundo e conceber soluções.',
      specs: {
        s1: 'Matemática',
        s2: 'Física e Química',
        s3: 'Ciências da engenharia (ou NSI)',
      },
      examples: 'Engenheiro(a), arquiteto(a), técnico(a), investigador(a)',
    },
    'sante-vivant': {
      nom: 'Saúde & vida',
      tagline: 'Para tratar, compreender o corpo e a natureza.',
      specs: {
        s1: 'Matemática',
        s2: 'Física e Química',
        s3: 'Ciências da vida e da Terra (SVT)',
      },
      examples: 'Médico(a), enfermeiro(a), fisioterapeuta, veterinário(a)',
    },
    numerique: {
      nom: 'Digital & dados',
      tagline: 'Para programar, analisar e criar com o digital.',
      specs: {
        s1: 'Matemática',
        s2: 'Digital e ciências informáticas (NSI)',
        s3: 'Física e Química (ou SES)',
      },
      examples: 'Programador(a), analista de dados, especialista em cibersegurança',
    },
    'eco-droit': {
      nom: 'Economia, gestão & direito',
      tagline: 'Para compreender as empresas e a sociedade.',
      specs: {
        s1: 'Ciências económicas e sociais (SES)',
        s2: 'Matemática',
        s3: 'História-geografia, geopolítica e ciências políticas (HGGSP)',
      },
      examples: 'Advogado(a), gestor(a) de projeto, consultor(a) bancário(a), empreendedor(a)',
    },
    'lettres-langues': {
      nom: 'Letras, línguas & comunicação',
      tagline: 'Para ler, escrever, falar e transmitir.',
      specs: {
        s1: 'Humanidades, literatura e filosofia (HLP)',
        s2: 'Línguas, literaturas e culturas estrangeiras (LLCER)',
        s3: 'Inglês mundo contemporâneo (AMC) ou HGGSP',
      },
      examples: 'Jornalista, tradutor(a), professor(a), gestor(a) de comunicação',
    },
    'arts-design': {
      nom: 'Artes, design & arquitetura',
      tagline: 'Para criar, desenhar e imaginar espaços.',
      specs: {
        s1: 'Artes visuais',
        s2: 'HLP ou LLCER',
        s3: 'Opção artes (ou Ciências da engenharia)',
      },
      examples: 'Designer gráfico(a), designer, arquiteto(a), estilista',
    },
    'sport-sante': {
      nom: 'Desporto, saúde & corpo',
      tagline: 'Para praticar desporto, transmitir e cuidar.',
      specs: {
        s1: 'SVT',
        s2: 'Física e Química',
        s3: 'Opção EPS (EPPCS) ou Matemática',
      },
      examples: 'Professor(a) de EPS, fisioterapeuta, treinador(a), bombeiro(a)',
    },
    'sciences-humaines': {
      nom: 'Ciências humanas & sociedade',
      tagline: 'Para compreender as pessoas e o mundo em que vivemos.',
      specs: {
        s1: 'Ciências económicas e sociais (SES)',
        s2: 'HGGSP',
        s3: 'HLP',
      },
      examples: 'Psicólogo(a), educador(a), assistente social, investigador(a)',
    },
    stmg: {
      full: 'Ciências e tecnologias da gestão e da administração',
      desc: 'Gestão, comércio, direito, recursos humanos: estudos concretos virados para a empresa.',
      examples: 'Comercial, contabilista, gestor(a) de projeto, empreendedor(a)',
    },
    sti2d: {
      full: 'Ciências e tecnologias da indústria e do desenvolvimento sustentável',
      desc: 'Energia, mecânica, eletrónica, digital: para conceber e testar objetos técnicos.',
      examples: 'Técnico(a), engenheiro(a), programador(a), especialista em energias',
    },
    st2s: {
      full: 'Ciências e tecnologias da saúde e do social',
      desc: 'Saúde, social, biologia: para trabalhar junto das pessoas e nos cuidados.',
      examples: 'Enfermeiro(a), educador(a), assistente social, auxiliar de saúde',
    },
    stl: {
      full: 'Ciências e tecnologias de laboratório',
      desc: 'Experiências, química, biologia: para trabalhar em laboratório ou nas ciências.',
      examples: 'Técnico(a) de laboratório, investigador(a), profissões da saúde',
    },
    std2a: {
      full: 'Ciências e tecnologias do design e das artes aplicadas',
      desc: 'Design, moda, espaço, comunicação visual: para criar de forma aplicada.',
      examples: 'Designer gráfico(a), designer, estilista, arquiteto(a) de interiores',
    },
    sthr: {
      full: 'Ciências e tecnologias da hotelaria e da restauração',
      desc: 'Cozinha, serviço, acolhimento, gestão: para as profissões da hotelaria e da restauração.',
      examples: 'Cozinheiro(a), hoteleiro(a), gerente de restaurante',
    },
    s2tmd: {
      full: 'Ciências e tecnologias do teatro, da música e da dança',
      desc: 'Para os alunos que já praticam a sério música, dança ou teatro.',
      examples: 'Músico(a), artista de palco, professor(a) de música',
    },
    stav: {
      full: 'Ciências e tecnologias da agronomia e do mundo vivo',
      desc: 'Agricultura, animais, ambiente: em liceu agrícola.',
      examples: 'Paisagista, técnico(a) agrícola, veterinário(a) (mais tarde)',
    },
    industrie: {
      nom: 'Indústria & manutenção',
      desc: 'Fabricar, montar, manter e reparar máquinas ou produtos.',
      examples: 'Técnico(a) de manutenção, operador(a), caldeireiro(a)',
    },
    batiment: {
      nom: 'Construção & obras públicas',
      desc: 'Construir, renovar e preparar edifícios e estradas.',
      examples: 'Marceneiro(a), eletricista, pedreiro(a), canalizador(a)',
    },
    'numerique-pro': {
      nom: 'Digital & eletrónica',
      desc: 'Instalar, reparar e pôr a funcionar equipamentos digitais.',
      examples: 'Técnico(a) informático(a), eletricista, instalador(a) de redes',
    },
    auto: {
      nom: 'Automóvel & transporte',
      desc: 'Reparar veículos ou organizar o transporte e a logística.',
      examples: 'Mecânico(a), bate-chapas, condutor(a), logístico(a)',
    },
    'sante-social-pro': {
      nom: 'Saúde, social & apoio à pessoa',
      desc: 'Ajudar as pessoas no dia a dia: crianças, pacientes, idosos.',
      examples: 'Auxiliar de saúde, auxiliar de educação, apoio domiciliário',
    },
    commerce: {
      nom: 'Comércio, vendas & acolhimento',
      desc: 'Receber, aconselhar e vender produtos ou serviços.',
      examples: 'Vendedor(a), funcionário(a) de supermercado, rececionista',
    },
    'gestion-pro': {
      nom: 'Gestão, administração & logística',
      desc: 'Organizar processos, stocks e fluxos com método.',
      examples: 'Assistente administrativo(a), gestor(a) de stocks, armazeneiro(a)',
    },
    'hotellerie-pro': {
      nom: 'Hotelaria, restauração & turismo',
      desc: 'Cozinhar, servir e receber clientes na restauração ou na hotelaria.',
      examples: 'Cozinheiro(a), empregado(a) de mesa, barman, rececionista',
    },
    agriculture: {
      nom: 'Agricultura, natureza & animais',
      desc: 'Trabalhar com animais, plantas e o ambiente.',
      examples: 'Paisagista, tratador(a) de animais, técnico(a) agrícola',
    },
    artisanat: {
      nom: 'Ofícios de arte, moda & artesanato',
      desc: 'Criar e fabricar à mão: roupas, objetos, decoração.',
      examples: 'Estilista, estofador(a), ebanista, pasteleiro(a)',
    },
  },
  photos: {
    mecanicien: 'Um mecânico repara um carro numa oficina.',
    menuisier: 'Um marceneiro trabalha a madeira na sua oficina.',
    electricien: 'Um eletricista instala cabos numa sala técnica.',
    cuisinier: 'Cozinheiros fardados preparam pratos numa cozinha de restaurante.',
    paysagiste:
      'Um grande jardim cuidado, com árvores podadas e um relvado, no meio da cidade.',
    maintenance: 'Braços robóticos trabalham numa linha de montagem de uma fábrica.',
    pompier: 'Um bombeiro com fato de proteção e capacete, pronto a intervir.',
    ingenieur: 'Uma engenheira trabalha numa sala de testes com equipamentos técnicos.',
    medecin: 'Um médico examina o tórax de uma paciente com um estetoscópio.',
    labo: 'Uma técnica de laboratório prepara amostras na bancada.',
    dev: 'Um ecrã de computador mostra linhas de código.',
    chercheur: 'Um investigador de bata trabalha num laboratório de biotecnologia.',
    veterinaire: 'Uma veterinária examina um animal num consultório.',
    data: 'Um computador portátil mostra gráficos e estatísticas.',
    graphiste: 'Um escritório de design gráfico com dois ecrãs de computador ligados.',
    architecte: 'Um arquiteto desenha plantas na sua secretária, rodeado de documentos.',
    video: 'Um editor de vídeo trabalha diante de vários ecrãs de montagem.',
    musicien: 'Um músico canta em palco diante de um público.',
    journaliste: 'Um jornalista repórter segura um microfone diante de uma câmara.',
    designer: 'Uma mão desenha maquetes numa folha pousada numa secretária.',
    styliste:
      'Uma costureira trabalha à máquina de costura na sua oficina, rodeada de tecidos coloridos.',
    infirmier: 'Uma enfermeira mede a tensão a um paciente num quarto de hospital.',
    enseignant:
      'Um professor dá uma aula de matemática diante de um quadro, num anfiteatro.',
    educateur:
      'Um animador de pé fala com um grupo de jovens sentados em círculo numa sala.',
    'aide-soignant': 'Uma auxiliar de saúde ajuda uma pessoa idosa no seu quarto.',
    'assistant-social':
      'Uma assistente social rodeada de crianças e habitantes num bairro.',
    psy: 'Uma psicóloga escolar ouve crianças que lhe mostram os seus desenhos, em grupo.',
    kine: 'Um fisioterapeuta trata a perna de um paciente deitado numa maca.',
    commercial: 'Uma comercial trabalha na sua secretária com um computador e dossiês.',
    'chef-projet':
      'Um gestor de projeto de capacete fala com a sua equipa diante de uma obra.',
    entrepreneur: 'Um espaço de trabalho partilhado com pessoas ao computador portátil.',
    avocat: 'Uma advogada de toga sentada na sua secretária.',
    communication:
      'Uma equipa de comunicação trabalha à volta de uma mesa com computadores.',
    hotelier:
      'A receção de um hotel com um balcão comprido de madeira e uma sala de acolhimento.',
    comptable: 'Uma mão verifica gráficos financeiros impressos com um lápis.',
    'assistant-direction':
      'Uma assistente de direção trabalha na sua secretária com um computador e um telefone.',
    banquier: 'Uma consultora bancária sorri a uma cliente ao balcão de um banco.',
    logisticien: 'Um armazém logístico com estantes cheias de bobinas de cabos.',
    gestionnaire: 'Uma gestora administrativa trabalha diante do ecrã num escritório luminoso.',
  },
  liensMetier: {
    onisep: 'Ficha da profissão no Onisep',
    formations: 'As formações depois do 9.º ano',
  },
};
