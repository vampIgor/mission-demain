export default {
  games: {
    devine: 'Beruf erraten',
    vraifaux: 'Richtig oder falsch',
    duel: 'Gehaltsduell',
  },
  head: {
    eyebrow: 'Die Berufsspiele',
    title: 'Entdecke Berufe beim Spielen',
    text: 'Drei kurze Spiele, je fünf Fragen. Du kannst so oft spielen, wie du willst: Die Fragen wechseln jede Runde.',
  },
  tabsAria: 'Ein Spiel wählen',
  failed: 'Eine Runde konnte nicht vorbereitet werden. Versuche es gleich noch einmal.',
  progress: 'Frage {current} / {total}',
  score: 'Punkte: {score}',
  true: 'Richtig',
  false: 'Falsch',
  salaryLine: '{salaire} brutto / Monat',
  correct: 'Bravo, stimmt!',
  wrong: 'Nicht ganz…',
  liked: 'In meinen Favoriten',
  addFav: '{nom} zu meinen Favoriten hinzufügen',
  seeScore: 'Meine Punkte ansehen',
  next: 'Nächste Frage',
  end: {
    title: '{score} / {total} richtige Antworten',
    good: 'Du kennst dich gut mit Berufen aus! Probier ein anderes Spiel, um mehr zu entdecken.',
    other: 'Jede Runde bringt dir etwas bei. Starte neu oder probier ein anderes Spiel.',
    reward: '+{xp} XP für dein erstes beendetes Spiel!',
    noReward: 'Runde beendet. Du kannst ohne Limit weiterspielen.',
    replay: 'Nochmal spielen',
  },
  prompts: {
    devine: 'Welcher Beruf passt zu dieser Beschreibung?',
    duel: 'Welcher Beruf verdient am Anfang mehr?',
    vfSalary: 'Ein·e {nom} verdient am Anfang meist etwa {salaire} brutto pro Monat.',
    vfAfter: 'Nach der 9. Klasse kann man {nom} werden über: {apres}',
  },
  explain: {
    salaryTrue: 'Richtig. Das ist ein Richtwert für diesen Beruf ({salaire} brutto / Monat am Anfang).',
    salaryFalse:
      'Falsch. Am Anfang sind es eher {salaire} brutto / Monat. {other} gehört zu einem anderen Beruf.',
    afterTrue: 'Richtig. Empfohlener Weg: {apres}',
    afterFalse:
      'Falsch. Diese Ausbildung führt eher zu einem anderen Beruf: {nom}. Für {job}: {apres}',
    duel: '{winnerEmoji} {winner}: {winnerSalaire} brutto / Monat, gegenüber {loserSalaire} für {loser}.',
  },
};
