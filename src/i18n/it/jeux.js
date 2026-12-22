export default {
  games: {
    devine: 'Indovina il mestiere',
    vraifaux: 'Vero o falso',
    duel: 'Sfida di stipendi',
  },
  head: {
    eyebrow: 'I giochi dei mestieri',
    title: 'Scopri i mestieri giocando',
    text: 'Tre giochi brevi, cinque domande ciascuno. Puoi rigiocare tutte le volte che vuoi: le domande cambiano a ogni partita.',
  },
  tabsAria: 'Scegli un gioco',
  failed: 'Impossibile preparare una partita. Riprova tra un attimo.',
  progress: 'Domanda {current} / {total}',
  score: 'Punteggio: {score}',
  true: 'Vero',
  false: 'Falso',
  salaryLine: '{salaire} lordi / mese',
  correct: 'Bravo, giusto!',
  wrong: 'Non proprio…',
  liked: 'Nei miei preferiti',
  addFav: 'Aggiungi {nom} ai miei preferiti',
  seeScore: 'Vedi il mio punteggio',
  next: 'Domanda successiva',
  end: {
    title: '{score} / {total} risposte giuste',
    good: 'Conosci bene i mestieri! Prova un altro gioco per scoprirne altri.',
    other: 'Ogni partita ti insegna qualcosa. Ricomincia o prova un altro gioco.',
    reward: '+{xp} XP per questo primo gioco completato!',
    noReward: 'Partita finita. Puoi rigiocare senza limiti.',
    replay: 'Rigioca',
  },
  prompts: {
    devine: 'Quale mestiere corrisponde a questa descrizione?',
    duel: 'Quale mestiere guadagna di più all’inizio?',
    vfSalary: 'Un/a {nom} guadagna in genere circa {salaire} lordi al mese all’inizio.',
    vfAfter: 'Dopo la terza media, per diventare {nom} si può passare da: {apres}',
  },
  explain: {
    salaryTrue:
      'Vero. È un ordine di grandezza per questo mestiere ({salaire} lordi / mese all’inizio).',
    salaryFalse:
      'Falso. All’inizio sono piuttosto {salaire} lordi / mese. {other} corrisponde a un altro mestiere.',
    afterTrue: 'Vero. Percorso consigliato: {apres}',
    afterFalse:
      'Falso. Questo percorso prepara piuttosto a un altro mestiere: {nom}. Per {job}: {apres}',
    duel: '{winnerEmoji} {winner}: {winnerSalaire} lordi / mese, contro {loserSalaire} per {loser}.',
  },
};
