export default {
  games: {
    devine: 'Adivina la profesión',
    vraifaux: 'Verdadero o falso',
    duel: 'Duelo de salarios',
  },
  head: {
    eyebrow: 'Los juegos de profesiones',
    title: 'Descubre profesiones jugando',
    text: 'Tres juegos cortos, cinco preguntas cada uno. Puedes volver a jugar tantas veces como quieras: las preguntas cambian en cada partida.',
  },
  tabsAria: 'Elegir un juego',
  failed: 'No se pudo preparar una partida. Inténtalo de nuevo en un momento.',
  progress: 'Pregunta {current} / {total}',
  score: 'Puntuación: {score}',
  true: 'Verdadero',
  false: 'Falso',
  salaryLine: '{salaire} brutos / mes',
  correct: '¡Genial, correcto!',
  wrong: 'No del todo…',
  liked: 'En mis favoritos',
  addFav: 'Añadir {nom} a mis favoritos',
  seeScore: 'Ver mi puntuación',
  next: 'Siguiente pregunta',
  end: {
    title: '{score} / {total} respuestas correctas',
    good: '¡Conoces bien las profesiones! Prueba otro juego para descubrir más.',
    other: 'Cada partida te enseña algo. Vuelve a jugar o prueba otro juego.',
    reward: '¡+{xp} XP por este primer juego terminado!',
    noReward: 'Partida terminada. Puedes volver a jugar sin límite.',
    replay: 'Volver a jugar',
  },
  prompts: {
    devine: '¿Qué profesión corresponde a esta descripción?',
    duel: '¿Qué profesión gana más al empezar?',
    vfSalary: 'Un profesional como {nom} gana en general unos {salaire} brutos al mes al principio.',
    vfAfter: 'Después de 3ème, para ser {nom}, se puede pasar por: {apres}',
  },
  explain: {
    salaryTrue: 'Verdadero. Es un orden de magnitud para esta profesión ({salaire} brutos / mes al principio).',
    salaryFalse:
      'Falso. Al principio son más bien {salaire} brutos / mes. {other} corresponde a otra profesión.',
    afterTrue: 'Verdadero. Vía recomendada: {apres}',
    afterFalse:
      'Falso. Esta formación prepara más bien para otra profesión: {nom}. Para {job}: {apres}',
    duel: '{winnerEmoji} {winner}: {winnerSalaire} brutos / mes, frente a {loserSalaire} de {loser}.',
  },
};
