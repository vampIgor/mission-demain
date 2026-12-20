import { useMemo } from 'react';
import { ArrowRight, Sparkles, Trophy } from 'lucide-react';
import { levelInfo, questList, xpTotal } from '../lib/game.js';

// Barre de quêtes toujours visible sous la barre du haut : elle rappelle le niveau
// et propose l'étape suivante, quel que soit l'écran où l'on se trouve.
export default function QuestDock({ game, view, onNavigate }) {
  const xp = useMemo(() => xpTotal(game), [game]);
  const level = useMemo(() => levelInfo(xp), [xp]);
  const quests = useMemo(() => questList(game), [game]);
  const next = quests.find((quest) => !quest.done);
  const doneCount = quests.filter((quest) => quest.done).length;

  return (
    <div className="quest-dock" aria-label="Prochaine étape de tes quêtes">
      <div className="container quest-dock-inner">
        <button
          type="button"
          className="qd-level"
          onClick={() => onNavigate('quetes')}
          aria-label={`Niveau ${level.index + 1}, ${xp} XP. Voir toutes mes quêtes.`}
        >
          <span className="qd-emoji" aria-hidden="true">
            {level.emoji}
          </span>
          <span className="qd-level-text">
            <strong>Niv. {level.index + 1}</strong>
            <span>{xp} XP</span>
          </span>
          <span className="qd-bar" role="progressbar" aria-valuenow={level.progress} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: `${Math.max(level.progress, 4)}%` }} />
          </span>
        </button>

        {next ? (
          <>
            <div className="qd-next">
              <span className="qd-label">
                <Sparkles size={13} /> Prochaine étape
              </span>
              <span className="qd-title">
                <span aria-hidden="true">{next.emoji}</span> {next.title}
                <em>
                  {next.value}/{next.target}
                </em>
              </span>
            </div>
            <div className="qd-actions">
              <button
                type="button"
                className="btn btn-small btn-primary qd-go"
                onClick={() => onNavigate(next.view)}
                disabled={view === 'quiz' && next.view === 'quiz'}
              >
                <span className="qd-go-long">{next.cta}</span>
                <span className="qd-go-short">{next.short || next.cta}</span>
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className={`btn btn-small btn-ghost qd-all ${view === 'quetes' ? 'active' : ''}`}
                onClick={() => onNavigate('quetes')}
              >
                <Trophy size={14} />
                <span className="qd-all-quests">Toutes mes quêtes</span>
                <span className="qd-all-short">Quêtes</span>
                <span className="qd-count">
                  {doneCount}/{quests.length}
                </span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="qd-next">
              <span className="qd-label">
                <Sparkles size={13} /> Bravo
              </span>
              <span className="qd-title">Toutes les quêtes sont terminées !</span>
            </div>
            <div className="qd-actions">
              <button type="button" className="btn btn-small btn-primary qd-go" onClick={() => onNavigate('resultats')}>
                Voir mes résultats
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className={`btn btn-small btn-ghost qd-all ${view === 'quetes' ? 'active' : ''}`}
                onClick={() => onNavigate('quetes')}
              >
                <Trophy size={14} />
                <span className="qd-all-quests">Mes quêtes</span>
                <span className="qd-all-short">Quêtes</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
