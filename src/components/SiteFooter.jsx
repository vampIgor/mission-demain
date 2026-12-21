import { Github, GraduationCap, MessageCircle } from 'lucide-react';

// Pied de page commun à tous les écrans (choix du profil et application).
export default function SiteFooter({ onOpenInfo }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark small">
            <GraduationCap size={16} strokeWidth={2.2} />
          </span>
          <div>
            <strong>Mission Demain</strong>
            <p>Ton orientation après la 3ème, sans stress.</p>
          </div>
        </div>
        <div className="footer-note">
          <p>
            Lycées : <strong>Annuaire de l’éducation</strong> (Ministère de l’Éducation nationale),
            licence ouverte. Adresses : Base Adresse Nationale. Métiers et salaires : ordres de
            grandeur indicatifs, à préciser sur Onisep.
          </p>
          <p>
            Mission Demain donne des pistes, pas des réponses toutes faites. Pour aller plus loin,
            parle-en à ton professeur principal, au psy-EN ou au CIO de ton secteur.
          </p>
          <div className="footer-links">
            {onOpenInfo && (
              <>
                <button type="button" onClick={() => onOpenInfo('credits')}>
                  Crédits
                </button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => onOpenInfo('donnees')}>
                  Données personnelles
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            {onOpenInfo && (
              <button type="button" onClick={() => onOpenInfo('signaler')}>
                <MessageCircle size={14} aria-hidden="true" />
                Un problème ou une idée ? Écris-nous (sans compte)
              </button>
            )}
            <a
              href="https://github.com/vampIgor/mission-demain"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={14} aria-hidden="true" />
              Ou dis-le sur GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
