export default {
  games: {
    devine: 'Devine le métier',
    vraifaux: 'Vrai ou faux',
    duel: 'Duel de salaires',
  },
  head: {
    eyebrow: 'Les jeux des métiers',
    title: 'Découvre des métiers en jouant',
    text: 'Trois jeux courts, cinq questions chacun. Tu peux rejouer autant que tu veux : les questions changent à chaque partie.',
  },
  tabsAria: 'Choisir un jeu',
  failed: 'Impossible de préparer une partie. Réessaie dans un instant.',
  progress: 'Question {current} / {total}',
  score: 'Score : {score}',
  true: 'Vrai',
  false: 'Faux',
  salaryLine: '{salaire} brut / mois',
  correct: 'Bravo, c’est juste !',
  wrong: 'Pas tout à fait…',
  liked: 'Dans mes favoris',
  addFav: 'Ajouter {nom} à mes favoris',
  seeScore: 'Voir mon score',
  next: 'Question suivante',
  end: {
    title: '{score} / {total} bonnes réponses',
    good: 'Tu connais bien les métiers ! Essaie un autre jeu pour en découvrir d’autres.',
    other: 'Chaque partie t’apprend quelque chose. Relance ou essaie un autre jeu.',
    reward: '+{xp} XP pour ce premier jeu terminé !',
    noReward: 'Partie terminée. Tu peux rejouer sans limite.',
    replay: 'Rejouer',
  },
  prompts: {
    devine: 'Quel métier correspond à cette description ?',
    duel: 'Quel métier gagne le plus au démarrage ?',
    vfSalary: 'Un·e {nom} gagne en général environ {salaire} brut par mois au début.',
    vfAfter: 'Après la 3ème, pour devenir {nom}, on peut passer par : {apres}',
  },
  explain: {
    salaryTrue: 'Vrai. C’est un ordre de grandeur pour ce métier ({salaire} brut / mois au départ).',
    salaryFalse:
      'Faux. Au début, c’est plutôt {salaire} brut / mois. {other} correspond à un autre métier.',
    afterTrue: 'Vrai. Voie conseillée : {apres}',
    afterFalse:
      'Faux. Cette formation prépare plutôt à un autre métier : {nom}. Pour {job} : {apres}',
    duel: '{winnerEmoji} {winner} : {winnerSalaire} brut / mois, contre {loserSalaire} pour {loser}.',
  },
};
