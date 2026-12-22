export default {
  games: {
    devine: 'Guess the career',
    vraifaux: 'True or false',
    duel: 'Salary duel',
  },
  head: {
    eyebrow: 'Career games',
    title: 'Discover careers by playing',
    text: 'Three short games, five questions each. You can play again as much as you like: the questions change every game.',
  },
  tabsAria: 'Choose a game',
  failed: 'Could not prepare a game. Try again in a moment.',
  progress: 'Question {current} / {total}',
  score: 'Score: {score}',
  true: 'True',
  false: 'False',
  salaryLine: '{salaire} gross / month',
  correct: 'Well done, that’s right!',
  wrong: 'Not quite…',
  liked: 'In my favourites',
  addFav: 'Add {nom} to my favourites',
  seeScore: 'See my score',
  next: 'Next question',
  end: {
    title: '{score} / {total} correct answers',
    good: 'You know careers well! Try another game to discover more.',
    other: 'Every game teaches you something. Play again or try another game.',
    reward: '+{xp} XP for finishing your first game!',
    noReward: 'Game over. You can play again as many times as you like.',
    replay: 'Play again',
  },
  prompts: {
    devine: 'Which career matches this description?',
    duel: 'Which career earns more at the start?',
    vfSalary: 'A {nom} generally earns about {salaire} gross per month at the start.',
    vfAfter: 'After 3ème, to become {nom}, you can go through: {apres}',
  },
  explain: {
    salaryTrue:
      'True. That’s a rough estimate for this career ({salaire} gross / month at the start).',
    salaryFalse:
      'False. At the start, it’s more like {salaire} gross / month. {other} is another career.',
    afterTrue: 'True. Recommended route: {apres}',
    afterFalse:
      'False. That course prepares for another career: {nom}. For {job}: {apres}',
    duel: '{winnerEmoji} {winner}: {winnerSalaire} gross / month, against {loserSalaire} for {loser}.',
  },
};
