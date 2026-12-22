import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock,
  Database,
  ExternalLink,
  Globe,
  HardDrive,
  Laptop,
  MessageCircle,
  PenLine,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import Signalement from './Signalement.jsx';
import { useI18n, useT } from '../lib/i18n.jsx';

function ExternalTextLink({ href, children }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink size={14} />
    </a>
  );
}

// Bloc « Voir plus » : le détail reste accessible en un clic, sans rien supprimer.
function PlusBlock({ icon: Icon, title, children }) {
  const t = useT();
  return (
    <details className="legal-card legal-details">
      <summary className="legal-details-summary">
        <span className="legal-card-head">
          <span className="legal-icon">
            <Icon size={19} />
          </span>
          <h2>{title}</h2>
        </span>
        <span className="legal-more">
          <span className="legal-more-closed">{t('legal.showMore')}</span>
          <span className="legal-more-open">{t('legal.showLess')}</span>
          <ChevronDown size={18} className="legal-chevron" aria-hidden="true" />
        </span>
      </summary>
      <div className="legal-details-body">{children}</div>
    </details>
  );
}

function CreditsContent({ onOpenPage }) {
  const t = useT();
  return (
    <div className="legal-cards">
      <PlusBlock icon={Database} title={t('legal.credits.sourcesTitle')}>
        <p>{t('legal.credits.sourcesText')}</p>
        <ul className="legal-list">
          <li>
            <strong>{t('legal.credits.schoolsStrong')}</strong>
            <span>{t('legal.credits.schoolsText')}</span>
          </li>
          <li>
            <strong>{t('legal.credits.addressesStrong')}</strong>
            <span>{t('legal.credits.addressesText')}</span>
          </li>
        </ul>
        <div className="legal-links">
          <ExternalTextLink href="https://data.education.gouv.fr/explore/dataset/fr-en-annuaire-education/">
            {t('legal.credits.linkEducation')}
          </ExternalTextLink>
          <ExternalTextLink href="https://adresse.data.gouv.fr/">
            {t('legal.credits.linkBan')}
          </ExternalTextLink>
        </div>
      </PlusBlock>

      <PlusBlock icon={BriefcaseBusiness} title={t('legal.credits.jobsTitle')}>
        <p>{t('legal.credits.jobsText1')}</p>
        <p>{t('legal.credits.jobsText2')}</p>
        <p>{t('legal.credits.jobsText3')}</p>
        <div className="legal-links">
          <ExternalTextLink href="https://www.onisep.fr/metiers">
            {t('legal.credits.linkOnisepJobs')}
          </ExternalTextLink>
          <ExternalTextLink href="https://www.onisep.fr/formation">
            {t('legal.credits.linkOnisepTraining')}
          </ExternalTextLink>
        </div>
      </PlusBlock>

      <PlusBlock icon={PenLine} title={t('legal.credits.textsTitle')}>
        <p>{t('legal.credits.textsText')}</p>
      </PlusBlock>

      <PlusBlock icon={Laptop} title={t('legal.credits.toolsTitle')}>
        <p>{t('legal.credits.toolsText')}</p>
        <ul className="legal-list">
          <li>
            <strong>React</strong>
            <span>{t('legal.credits.reactText')}</span>
          </li>
          <li>
            <strong>Vite</strong>
            <span>{t('legal.credits.viteText')}</span>
          </li>
          <li>
            <strong>Lucide</strong>
            <span>{t('legal.credits.lucideText')}</span>
          </li>
          <li>
            <strong>Fontsource</strong>
            <span>{t('legal.credits.fontsourceText')}</span>
          </li>
          <li>
            <strong>Forminit</strong>
            <span>{t('legal.credits.forminitText')}</span>
          </li>
        </ul>
      </PlusBlock>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <MessageCircle size={19} />
          </span>
          <h2>{t('legal.credits.errorTitle')}</h2>
        </div>
        <p>{t('legal.credits.errorText1')}</p>
        <p>{t('legal.credits.errorText2')}</p>
        <p>{t('legal.credits.errorText3')}</p>
        <div className="legal-links">
          {onOpenPage && (
            <button type="button" className="text-link" onClick={() => onOpenPage('signaler')}>
              {t('legal.credits.writeMessage')}
              <MessageCircle size={14} />
            </button>
          )}
          <ExternalTextLink href="https://github.com/vampIgor/mission-demain">
            {t('legal.credits.linkGithub')}
          </ExternalTextLink>
          <ExternalTextLink href="https://github.com/vampIgor/mission-demain/issues/new">
            {t('legal.credits.linkIssue')}
          </ExternalTextLink>
        </div>
      </article>
    </div>
  );
}

function DonneesContent() {
  const t = useT();
  return (
    <div className="legal-cards">
      <PlusBlock icon={HardDrive} title={t('legal.privacy.localTitle')}>
        <ul className="legal-badges" aria-label={t('legal.privacy.badgesLabel')}>
          <li>
            <Check size={15} /> {t('legal.privacy.badgeNoAccount')}
          </li>
          <li>
            <Check size={15} /> {t('legal.privacy.badgeNoTracking')}
          </li>
          <li>
            <Check size={15} /> {t('legal.privacy.badgeNoAds')}
          </li>
          <li>
            <Check size={15} /> {t('legal.privacy.badgeNoServer')}
          </li>
        </ul>
        <p>{t('legal.privacy.localText')}</p>
        <ul className="legal-list">
          <li>
            <strong>{t('legal.privacy.nameStrong')}</strong>
            <span>{t('legal.privacy.nameText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.answersStrong')}</strong>
            <span>{t('legal.privacy.answersText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.progressStrong')}</strong>
            <span>{t('legal.privacy.progressText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.lastStrong')}</strong>
            <span>{t('legal.privacy.lastText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.schoolsStrong')}</strong>
            <span>{t('legal.privacy.schoolsText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.questionsStrong')}</strong>
            <span>{t('legal.privacy.questionsText')}</span>
          </li>
        </ul>
        <p className="legal-note">{t('legal.privacy.localNote')}</p>
      </PlusBlock>

      <PlusBlock icon={Globe} title={t('legal.privacy.onlineTitle')}>
        <ul className="legal-list">
          <li>
            <strong>{t('legal.privacy.onlineNoServerStrong')}</strong>
            <span>{t('legal.privacy.onlineNoServerText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.onlineFormStrong')}</strong>
            <span>{t('legal.privacy.onlineFormText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.onlineSearchStrong')}</strong>
            <span>{t('legal.privacy.onlineSearchText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.onlineLinksStrong')}</strong>
            <span>{t('legal.privacy.onlineLinksText')}</span>
          </li>
        </ul>
        <p className="legal-note">{t('legal.privacy.onlineNote')}</p>
      </PlusBlock>

      <PlusBlock icon={Users} title={t('legal.privacy.whoTitle')}>
        <p>{t('legal.privacy.whoText')}</p>
      </PlusBlock>

      <PlusBlock icon={Clock} title={t('legal.privacy.durationTitle')}>
        <p>{t('legal.privacy.durationText')}</p>
      </PlusBlock>

      <PlusBlock icon={Trash2} title={t('legal.privacy.deleteTitle')}>
        <ul className="legal-list">
          <li>
            <strong>{t('legal.privacy.deleteProfileStrong')}</strong>
            <span>{t('legal.privacy.deleteProfileText')}</span>
          </li>
          <li>
            <strong>{t('legal.privacy.deleteAllStrong')}</strong>
            <span>{t('legal.privacy.deleteAllText')}</span>
          </li>
        </ul>
        <p className="legal-note">{t('legal.privacy.deleteNote')}</p>
      </PlusBlock>

      <PlusBlock icon={ShieldCheck} title={t('legal.privacy.rightsTitle')}>
        <p>{t('legal.privacy.rightsText1')}</p>
        <p>{t('legal.privacy.rightsText2')}</p>
      </PlusBlock>
    </div>
  );
}

export default function InfoPage({ page, onBack, backLabel, onOpenPage, reportSource }) {
  const { t, formatDate } = useI18n();
  const credits = page === 'credits';
  const signaler = page === 'signaler';
  const updated = formatDate(new Date(2026, 11, 1), { month: 'long', year: 'numeric' });
  return (
    <div className="legal-page">
      <div className="container legal-container">
        {onBack && (
          <button type="button" className="btn btn-small btn-ghost legal-back" onClick={onBack}>
            <ArrowLeft size={15} />
            {backLabel || t('legal.back')}
          </button>
        )}
        <span className="eyebrow">
          {signaler ? <MessageCircle size={14} /> : credits ? <Sparkles size={14} /> : <ShieldCheck size={14} />}
          {signaler
            ? t('legal.eyebrows.report')
            : credits
              ? t('legal.eyebrows.credits')
              : t('legal.eyebrows.privacy')}
        </span>
        <h1>
          {signaler
            ? t('legal.titles.report')
            : credits
              ? t('legal.titles.credits')
              : t('legal.titles.privacy')}
        </h1>
        {signaler ? (
          <>
            <p className="legal-lead">{t('legal.report.lead')}</p>
            <Signalement
              source={reportSource}
              onBack={onBack}
              backLabel={backLabel}
              onOpenPage={onOpenPage}
            />
          </>
        ) : (
          <>
            <p className="legal-summary">
              {credits ? (
                <>
                  <strong>{t('legal.summary.creditsStrong')}</strong>{' '}
                  {t('legal.summary.creditsText')}
                </>
              ) : (
                <>
                  <strong>{t('legal.summary.privacyStrong')}</strong>{' '}
                  {t('legal.summary.privacyText')}
                </>
              )}
            </p>
            <p className="legal-updated">{t('legal.updated', { date: updated })}</p>
            {credits ? <CreditsContent onOpenPage={onOpenPage} /> : <DonneesContent />}
          </>
        )}
      </div>
    </div>
  );
}
