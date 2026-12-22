import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Heart,
  ListChecks,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react';
import Home from './Home.jsx';
import Quiz from './Quiz.jsx';
import Profil from './Profil.jsx';
import Lycees from './Lycees.jsx';
import Quetes from './Quetes.jsx';
import Metiers from './Metiers.jsx';
import Resultats from './Resultats.jsx';
import QuestDock from './QuestDock.jsx';
import InfoPage from './InfoPage.jsx';
import SiteFooter from './SiteFooter.jsx';
import LanguageSelect from './LanguageSelect.jsx';
import { I18nProvider, useI18n } from '../lib/i18n.jsx';
import { computeProfile, emptyAnswers, isQuizComplete } from '../lib/orientation.js';
import { addToList, badgeList, levelInfo, toggleInList, xpTotal } from '../lib/game.js';
import { compactLycee } from '../lib/lycees.js';
import {
  loadQuestions,
  loadSavedLycees,
  profileInitial,
  MAX_QUESTIONS,
  saveQuestions,
  saveSavedLycees,
} from '../lib/profiles.js';

export default function ProfileApp(props) {
  return (
    <I18nProvider lang={props.lang}>
      <ProfileAppInner {...props} />
    </I18nProvider>
  );
}

function ProfileAppInner({ profile, onUpdate, onSwitchProfile, onSetLanguage }) {
  const { lang, t } = useI18n();
  const [view, setView] = useState('accueil');
  const [answers, setAnswers] = useState(profile.answers);
  const [game, setGame] = useState(profile.game);
  const [savedLycees, setSavedLycees] = useState(() => loadSavedLycees(profile.id));
  const [questions, setQuestions] = useState(() => loadQuestions(profile.id));
  const savedLyceesRef = useRef(savedLycees);
  const [toastQueue, setToastQueue] = useState([]);
  const toast = toastQueue[0] || null;
  const toastSeq = useRef(0);

  const complete = useMemo(() => isQuizComplete(answers), [answers]);
  const profileResult = useMemo(() => (complete ? computeProfile(answers) : null), [answers, complete]);
  const xp = useMemo(() => xpTotal(game), [game]);
  const level = useMemo(() => levelInfo(xp, t), [xp, t]);
  const unlockedBadges = useMemo(() => badgeList(game, xp, t).filter((badge) => badge.unlocked), [game, xp, t]);

  const prevXp = useRef(xp);
  const prevLevel = useRef(level.index);
  const knownBadges = useRef(null);
  const savedAnswers = useRef(profile.answers);
  const savedGame = useRef(profile.game);

  // Chaque profil garde ses propres réponses et sa propre progression.
  // On ne réécrit que si elles ont vraiment changé (pas au simple montage).
  useEffect(() => {
    if (savedAnswers.current === answers) return;
    savedAnswers.current = answers;
    onUpdate(profile.id, { answers });
  }, [answers, onUpdate, profile.id]);

  useEffect(() => {
    if (savedGame.current === game) return;
    savedGame.current = game;
    onUpdate(profile.id, { game });
  }, [game, onUpdate, profile.id]);

  // Un badge tout juste débloqué est annoncé avec son nom et sa description.
  // La liste des badges connus ne fait que grandir : un badge déjà gagné n'est jamais réannoncé.
  useEffect(() => {
    const unlockedIds = unlockedBadges.map((badge) => badge.id);
    if (!knownBadges.current) {
      knownBadges.current = new Set(unlockedIds);
      return;
    }
    const known = knownBadges.current;
    const fresh = unlockedBadges.filter((badge) => !known.has(badge.id));
    unlockedIds.forEach((id) => known.add(id));
    if (!fresh.length) return;
    setToastQueue((list) => [
      ...list,
      ...fresh.map((badge) => ({ id: (toastSeq.current += 1), kind: 'badge', badge })),
    ]);
  }, [unlockedBadges]);

  useEffect(() => {
    const gained = xp - prevXp.current;
    const leveledUp = level.index > prevLevel.current;
    prevXp.current = xp;
    prevLevel.current = level.index;
    if (gained <= 0 && !leveledUp) return;
    const text = leveledUp
      ? t('common.toastLevel', { level: level.index + 1, name: level.name, emoji: level.emoji })
      : gained > 0
        ? t('common.toastXp', { xp: gained })
        : '';
    if (!text) return;
    setToastQueue((list) => [...list, { id: (toastSeq.current += 1), kind: 'xp', text, leveledUp }]);
  }, [xp, level, t]);

  // Les messages passent l'un après l'autre : un badge débloqué, puis le gain d'XP ou le niveau.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(
      () => setToastQueue((list) => list.slice(1)),
      toast.kind === 'badge' ? 2800 : 2200
    );
    return () => clearTimeout(timer);
  }, [toast]);

  // Dernier écran principal : le bouton « Retour » des pages Crédits, Données
  // personnelles et Signalement ramène là où on était.
  const lastMainView = useRef('accueil');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  useEffect(() => {
    if (view !== 'credits' && view !== 'donnees' && view !== 'signaler') {
      lastMainView.current = view;
    }
  }, [view]);

  const goTo = (next, anchor) => {
    const scrollToDice = () =>
      document.querySelector('.dice-band')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Déjà sur les quêtes : on descend directement au dé.
    if (next === view && next === 'quetes') {
      scrollToDice();
      return;
    }
    setView(next);
    if (next === 'quetes' && anchor === 'dice') {
      setTimeout(scrollToDice, 120);
    }
  };

  const openProfil = () => setView(complete ? 'profil' : 'quiz');

  const retake = () => {
    setAnswers(emptyAnswers());
    setView('quiz');
  };

  const markQuizDone = () => {
    setGame((current) => (current.quizDone ? current : { ...current, quizDone: true }));
    setView('profil');
  };

  const toggleMetier = (id) => setGame((current) => toggleInList(current, 'metiers', id));
  const togglePack = (id) => setGame((current) => toggleInList(current, 'packs', id));
  const markSearch = () => setGame((current) => (current.searchDone ? current : { ...current, searchDone: true }));
  const markOnisep = (id) => setGame((current) => addToList(current, 'onisep', id));
  const completeMission = (id) => setGame((current) => addToList(current, 'missions', id));
  const markJeu = (id) => setGame((current) => addToList(current, 'jeux', id));

  // On garde aussi le détail des lycées pour la page « Mes résultats ».
  // La ref évite de perdre un clic quand deux lycées sont gardés coup sur coup.
  const updateSavedLycees = useCallback(
    (updater) => {
      const next = updater(savedLyceesRef.current);
      savedLyceesRef.current = next;
      setSavedLycees(next);
      saveSavedLycees(profile.id, next);
    },
    [profile.id]
  );

  const toggleLycee = (lycee) => {
    const id = lycee.identifiant_de_l_etablissement;
    updateSavedLycees((list) =>
      list.some((item) => item.id === id)
        ? list.filter((item) => item.id !== id)
        : [...list, compactLycee(lycee)]
    );
    setGame((current) => toggleInList(current, 'lycees', id));
  };

  const removeLycee = (id) => {
    updateSavedLycees((list) => list.filter((item) => item.id !== id));
    setGame((current) =>
      (current.lycees || []).includes(id)
        ? { ...current, lycees: current.lycees.filter((item) => item !== id) }
        : current
    );
  };

  // Carnet de questions : enregistré dans l’espace du profil, comme les lycées gardés.
  const addQuestion = (text) => {
    setQuestions((list) => {
      if (list.length >= MAX_QUESTIONS) return list;
      const next = [...list, text];
      saveQuestions(profile.id, next);
      return next;
    });
  };

  const removeQuestion = (index) => {
    setQuestions((list) => {
      const next = list.filter((_, position) => position !== index);
      saveQuestions(profile.id, next);
      return next;
    });
  };

  const navItems = [
    { id: 'accueil', label: t('common.nav.home'), icon: Compass, action: () => goTo('accueil') },
    { id: 'profil', label: t('common.nav.profil'), icon: Heart, action: openProfil },
    { id: 'metiers', label: t('common.nav.metiers'), icon: BriefcaseBusiness, action: () => goTo('metiers') },
    { id: 'lycees', label: t('common.nav.lycees'), icon: MapPin, action: () => goTo('lycees') },
    { id: 'resultats', label: t('common.nav.resultats'), icon: ListChecks, action: () => goTo('resultats') },
  ];
  const activeNav =
    view === 'quiz'
      ? 'profil'
      : view === 'credits' || view === 'donnees' || view === 'signaler'
        ? null
        : view;

  return (
    <div className="app has-dock">
      <div className="top-sticky">
        <header className="topbar">
          <div className="container topbar-inner">
            <button className="brand" onClick={() => goTo('accueil')} aria-label={t('common.brandHome')}>
              <span className="brand-mark">
                <GraduationCap size={20} strokeWidth={2.2} />
              </span>
              <span className="brand-name">
                Mission <span>Demain</span>
              </span>
            </button>

            <nav className="nav" aria-label="Navigation principale">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`nav-link ${activeNav === item.id ? 'active' : ''}`}
                    onClick={item.action}
                    aria-current={activeNav === item.id ? 'page' : undefined}
                  >
                    <Icon size={17} strokeWidth={2.1} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <LanguageSelect lang={lang} onChange={onSetLanguage} />

            <button
              className="profile-chip"
              onClick={onSwitchProfile}
              aria-label={t('common.switchProfile', { name: profile.name })}
              title={t('common.switchProfile', { name: profile.name })}
            >
              <span className="profile-avatar" aria-hidden="true">
                {profileInitial(profile.name)}
              </span>
              <span className="profile-chip-name">{profile.name}</span>
            </button>
          </div>
        </header>

        <QuestDock game={game} view={view} onNavigate={goTo} />

        {toast && (
          <div className={`xp-toast ${toast.leveledUp ? 'levelup' : ''} ${toast.kind === 'badge' ? 'badge' : ''}`} key={toast.id} role="status" aria-live="polite">
            {toast.kind === 'badge' ? (
              <span className="xp-toast-emoji" aria-hidden="true">{toast.badge.emoji}</span>
            ) : toast.leveledUp ? (
              <Trophy size={18} />
            ) : (
              <Sparkles size={18} />
            )}
            {toast.kind === 'badge' ? (
              <span className="xp-toast-body">
                <span className="xp-toast-cap">{t('common.toastBadge')}</span>
                <span className="xp-toast-text">{toast.badge.label}</span>
                <span className="xp-toast-sub">{toast.badge.desc}</span>
              </span>
            ) : (
              <span className="xp-toast-text">{toast.text}</span>
            )}
          </div>
        )}
      </div>

      {lang !== 'fr' && (
        <div className="lang-notice" role="note">
          <div className="container">{t('common.contentNotice')}</div>
        </div>
      )}

      <main>
        {view === 'accueil' && (
          <Home
            profile={profileResult}
            complete={complete}
            game={game}
            xp={xp}
            level={level}
            goTo={goTo}
            openProfil={openProfil}
            openDice={() => goTo('quetes', 'dice')}
          />
        )}

        {view === 'quiz' && (
          <Quiz
            answers={answers}
            setAnswers={setAnswers}
            onExit={() => goTo('accueil')}
            onFinish={markQuizDone}
          />
        )}

        {view === 'profil' && (
          <Profil
            profile={profileResult}
            answers={answers}
            game={game}
            onToggleMetier={toggleMetier}
            onTogglePack={togglePack}
            onRetake={retake}
            onGoQuiz={() => setView('quiz')}
            onGoLycees={() => setView('lycees')}
            onGoMetiers={() => goTo('metiers')}
          />
        )}

        {view === 'metiers' && (
          <Metiers
            profile={profileResult}
            game={game}
            onToggleMetier={toggleMetier}
            onPlayed={markJeu}
            onGoQuiz={() => setView('quiz')}
          />
        )}

        {view === 'lycees' && (
          <Lycees
            profile={profileResult}
            game={game}
            profileId={profile.id}
            onGoQuiz={() => setView('quiz')}
            onSearchDone={markSearch}
            onToggleLycee={toggleLycee}
            onOpenOnisep={markOnisep}
          />
        )}

        {view === 'resultats' && (
          <Resultats
            profile={profileResult}
            profileName={profile.name}
            game={game}
            savedLycees={savedLycees}
            questions={questions}
            onAddQuestion={addQuestion}
            onRemoveQuestion={removeQuestion}
            onGoQuiz={() => setView('quiz')}
            onGoProfil={() => goTo('profil')}
            onGoMetiers={() => goTo('metiers')}
            onGoLycees={() => goTo('lycees')}
            onToggleMetier={toggleMetier}
            onTogglePack={togglePack}
            onRemoveLycee={removeLycee}
          />
        )}

        {view === 'quetes' && (
          <Quetes
            game={game}
            onCompleteMission={completeMission}
            onNavigate={goTo}
            onToggleMetier={toggleMetier}
          />
        )}

        {(view === 'credits' || view === 'donnees' || view === 'signaler') && (
          <InfoPage
            page={view}
            onBack={() => goTo(lastMainView.current)}
            backLabel={t('common.backApp')}
            onOpenPage={(page) => goTo(page)}
            reportSource={t(`common.sources.${lastMainView.current}`)}
          />
        )}
      </main>

      <SiteFooter onOpenInfo={(page) => goTo(page)} />
    </div>
  );
}
