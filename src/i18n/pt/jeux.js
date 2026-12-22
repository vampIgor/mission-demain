export default {
  games: {
    devine: 'Adivinha a profissão',
    vraifaux: 'Verdadeiro ou falso',
    duel: 'Duelo de salários',
  },
  head: {
    eyebrow: 'Os jogos das profissões',
    title: 'Descobre profissões a jogar',
    text: 'Três jogos curtos, cinco perguntas cada. Podes jogar outra vez quantas vezes quiseres: as perguntas mudam a cada partida.',
  },
  tabsAria: 'Escolher um jogo',
  failed: 'Não foi possível preparar uma partida. Tenta outra vez daqui a pouco.',
  progress: 'Pergunta {current} / {total}',
  score: 'Pontuação: {score}',
  true: 'Verdadeiro',
  false: 'Falso',
  salaryLine: '{salaire} bruto / mês',
  correct: 'Parabéns, está certo!',
  wrong: 'Não é bem assim…',
  liked: 'Nos meus favoritos',
  addFav: 'Adicionar {nom} aos meus favoritos',
  seeScore: 'Ver a minha pontuação',
  next: 'Pergunta seguinte',
  end: {
    title: '{score} / {total} respostas certas',
    good: 'Conheces bem as profissões! Experimenta outro jogo para descobrires outras.',
    other: 'Cada partida ensina-te alguma coisa. Joga outra vez ou experimenta outro jogo.',
    reward: '+{xp} XP pelo primeiro jogo concluído!',
    noReward: 'Partida concluída. Podes jogar sem limite.',
    replay: 'Jogar outra vez',
  },
  prompts: {
    devine: 'Que profissão corresponde a esta descrição?',
    duel: 'Que profissão ganha mais no início?',
    vfSalary: 'Um(a) {nom} ganha em geral cerca de {salaire} bruto por mês no início.',
    vfAfter: 'Depois do 9.º ano, para seres {nom}, pode-se passar por: {apres}',
  },
  explain: {
    salaryTrue: 'Verdadeiro. É um valor aproximado para esta profissão ({salaire} bruto / mês no início).',
    salaryFalse:
      'Falso. No início, é mais {salaire} bruto / mês. {other} corresponde a outra profissão.',
    afterTrue: 'Verdadeiro. Via aconselhada: {apres}',
    afterFalse:
      'Falso. Esta formação prepara antes para outra profissão: {nom}. Para {job}: {apres}',
    duel: '{winnerEmoji} {winner}: {winnerSalaire} bruto / mês, contra {loserSalaire} para {loser}.',
  },
};
