export default {
  dim: {
    R: {
      label: 'Herstellen & Handwerken',
      short: 'Praktisch',
      archetype: 'Baumeister',
      summary: 'Du magst Konkretes: bauen, anfassen, mit den Händen etwas herstellen.',
      desc: 'Du handelst lieber, testest und baust. Werkzeuge, Maschinen und Handarbeit liegen dir.',
    },
    I: {
      label: 'Verstehen & Analysieren',
      short: 'Neugierig',
      archetype: 'Entdecker',
      summary: 'Du magst es, Dinge zu verstehen, zu suchen und Rätsel zu lösen.',
      desc: 'Du stellst Fragen, magst Naturwissenschaften, Logik und Ermittlungen.',
    },
    A: {
      label: 'Gestalten & Erfinden',
      short: 'Kreativ',
      archetype: 'Kreativer Kopf',
      summary: 'Du erfindest gern, drückst dich aus und schaffst Neues.',
      desc: 'Du hast viele Ideen. Zeichnen, Schreiben, Musik, Video oder Design: Du gibst deinen Ideen gern eine Form.',
    },
    S: {
      label: 'Helfen & Begleiten',
      short: 'Menschlich',
      archetype: 'Helfer',
      summary: 'Du hörst gern zu, hilfst und kümmerst dich um andere.',
      desc: 'Du achtest auf andere. Erklären, pflegen, begleiten gibt dir Energie.',
    },
    E: {
      label: 'Überzeugen & Führen',
      short: 'Führung',
      archetype: 'Leitungstyp',
      summary: 'Du überzeugst gern, organisierst Projekte und nimmst andere mit.',
      desc: 'In einer Gruppe findest du schnell deinen Platz. Verkaufen, eine Idee verteidigen oder ein Projekt leiten motiviert dich.',
    },
    C: {
      label: 'Organisieren & Verwalten',
      short: 'Methodisch',
      archetype: 'Organisationstalent',
      summary: 'Du magst Methode, Zahlen und Dinge, die ordentlich sortiert sind.',
      desc: 'Du bist zuverlässig und genau. Planen, sortieren und klare Regeln befolgen geben dir Sicherheit.',
    },
  },
  quiz: {
    questions: {
      q1: 'Etwas mit den Händen reparieren, bauen oder herstellen.',
      q2: 'Verstehen wollen, wie die Dinge funktionieren, Experimente oder Umfragen machen.',
      q3: 'Zeichnen, schreiben, filmen, Musik machen oder sich Geschichten ausdenken.',
      q4: 'Jemandem helfen, zuhören, etwas erklären oder sich um ihn kümmern.',
      q5: 'Ein Projekt organisieren, andere überzeugen oder vor einer Gruppe sprechen.',
      q6: 'Aufräumen, planen, ein Budget verwalten oder ordentliche Tabellen machen.',
      q7: 'Werkzeuge, Maschinen oder technisches Material benutzen.',
      q8: 'Mathe-, Logikaufgaben oder Rätsel lösen.',
      q9: 'Ein Logo, eine Website, ein Plakat oder ein Video erstellen.',
      q10: 'Mit Kindern, Schülern, Patienten oder älteren Menschen arbeiten.',
      q11: 'Ein Produkt verkaufen, eine Idee verteidigen oder ein Team leiten.',
      q12: 'Genaue Anweisungen befolgen, Informationen sortieren oder Buch führen.',
    },
    answers: {
      a0: { label: 'Gar nicht', hint: 'Das gefällt mir nicht' },
      a1: { label: 'Ein bisschen', hint: 'Ab und zu' },
      a2: { label: 'Kommt drauf an', hint: 'Weder ja noch nein' },
      a3: { label: 'Eher ja', hint: 'Mag ich ganz gern' },
      a4: { label: 'Total gern', hint: 'Würde ich oft machen wollen' },
    },
    subjects: {
      maths: 'Mathematik',
      francais: 'Französisch',
      histoire: 'Geschichte-Erdkunde',
      langues: 'Fremdsprachen',
      sciences: 'Naturwissenschaften (PC / SVT)',
      techno: 'Technik',
      arts: 'Kunst',
      musique: 'Musik',
      eps: 'Sport',
      info: 'Informatik / Programmieren',
    },
    voiePrefs: {
      general: {
        label: 'Allgemeinbildendes Gymnasium',
        desc: 'Allgemeine Fächer und 3 Spezialfächer, die du in der 1ère wählst.',
      },
      techno: {
        label: 'Technologisches Gymnasium',
        desc: 'Praxisnaher, angewandter Unterricht: STMG, STI2D, ST2S, STD2A…',
      },
      pro: {
        label: 'Berufsbildendes Gymnasium oder CAP',
        desc: 'Ein Beruf im Kopf, mit viel Praxis und Praktika.',
      },
      unsure: {
        label: 'Ich weiß es noch nicht',
        desc: 'Das ist normal! Wir schauen zusammen, was zu dir passen könnte.',
      },
    },
  },
  quetes: {
    quiz: {
      title: 'Mach den Test in 3 Minuten',
      hint: 'Beantworte die Fragen und finde dein Profil heraus.',
      cta: 'Test machen',
      ctaDone: 'Mein Profil ansehen',
      short: 'Test machen',
      shortDone: 'Profil',
    },
    metiers: {
      title: 'Füge 3 Berufe zu deinen Favoriten hinzu',
      hint: 'Tippe in deinem Profil oder unter „Berufe“ auf das Herz bei einem Beruf, der dir gefällt.',
      cta: 'Berufe entdecken',
      short: 'Entdecken',
    },
    packs: {
      title: 'Merke dir 2 Ausbildungswege, die dir gefallen',
      hint: 'Gib Spezialisierungen und Berufsfamilien, die dich ansprechen, ein Herz.',
      cta: 'Ausbildungswege ansehen',
      short: 'Ausbildungswege',
    },
    search: {
      title: 'Suche Gymnasien in deiner Nähe',
      hint: 'Gib deine Postleitzahl oder Adresse im Tab „Gymnasien“ ein.',
      cta: 'Gymnasium suchen',
      short: 'Suchen',
    },
    lycees: {
      title: 'Speichere 2 Gymnasien in deiner Liste',
      hint: 'Tippe bei Gymnasien, die dich ansprechen, auf „Merken“.',
      cta: 'Gymnasien ansehen',
      short: 'Gymnasien',
    },
    jeux: {
      title: 'Probiere 2 Entdeckungsspiele aus',
      hint: 'Beruf erraten, Richtig oder falsch, Gehaltsduell: Wähle dein Spiel im Tab „Berufe“.',
      cta: 'Spielen',
      short: 'Spielen',
    },
    missions: {
      title: 'Meistere 2 Würfelmissionen',
      hint: 'Wirf den Orientierungswürfel und schaffe die vorgeschlagenen Herausforderungen.',
      cta: 'Würfel werfen',
      short: 'Würfel',
    },
  },
  badges: {
    first: { label: 'Erster Schritt', desc: 'Test erledigt' },
    explorer: { label: 'Entdecker', desc: '3 Lieblingsberufe' },
    coeur: { label: 'Volltreffer', desc: '2 gemerkte Ausbildungswege' },
    chasseur: { label: 'Gymnasiumsjäger', desc: 'Suche gestartet' },
    liste: { label: 'Liste bereit', desc: '2 Gymnasien gespeichert' },
    des: { label: 'Würfel gefallen', desc: '1 Mission geschafft' },
    joueur: { label: 'Spieltrieb', desc: '2 Spiele entdeckt' },
    mission: { label: 'Mission Demain', desc: 'Höchste Stufe erreicht' },
  },
  missions: {
    interview: {
      title: 'Frag einen Erwachsenen nach seinem Beruf',
      text: 'Frag nach, was er mag, was schwer ist und wie er dorthin gekommen ist.',
    },
    'portes-ouvertes': {
      title: 'Finde einen Tag der offenen Tür',
      text: 'Such das Datum des Tags der offenen Tür eines Gymnasiums in deiner Nähe.',
    },
    entourage: {
      title: 'Frag 2 Menschen aus deinem Umfeld, was sie in der 9. Klasse wussten',
      text: 'Vielleicht hatten sie dieselben Zweifel wie du.',
    },
    'metier-inconnu': {
      title: 'Entdecke einen Beruf, den du nicht kanntest',
      text: 'Schau dir den Beruf an, den der Würfel geworfen hat, und such etwas Überraschendes darüber.',
    },
    'prof-principal': {
      title: 'Bereite eine Frage für deine Klassenlehrkraft vor',
      text: 'Schreib sie vor der nächsten Stunde ins Handy oder ins Heft.',
    },
    'trois-lycees': {
      title: 'Vergleiche 3 Gymnasien in deiner Nähe',
      text: 'Notiere dir das, das dir am besten gefällt, und warum.',
    },
    'psy-en': {
      title: 'Sprich mit einem Erwachsenen, der zuhört, über deine Ideen',
      text: 'Klassenlehrkraft, psy-EN, CPE oder CIO: Stell eine Frage zu deiner Orientierung.',
    },
    stage: {
      title: 'Finde einen Beruf, den du später mal beobachten kannst',
      text: 'Denk an ein Praktikum oder eine Schülerfirma in einem Bereich, der dich interessiert.',
    },
    specs: {
      title: 'Such ein Spezialfach, das zu deinem Lieblingsfach passt',
      text: 'Schau auf Onisep oder im Profil eines Gymnasiums, welche Spezialfächer es gibt.',
    },
    video: {
      title: 'Schau ein Video über einen Beruf, der dich neugierig macht',
      text: 'Ein Bericht oder ein Erfahrungsbericht von 3 Minuten reicht.',
    },
    avocat: {
      title: 'Verteidige einen Weg, der nicht deine erste Wahl ist',
      text: 'Finde ein gutes Argument für jeden Weg: allgemein, technologisch, berufsbildend.',
    },
    reve: {
      title: 'Stell dir deinen Tag in 3 Jahren vor',
      text: 'Wo bist du? Was machst du? Schreib es in 2 Sätzen.',
    },
  },
  levels: {
    curieux: 'Neugierig',
    explorateur: 'Entdecker',
    pisteur: 'Spürnase',
    decideur: 'Entscheidungstyp',
    mission: 'Mission Demain',
  },
  metiers: {
    mecanicien: {
      nom: 'Kfz-Mechatroniker/in',
      pitch: 'Fehler diagnostizieren und Autos, Motorräder oder Lkw reparieren.',
      apres: 'CAP oder Bac pro Métiers de l’automobile, danach BTS.',
      quotidien:
        'Eine Panne diagnostizieren, Teile wechseln, das Fahrzeug fahren und dem Kunden die Reparatur erklären.',
      salaire: '1.900 – 2.300 €',
    },
    menuisier: {
      nom: 'Tischler/in',
      pitch: 'Möbel, Fenster und Holzkonstruktionen bauen und montieren.',
      apres: 'CAP Menuisier, Bac pro Menuiserie.',
      quotidien:
        'Maß nehmen, Holz zuschneiden und zusammenbauen, dann Möbel, Fenster oder Treppen beim Kunden montieren.',
      salaire: '1.850 – 2.300 €',
    },
    electricien: {
      nom: 'Elektriker/in',
      pitch: 'Stromnetze und elektrische Anlagen installieren, warten und reparieren.',
      apres: 'CAP oder Bac pro Métiers de l’électricité.',
      quotidien:
        'Kabel ziehen, Steckdosen und Verteiler installieren und prüfen, dass alles sicher funktioniert.',
      salaire: '1.900 – 2.400 €',
    },
    cuisinier: {
      nom: 'Koch/Köchin',
      pitch: 'Gerichte kreieren, mit Produkten arbeiten und den Service in der Küche steuern.',
      apres: 'CAP Cuisine, Bac pro Cuisine.',
      quotidien:
        'Produkte vorbereiten, Gerichte auf Bestellung kochen und die Küche unter Hygieneauflagen aufräumen.',
      salaire: '1.800 – 2.300 €',
    },
    paysagiste: {
      nom: 'Landschaftsgärtner/in',
      pitch: 'Gärten und Grünflächen anlegen und pflegen.',
      apres: 'Bac pro Aménagements paysagers, BTS.',
      quotidien:
        'Böden vorbereiten, pflanzen, schneiden und Gärten, Parks oder Grünflächen pflegen.',
      salaire: '1.800 – 2.200 €',
    },
    maintenance: {
      nom: 'Wartungstechniker/in',
      pitch: 'Störungen vorbeugen und Maschinen in einer Fabrik reparieren.',
      apres: 'Bac pro Maintenance, BTS Maintenance.',
      quotidien:
        'Maschinen überwachen, eine Störung erkennen und schnell beheben, damit die Fabrik nicht stillsteht.',
      salaire: '2.000 – 2.500 €',
    },
    pompier: {
      nom: 'Feuerwehrmann/-frau',
      pitch: 'Menschen retten und schützen und bei Bränden eingreifen.',
      apres: 'Einstellung nach dem Bac oder der 9. Klasse (JSP), Auswahlverfahren.',
      quotidien:
        'Bei Bränden, Unfällen und Rettungseinsätzen eingreifen und zwischen den Einsätzen trainieren.',
      salaire: '2.000 – 2.500 €',
    },
    ingenieur: {
      nom: 'Ingenieur/in',
      pitch: 'Produkte, Gebäude oder Systeme entwerfen und verbessern.',
      apres: 'Bac général (Mathe, Physik-Chemie, SI oder NSI), danach Ingenieurschule.',
      quotidien:
        'Einen Bedarf analysieren, eine Lösung zeichnen, ihre Belastbarkeit berechnen und die Fertigung begleiten.',
      salaire: '2.800 – 3.600 €',
    },
    medecin: {
      nom: 'Arzt/Ärztin',
      pitch: 'Patientinnen und Patienten untersuchen, diagnostizieren und behandeln.',
      apres: 'Bac général (Mathe, Physik-Chemie, SVT), dann PASS / LAS.',
      quotidien:
        'Dem Patienten zuhören, eine Diagnose stellen, eine Behandlung verschreiben und die Pflege begleiten.',
      salaire: '3.800 – 4.800 €',
    },
    labo: {
      nom: 'Labortechniker/in',
      pitch: 'Analysen und Experimente für Forschung oder Gesundheit durchführen.',
      apres: 'Bac techno STL, BTS oder BUT.',
      quotidien: 'Proben vorbereiten, Analysen starten und Ergebnisse präzise notieren.',
      salaire: '1.900 – 2.300 €',
    },
    dev: {
      nom: 'Webentwickler/in',
      pitch: 'Websites und Anwendungen mit Code erstellen.',
      apres: 'Bac général (Mathe, NSI), STI2D, dann BTS SIO oder BUT.',
      quotidien: 'Code schreiben, eine Website oder Anwendung testen und Fehler beheben.',
      salaire: '2.400 – 3.000 €',
    },
    chercheur: {
      nom: 'Forscher/in',
      pitch: 'Fragen stellen und neues Wissen suchen.',
      apres: 'Bac général, Licence, Master, Promotion.',
      quotidien:
        'Bestehende Arbeiten lesen, Experimente durchführen, Ergebnisse analysieren und Entdeckungen veröffentlichen.',
      salaire: '2.300 – 2.800 €',
    },
    veterinaire: {
      nom: 'Tierarzt/Tierärztin',
      pitch: 'Tiere behandeln und ihre Halter beraten.',
      apres: 'Bac général (Mathe, Physik-Chemie, SVT), dann Auswahlverfahren.',
      quotidien: 'Tiere untersuchen, Wunden behandeln, impfen und die Halter beruhigen.',
      salaire: '2.500 – 3.200 €',
    },
    data: {
      nom: 'Datenanalyst/in',
      pitch: 'Trends in Daten finden und damit Entscheidungen unterstützen.',
      apres: 'Bac général (Mathe, NSI, SES), dann Licence oder Hochschule.',
      quotidien:
        'Daten bereinigen, Diagramme erstellen und dem Team erklären, was sie zeigen.',
      salaire: '2.600 – 3.200 €',
    },
    graphiste: {
      nom: 'Grafikdesigner/in',
      pitch: 'Logos, Plakate und visuelle Identitäten entwerfen.',
      apres: 'Bac STD2A, BTS Design graphique.',
      quotidien:
        'Sich mit dem Kunden austauschen, Ideen suchen, Entwürfe zeichnen und bis zum Endergebnis überarbeiten.',
      salaire: '1.900 – 2.400 €',
    },
    architecte: {
      nom: 'Architekt/in',
      pitch: 'Gebäude und Räume entwerfen und zeichnen.',
      apres: 'Bac général oder STD2A, dann Architekturschule.',
      quotidien:
        'Das Projekt anhören, Pläne zeichnen, Bauregeln einhalten und die Baustelle begleiten.',
      salaire: '2.300 – 2.900 €',
    },
    video: {
      nom: 'Videoeditor/in',
      pitch: 'Eine Geschichte mit Bildern und Ton erzählen.',
      apres: 'Bac général oder techno, BTS Audiovisuel.',
      quotidien:
        'Bilder sortieren, Einstellungen schneiden, Ton und Effekte hinzufügen, um eine Geschichte zu erzählen.',
      salaire: '1.900 – 2.400 €',
    },
    musicien: {
      nom: 'Musiker/in',
      pitch: 'Musik komponieren, spielen und zum Leben bringen.',
      apres: 'Bac S2TMD, Konservatorium, Musikschulen.',
      quotidien:
        'Proben, komponieren, auf Konzerten spielen oder Stücke aufnehmen und manchmal Unterricht geben.',
      salaire: '1.600 – 2.500 €',
    },
    journaliste: {
      nom: 'Journalist/in',
      pitch: 'Informationen suchen und mit Worten, Bildern oder Ton erzählen.',
      apres: 'Bac général (HLP, LLCER, HGGSP), Licence, Journalistenschule.',
      quotidien:
        'Eine Info suchen, Fakten prüfen, Zeugen befragen und einen Beitrag schreiben oder aufnehmen.',
      salaire: '2.100 – 2.600 €',
    },
    designer: {
      nom: 'Produktdesigner/in',
      pitch: 'Gegenstände entwerfen, die schön und praktisch sind.',
      apres: 'Bac STD2A, dann BTS oder Designschule.',
      quotidien: 'Nutzung beobachten, Objekte zeichnen, Modelle bauen und testen.',
      salaire: '2.000 – 2.500 €',
    },
    styliste: {
      nom: 'Modedesigner/in',
      pitch: 'Kleidung und Kollektionen entwerfen und herstellen.',
      apres: 'Bac STD2A, BTS Métiers de la mode.',
      quotidien: 'Trends suchen, Modelle zeichnen, Stoffe auswählen und eine Kollektion vorstellen.',
      salaire: '1.900 – 2.400 €',
    },
    infirmier: {
      nom: 'Krankenpfleger/in',
      pitch: 'Patienten behandeln und im Alltag begleiten.',
      apres: 'Bac général, ST2S oder Bac pro ASSP, dann IFSI.',
      quotidien:
        'Den Patienten aufnehmen, Pflege durchführen, Medikamente geben und seine Entwicklung notieren.',
      salaire: '2.000 – 2.500 €',
    },
    enseignant: {
      nom: 'Lehrer/in',
      pitch: 'Wissen vermitteln und Schülern helfen, Fortschritte zu machen.',
      apres: 'Bac général, Licence, Auswahlverfahren für das Lehramt.',
      quotidien:
        'Unterricht vorbereiten, erklären, Schüler arbeiten lassen und ihre Fortschritte bewerten.',
      salaire: '2.100 – 2.500 €',
    },
    educateur: {
      nom: 'Sozialpädagoge/-pädagogin',
      pitch: 'Kinder oder Erwachsene in Schwierigkeiten begleiten.',
      apres: 'Bac général oder ST2S, dann staatliches Diplom.',
      quotidien:
        'Junge Menschen treffen, Aktivitäten organisieren und sie bei ihren Projekten begleiten.',
      salaire: '1.900 – 2.400 €',
    },
    'aide-soignant': {
      nom: 'Pflegehelfer/in',
      pitch: 'Patienten pflegen und bei den täglichen Handgriffen helfen.',
      apres: 'Bac pro ASSP oder Bac général, dann Pflegehelfer-Ausbildung.',
      quotidien:
        'Patienten beim Aufstehen, Waschen und Essen helfen und Infos an das Team weitergeben.',
      salaire: '1.800 – 2.100 €',
    },
    'assistant-social': {
      nom: 'Sozialarbeiter/in',
      pitch: 'Menschen zuhören und ihnen helfen, Lösungen zu finden.',
      apres: 'Bac général oder ST2S, dann staatliches Diplom.',
      quotidien:
        'Menschen zuhören, ihre Lage prüfen und sie zu den passenden Hilfen leiten.',
      salaire: '2.000 – 2.400 €',
    },
    psy: {
      nom: 'Psychologe/Psychologin',
      pitch: 'Menschen zuhören und sie in schwierigen Zeiten begleiten.',
      apres: 'Bac général, Psychologie-Licence, Master.',
      quotidien:
        'Menschen empfangen, ihnen zuhören und helfen zu verstehen, was sie erleben, bei Bedarf mit Tests.',
      salaire: '2.200 – 2.800 €',
    },
    kine: {
      nom: 'Physiotherapeut/in',
      pitch: 'Patienten mit Übungen helfen, ihre Beweglichkeit wiederzufinden.',
      apres: 'Bac général (Mathe, Physik-Chemie, SVT) oder ST2S, dann IFMK.',
      quotidien:
        'Bewegungseinschränkungen beurteilen, Übungen machen lassen und die Fortschritte des Patienten begleiten.',
      salaire: '2.100 – 2.700 €',
    },
    commercial: {
      nom: 'Vertriebsmitarbeiter/in',
      pitch: 'Produkte oder Dienstleistungen verkaufen und eine Kundenbeziehung aufbauen.',
      apres: 'Bac STMG oder Bac général (SES, Mathe), BTS NDRC.',
      quotidien: 'Kunden akquirieren, ihnen ein Produkt vorstellen und einen Verkauf verhandeln.',
      salaire: '2.100 – 2.800 €',
    },
    'chef-projet': {
      nom: 'Projektleiter/in',
      pitch: 'Ein Projekt und sein Team organisieren, planen und koordinieren.',
      apres: 'Bac général oder STMG, dann Licence oder Hochschule.',
      quotidien: 'Etappen festlegen, Arbeit verteilen, Termine überwachen und Probleme lösen.',
      salaire: '2.600 – 3.300 €',
    },
    entrepreneur: {
      nom: 'Unternehmer/in',
      pitch: 'Ein eigenes Unternehmen gründen und eine Idee entwickeln.',
      apres: 'Bac général oder STMG, dann Erfahrung + Ausbildungen.',
      quotidien: 'Eine Idee finden, den Markt testen, Kunden und Finanzen des Unternehmens steuern.',
      salaire: 'Variabel',
    },
    avocat: {
      nom: 'Rechtsanwalt/Rechtsanwältin',
      pitch: 'Die Interessen seiner Mandanten verteidigen und das Gesetz erklären.',
      apres: 'Bac général (HGGSP, SES, HLP), Jura-Licence, Master.',
      quotidien:
        'Eine Akte prüfen, Gesetzestexte suchen und plädieren, um seinen Mandanten zu verteidigen.',
      salaire: '2.500 – 3.500 €',
    },
    communication: {
      nom: 'Kommunikationsmitarbeiter/in',
      pitch: 'Eine Marke, eine Idee oder ein Ereignis bekannt machen.',
      apres: 'Bac général (SES, LLCER, HLP) oder STMG, BTS Com.',
      quotidien:
        'Eine Kampagne vorbereiten, Botschaften schreiben und die richtigen Kanäle wählen, um das Publikum zu erreichen.',
      salaire: '2.000 – 2.500 €',
    },
    hotelier: {
      nom: 'Hotelier/Hotelière / Gastronom/in',
      pitch: 'Gäste empfangen und einen Betrieb oder ein Restaurant leiten.',
      apres: 'Bac techno STHR, BTS Hôtellerie-restauration.',
      quotidien: 'Gäste empfangen, das Team koordinieren und das Budget des Betriebs steuern.',
      salaire: '2.000 – 2.600 €',
    },
    comptable: {
      nom: 'Buchhalter/in',
      pitch: 'Die Konten führen und die Zahlen eines Unternehmens prüfen.',
      apres: 'Bac STMG (CFE), dann BTS Comptabilité.',
      quotidien:
        'Rechnungen erfassen, Konten prüfen und die Erklärungen des Unternehmens vorbereiten.',
      salaire: '2.000 – 2.500 €',
    },
    'assistant-direction': {
      nom: 'Assistenz der Geschäftsleitung',
      pitch: 'Terminkalender, Besprechungen und Informationen einer Führungskraft organisieren.',
      apres: 'Bac STMG, Bac pro AGOrA, BTS Support à l’action managériale.',
      quotidien: 'Den Terminkalender verwalten, Besprechungen vorbereiten und Protokolle schreiben.',
      salaire: '2.000 – 2.500 €',
    },
    banquier: {
      nom: 'Bankberater/in',
      pitch: 'Kunden beraten und ihre Konten und Projekte verwalten.',
      apres: 'Bac STMG oder général, BTS Banque.',
      quotidien:
        'Kunden empfangen, ihre Projekte prüfen und passende Produkte oder Kredite vorschlagen.',
      salaire: '2.100 – 2.600 €',
    },
    logisticien: {
      nom: 'Logistiker/in',
      pitch: 'Transport und Lagerung von Waren organisieren.',
      apres: 'Bac pro Logistique, BTS Transport.',
      quotidien: 'Lieferungen planen, Bestände verfolgen und das Lager organisieren.',
      salaire: '1.900 – 2.300 €',
    },
    gestionnaire: {
      nom: 'Verwaltungskraft',
      pitch: 'Akten, Post und Daten sorgfältig bearbeiten.',
      apres: 'Bac pro AGOrA, Bac STMG, BTS.',
      quotidien:
        'Akten ablegen, Daten aktualisieren und Verwaltungsanfragen beantworten.',
      salaire: '1.900 – 2.300 €',
    },
  },
  packs: {
    'sciences-ingenierie': {
      nom: 'Wissenschaft, Mathematik & Technik',
      tagline: 'Um die Welt zu verstehen und Lösungen zu entwerfen.',
      specs: {
        s1: 'Mathematik',
        s2: 'Physik-Chemie',
        s3: 'Ingenieurwissenschaften (oder NSI)',
      },
      examples: 'Ingenieur/in, Architekt/in, Techniker/in, Forscher/in',
    },
    'sante-vivant': {
      nom: 'Gesundheit & Leben',
      tagline: 'Um zu heilen, den Körper und die Natur zu verstehen.',
      specs: {
        s1: 'Mathematik',
        s2: 'Physik-Chemie',
        s3: 'Biologie und Geowissenschaften (SVT)',
      },
      examples: 'Arzt/Ärztin, Krankenpfleger/in, Physiotherapeut/in, Tierarzt/Tierärztin',
    },
    numerique: {
      nom: 'Digital & Daten',
      tagline: 'Um mit digitalen Mitteln zu programmieren, zu analysieren und zu gestalten.',
      specs: {
        s1: 'Mathematik',
        s2: 'Informatik und Digitaltechnik (NSI)',
        s3: 'Physik-Chemie (oder SES)',
      },
      examples: 'Webentwickler/in, Datenanalyst/in, Cybersicherheitsexperte/-expertin',
    },
    'eco-droit': {
      nom: 'Wirtschaft, Management & Recht',
      tagline: 'Um Unternehmen und Gesellschaft zu verstehen.',
      specs: {
        s1: 'Wirtschafts- und Sozialwissenschaften (SES)',
        s2: 'Mathematik',
        s3: 'Geschichte-Erdkunde, Geopolitik und Politikwissenschaft (HGGSP)',
      },
      examples: 'Rechtsanwalt/Rechtsanwältin, Projektleiter/in, Bankberater/in, Unternehmer/in',
    },
    'lettres-langues': {
      nom: 'Literatur, Sprachen & Kommunikation',
      tagline: 'Um zu lesen, zu schreiben, zu sprechen und weiterzugeben.',
      specs: {
        s1: 'Geisteswissenschaften, Literatur und Philosophie (HLP)',
        s2: 'Fremdsprachen, Literaturen und Kulturen (LLCER)',
        s3: 'Englisch in der heutigen Welt (AMC) oder HGGSP',
      },
      examples: 'Journalist/in, Übersetzer/in, Lehrer/in, Kommunikationsmitarbeiter/in',
    },
    'arts-design': {
      nom: 'Kunst, Design & Architektur',
      tagline: 'Um zu schaffen, zu zeichnen und Räume zu entwerfen.',
      specs: {
        s1: 'Bildende Kunst',
        s2: 'HLP oder LLCER',
        s3: 'Kunst-Wahlfach (oder Ingenieurwissenschaften)',
      },
      examples: 'Grafikdesigner/in, Designer/in, Architekt/in, Modedesigner/in',
    },
    'sport-sante': {
      nom: 'Sport, Gesundheit & Körper',
      tagline: 'Um sich zu bewegen, weiterzugeben und sich zu kümmern.',
      specs: {
        s1: 'SVT',
        s2: 'Physik-Chemie',
        s3: 'Sport-Wahlfach (EPPCS) oder Mathematik',
      },
      examples: 'Sportlehrer/in, Physiotherapeut/in, Coach, Feuerwehrmann/-frau',
    },
    'sciences-humaines': {
      nom: 'Human- und Sozialwissenschaften',
      tagline: 'Um Menschen und die Welt zu verstehen, in der wir leben.',
      specs: {
        s1: 'Wirtschafts- und Sozialwissenschaften (SES)',
        s2: 'HGGSP',
        s3: 'HLP',
      },
      examples: 'Psychologe/Psychologin, Sozialpädagoge/-pädagogin, Sozialarbeiter/in, Forscher/in',
    },
    stmg: {
      full: 'Wissenschaft und Technik von Management und Verwaltung',
      desc: 'Management, Handel, Recht, Personalwesen: praxisnahe Studien mit Blick auf Unternehmen.',
      examples: 'Vertriebsmitarbeiter/in, Buchhalter/in, Projektleiter/in, Unternehmer/in',
    },
    sti2d: {
      full: 'Wissenschaft und Technik von Industrie und nachhaltiger Entwicklung',
      desc: 'Energie, Mechanik, Elektronik, Digitales: um technische Objekte zu entwerfen und zu testen.',
      examples: 'Techniker/in, Ingenieur/in, Webentwickler/in, Energieexpertin/Energieexperte',
    },
    st2s: {
      full: 'Wissenschaft und Technik von Gesundheit und Sozialem',
      desc: 'Gesundheit, Soziales, Biologie: für die Arbeit mit Menschen und in der Pflege.',
      examples: 'Krankenpfleger/in, Sozialpädagoge/-pädagogin, Sozialarbeiter/in, Pflegehelfer/in',
    },
    stl: {
      full: 'Laborwissenschaft und -technik',
      desc: 'Experimente, Chemie, Biologie: für die Arbeit im Labor oder in den Wissenschaften.',
      examples: 'Labortechniker/in, Forscher/in, Gesundheitsberufe',
    },
    std2a: {
      full: 'Wissenschaft und Technik von Design und angewandter Kunst',
      desc: 'Design, Mode, Raum, visuelle Kommunikation: um angewandt zu gestalten.',
      examples: 'Grafikdesigner/in, Designer/in, Modedesigner/in, Innenarchitekt/in',
    },
    sthr: {
      full: 'Wissenschaft und Technik von Hotel- und Gaststättenwesen',
      desc: 'Küche, Service, Empfang, Management: für Berufe im Hotel- und Gaststättenwesen.',
      examples: 'Koch/Köchin, Hotelier/Hotelière, Restaurantleiter/in',
    },
    s2tmd: {
      full: 'Wissenschaft und Technik von Theater, Musik und Tanz',
      desc: 'Für Schüler, die Musik, Tanz oder Theater schon ernsthaft betreiben.',
      examples: 'Musiker/in, Bühnenkünstler/in, Musiklehrer/in',
    },
    stav: {
      full: 'Wissenschaft und Technik von Agronomie und Leben',
      desc: 'Landwirtschaft, Tiere, Umwelt: an landwirtschaftlichen Schulen.',
      examples: 'Landschaftsgärtner/in, Landwirtschaftstechniker/in, Tierarzt/Tierärztin (später)',
    },
    industrie: {
      nom: 'Industrie & Wartung',
      desc: 'Maschinen oder Produkte herstellen, montieren, warten und reparieren.',
      examples: 'Wartungstechniker/in, Maschinenbediener/in, Metallbauer/in',
    },
    batiment: {
      nom: 'Bauwesen & Tiefbau',
      desc: 'Gebäude und Straßen bauen, sanieren und gestalten.',
      examples: 'Tischler/in, Elektriker/in, Maurer/in, Klempner/in',
    },
    'numerique-pro': {
      nom: 'Digital & Elektronik',
      desc: 'Digitale Geräte installieren, reparieren und betreiben.',
      examples: 'IT-Techniker/in, Elektriker/in, Netzwerkinstallateur/in',
    },
    auto: {
      nom: 'Automobil & Transport',
      desc: 'Fahrzeuge reparieren oder Transport und Logistik organisieren.',
      examples: 'Kfz-Mechatroniker/in, Karosseriebauer/in, Fahrer/in, Logistiker/in',
    },
    'sante-social-pro': {
      nom: 'Gesundheit, Soziales & Personenbetreuung',
      desc: 'Menschen im Alltag helfen: Kindern, Patienten, älteren Menschen.',
      examples: 'Pflegehelfer/in, Kinderpfleger/in, Betreuungskraft zu Hause',
    },
    commerce: {
      nom: 'Handel, Verkauf & Empfang',
      desc: 'Kunden empfangen, beraten und Produkte oder Dienstleistungen verkaufen.',
      examples: 'Verkäufer/in, Supermarktmitarbeiter/in, Empfangskraft',
    },
    'gestion-pro': {
      nom: 'Management, Verwaltung & Logistik',
      desc: 'Akten, Bestände und Abläufe mit Methode organisieren.',
      examples: 'Verwaltungskraft, Bestandsverwalter/in, Lagerarbeiter/in',
    },
    'hotellerie-pro': {
      nom: 'Hotel, Gastronomie & Tourismus',
      desc: 'In Gastronomie oder Hotel kochen, servieren und Gäste empfangen.',
      examples: 'Koch/Köchin, Kellner/in, Barkeeper/in, Rezeptionist/in',
    },
    agriculture: {
      nom: 'Landwirtschaft, Natur & Tiere',
      desc: 'Mit Tieren, Pflanzen und der Umwelt arbeiten.',
      examples: 'Landschaftsgärtner/in, Tierpfleger/in, Landwirtschaftstechniker/in',
    },
    artisanat: {
      nom: 'Kunsthandwerk, Mode & Handwerk',
      desc: 'Von Hand schaffen und herstellen: Kleidung, Objekte, Dekoration.',
      examples: 'Modedesigner/in, Polsterer/in, Möbeltischler/in, Konditor/in',
    },
  },
  photos: {
    mecanicien: 'Ein Mechaniker repariert ein Auto in einer Werkstatt.',
    menuisier: 'Ein Tischler arbeitet in seiner Werkstatt mit Holz.',
    electricien: 'Ein Elektriker installiert Kabel in einem Technikraum.',
    cuisinier: 'Köche in Arbeitskleidung bereiten in einer Restaurantküche Gerichte zu.',
    paysagiste:
      'Ein großer gepflegter Garten mit beschnittenen Bäumen und einer Wiese mitten in der Stadt.',
    maintenance: 'Roboterarme arbeiten am Fließband in einer Fabrik.',
    pompier: 'Ein Feuerwehrmann in Schutzanzug und Helm, bereit zum Einsatz.',
    ingenieur: 'Eine Ingenieurin arbeitet in einem Prüfraum mit technischen Geräten.',
    medecin: 'Ein Arzt untersucht mit einem Stethoskop den Brustkorb einer Patientin.',
    labo: 'Eine Labortechnikerin bereitet am Labortisch Proben vor.',
    dev: 'Ein Computerbildschirm zeigt Codezeilen.',
    chercheur: 'Ein Forscher im Kittel arbeitet in einem Biotechnologielabor.',
    veterinaire: 'Eine Tierärztin untersucht ein Tier in einer Praxis.',
    data: 'Ein Laptop zeigt Diagramme und Statistiken.',
    graphiste: 'Ein Grafikdesigner-Arbeitsplatz mit zwei eingeschalteten Monitoren.',
    architecte: 'Ein Architekt zeichnet an seinem Schreibtisch von Dokumenten umgeben Pläne.',
    video: 'Ein Videoeditor arbeitet vor mehreren Bildschirmen im Schnittplatz.',
    musicien: 'Ein Musiker singt auf der Bühne vor Publikum.',
    journaliste: 'Ein Reporter hält ein Mikrofon vor eine Kamera.',
    designer: 'Eine Hand zeichnet Entwürfe auf ein Blatt Papier auf einem Schreibtisch.',
    styliste:
      'Eine Schneiderin arbeitet in ihrer Werkstatt an der Nähmaschine, umgeben von bunten Stoffen.',
    infirmier: 'Eine Krankenschwester misst einem Patienten in einem Krankenzimmer den Blutdruck.',
    enseignant: 'Ein Lehrer hält in einem Hörsaal vor einer Tafel einen Mathematikvortrag.',
    educateur:
      'Ein Betreuer steht und spricht mit einer Gruppe Jugendlicher, die im Kreis in einem Raum sitzen.',
    'aide-soignant': 'Eine Pflegekraft hilft einer älteren Person in ihrem Zimmer.',
    'assistant-social':
      'Eine Sozialarbeiterin, umgeben von Kindern und Anwohnern in einem Viertel.',
    psy: 'Eine Schulpsychologin hört Kindern zu, die ihr in einer Gruppe ihre Zeichnungen zeigen.',
    kine: 'Ein Physiotherapeut behandelt das Bein eines Patienten, der auf einer Liege liegt.',
    commercial: 'Eine Vertriebsmitarbeiterin arbeitet am Schreibtisch mit Computer und Unterlagen.',
    'chef-projet': 'Ein Projektleiter mit Helm spricht mit seinem Team vor einer Baustelle.',
    entrepreneur: 'Ein Coworking-Space mit Menschen an ihren Laptops.',
    avocat: 'Eine Rechtsanwältin in Robe sitzt an ihrem Schreibtisch.',
    communication: 'Ein Kommunikationsteam arbeitet an einem Tisch mit Computern.',
    hotelier: 'Die Rezeption eines Hotels mit einer langen Holzecke und einem Empfangsbereich.',
    comptable: 'Eine Hand prüft ausgedruckte Finanzdiagramme mit einem Bleistift.',
    'assistant-direction':
      'Eine Assistenz der Geschäftsleitung arbeitet am Schreibtisch mit Computer und Telefon.',
    banquier: 'Eine Bankberaterin lächelt eine Kundin am Schalter einer Bank an.',
    logisticien: 'Ein Logistiklager mit Regalen voller Kabelrollen.',
    gestionnaire: 'Eine Verwaltungskraft arbeitet vor ihrem Bildschirm in einem hellen Büro.',
  },
  liensMetier: {
    onisep: 'Berufsprofil auf Onisep',
    formations: 'Die Ausbildungswege nach der 9. Klasse',
  },
};
