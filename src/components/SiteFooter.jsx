import { Github, GraduationCap, MessageCircle } from 'lucide-react';
import { useT } from '../lib/i18n.jsx';

// Pied de page commun à tous les écrans (choix du profil et application).
export default function SiteFooter({ onOpenInfo }) {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark small">
            <GraduationCap size={16} strokeWidth={2.2} />
          </span>
          <div>
            <strong>Mission Demain</strong>
            <p>{t('chrome.footer.tagline')}</p>
          </div>
        </div>
        <div className="footer-note">
          <p>
            {t('chrome.footer.sourcesBefore')}{' '}
            <strong>{t('chrome.footer.sourcesName')}</strong> {t('chrome.footer.sourcesAfter')}
          </p>
          <p>{t('chrome.footer.note')}</p>
          <div className="footer-links">
            {onOpenInfo && (
              <>
                <button type="button" onClick={() => onOpenInfo('credits')}>
                  {t('chrome.footer.credits')}
                </button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => onOpenInfo('donnees')}>
                  {t('chrome.footer.privacy')}
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            {onOpenInfo && (
              <button type="button" onClick={() => onOpenInfo('signaler')}>
                <MessageCircle size={14} aria-hidden="true" />
                {t('chrome.footer.contact')}
              </button>
            )}
            <a
              href="https://github.com/vampIgor/mission-demain"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={14} aria-hidden="true" />
              {t('chrome.footer.github')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
