import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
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

const UPDATED = 'Décembre 2026';

function ExternalTextLink({ href, children }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink size={14} />
    </a>
  );
}

function CreditsContent({ onOpenPage }) {
  return (
    <div className="legal-cards">
      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Database size={19} />
          </span>
          <h2>Les lycées et les adresses</h2>
        </div>
        <p>
          Les lycées affichés viennent de l’Annuaire de l’éducation, publié par le ministère de
          l’Éducation nationale. Les adresses sont retrouvées avec la Base Adresse Nationale.
        </p>
        <ul className="legal-list">
          <li>
            <strong>Lycées (nom, adresse, voies, contact, fiche Onisep)</strong>
            <span>
              Annuaire de l’éducation, data.education.gouv.fr, sous Licence Ouverte Etalab 2.0.
            </span>
          </li>
          <li>
            <strong>Adresses et coordonnées</strong>
            <span>Base Adresse Nationale (adresse.data.gouv.fr et data.geopf.fr).</span>
          </li>
        </ul>
        <div className="legal-links">
          <ExternalTextLink href="https://data.education.gouv.fr/explore/dataset/fr-en-annuaire-education/">
            L’Annuaire de l’éducation
          </ExternalTextLink>
          <ExternalTextLink href="https://adresse.data.gouv.fr/">
            La Base Adresse Nationale
          </ExternalTextLink>
        </div>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <BriefcaseBusiness size={19} />
          </span>
          <h2>Les métiers et les formations</h2>
        </div>
        <p>
          Les fiches métiers, les filières et le quiz sont écrits par Mission Demain. Les salaires sont des
          ordres de grandeur bruts mensuels pour une personne qui débute. Ils changent selon la
          région, l’entreprise et l’expérience.
        </p>
        <p>
          Pour les informations officielles, Mission Demain renvoie vers l’Onisep, l’office public
          d’information sur les enseignements et les professions.
        </p>
        <p>
          Les photos des fiches métier viennent de Wikimedia Commons, sous licence libre ou domaine
          public : l’auteur et la licence sont indiqués sous chaque photo. Les témoignages sont des
          exemples réalistes rédigés pour le site.
        </p>
        <div className="legal-links">
          <ExternalTextLink href="https://www.onisep.fr/metiers">
            Les métiers sur Onisep
          </ExternalTextLink>
          <ExternalTextLink href="https://www.onisep.fr/formation">
            Les formations après la 3ème sur Onisep
          </ExternalTextLink>
        </div>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <PenLine size={19} />
          </span>
          <h2>Les textes du site</h2>
        </div>
        <p>
          Les questions du test, les profils, les descriptions des filières et les textes d’aide
          sont rédigés pour Mission Demain. Les résultats sont des pistes pour réfléchir, pas un avis
          d’orientation officiel.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Laptop size={19} />
          </span>
          <h2>Les outils techniques</h2>
        </div>
        <p>Mission Demain n’a pas de serveur : tout fonctionne dans ton navigateur. Le code du site est publié sous licence MIT.</p>
        <ul className="legal-list">
          <li>
            <strong>React</strong>
            <span>Affichage de l’application (licence MIT).</span>
          </li>
          <li>
            <strong>Vite</strong>
            <span>Préparation et lancement du site (licence MIT).</span>
          </li>
          <li>
            <strong>Lucide</strong>
            <span>Icônes (licence ISC).</span>
          </li>
          <li>
            <strong>Fontsource</strong>
            <span>Polices DM Sans et Fraunces (licence SIL Open Font License).</span>
          </li>
          <li>
            <strong>Forminit</strong>
            <span>
              Formulaire de signalement : service externe qui envoie le message par e-mail à
              l’auteur du site (hébergé dans l’Union européenne).
            </span>
          </li>
        </ul>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <MessageCircle size={19} />
          </span>
          <h2>Une erreur repérée ?</h2>
        </div>
        <p>
          Les informations changent vite : ouvertures de sections, adresses, salaires. Si tu vois
          une erreur, vérifie sur Onisep ou auprès du lycée. Tu peux aussi le dire à la personne
          qui t’a fait découvrir Mission Demain : ton professeur principal ou le psy-EN de ton lycée.
        </p>
        <p>
          Tu as trouvé un problème sur le site ou tu as une idée d’amélioration ? Tu peux nous
          écrire sans compte : le formulaire est sur le site, et ton message part par e-mail à
          l’auteur de Mission Demain. Ne mets pas d’information personnelle dans le message (ni
          ton nom, ni ton adresse, ni le nom de ton lycée).
        </p>
        <p>
          Tu peux aussi ouvrir un ticket sur GitHub, mais GitHub demande un compte. Si tu n’en as
          pas, demande à un adulte (professeur, parent) de t’aider à en créer un.
        </p>
        <div className="legal-links">
          {onOpenPage && (
            <button type="button" className="text-link" onClick={() => onOpenPage('signaler')}>
              Écrire un message (sans compte)
              <MessageCircle size={14} />
            </button>
          )}
          <ExternalTextLink href="https://github.com/vampIgor/mission-demain">
            Le projet sur GitHub
          </ExternalTextLink>
          <ExternalTextLink href="https://github.com/vampIgor/mission-demain/issues/new">
            Signaler un problème ou proposer une idée (compte GitHub)
          </ExternalTextLink>
        </div>
      </article>
    </div>
  );
}

function DonneesContent() {
  return (
    <div className="legal-cards">
      <ul className="legal-badges" aria-label="Les engagements de Mission Demain">
        <li>
          <Check size={15} /> Pas de compte
        </li>
        <li>
          <Check size={15} /> Pas de cookie de suivi
        </li>
        <li>
          <Check size={15} /> Pas de publicité
        </li>
        <li>
          <Check size={15} /> Pas de serveur Mission Demain
        </li>
      </ul>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <HardDrive size={19} />
          </span>
          <h2>Ce qui est gardé sur ton appareil</h2>
        </div>
        <p>
          Mission Demain enregistre tes informations dans le stockage local de ton navigateur (appelé
          « localStorage »). Elles ne quittent pas ton appareil, et chaque profil a son propre
          espace.
        </p>
        <ul className="legal-list">
          <li>
            <strong>Ton prénom ou ton surnom</strong>
            <span>Pour retrouver ton profil et l’afficher en haut de l’écran.</span>
          </li>
          <li>
            <strong>Tes réponses au test</strong>
            <span>Pour calculer ton profil, tes voies et tes filières.</span>
          </li>
          <li>
            <strong>Ta progression</strong>
            <span>
              XP, quêtes terminées, jeux faits, badges, métiers favoris et filières aimées.
            </span>
          </li>
          <li>
            <strong>Le dernier profil ouvert</strong>
            <span>Pour rouvrir directement ton espace au prochain chargement.</span>
          </li>
          <li>
            <strong>Tes lycées gardés et ta dernière recherche</strong>
            <span>
              Le nom, l’adresse et les voies des lycées gardés, ainsi que la dernière adresse ou le
              code postal tapé.
            </span>
          </li>
          <li>
            <strong>Tes questions à poser</strong>
            <span>Le texte des questions notées dans « Mes résultats », pour les retrouver.</span>
          </li>
        </ul>
        <p className="legal-note">
          Choisis un surnom plutôt que ton nom complet : une personne qui utilise le même appareil
          peut ouvrir le navigateur et voir ces informations.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Globe size={19} />
          </span>
          <h2>Ce qui part sur Internet</h2>
        </div>
        <ul className="legal-list">
          <li>
            <strong>Pas de serveur Mission Demain</strong>
            <span>
              Le site n’a pas de serveur. Seul le formulaire de signalement, si tu l’envoies,
              transmet ton message (voir ci-dessous).
            </span>
          </li>
          <li>
            <strong>Le formulaire de signalement</strong>
            <span>
              Seulement si tu envoies un message : le texte, la photo éventuelle, la page et ton
              navigateur partent vers Forminit, un service externe qui les envoie par e-mail à
              l’auteur de Mission Demain.
            </span>
          </li>
          <li>
            <strong>La recherche de lycées</strong>
            <span>
              Quand tu cliques sur « Chercher », l’adresse ou le code postal tapé part vers les
              services d’adresse de l’État (Base Adresse Nationale et Géoplateforme). La position
              trouvée sert à demander la liste des lycées proches à l’Annuaire de l’éducation, un
              service du ministère de l’Éducation nationale. Ton prénom, tes réponses et tes
              favoris ne sont jamais envoyés.
            </span>
          </li>
          <li>
            <strong>Les liens externes</strong>
            <span>
              Onisep, site d’un lycée, itinéraire sur Google Maps : ces sites s’ouvrent seulement
              si tu cliques dessus, et ils appliquent leurs propres règles.
            </span>
          </li>
        </ul>
        <p className="legal-note">
          Aucune publicité, aucun outil de statistiques, aucun cookie de suivi. Les polices sont
          installées avec le site : rien n’est chargé depuis un service extérieur.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Users size={19} />
          </span>
          <h2>Qui peut voir tes informations</h2>
        </div>
        <p>
          Toi, et toute personne qui utilise cet appareil. Les profils ne sont pas protégés par un
          mot de passe : chacun se choisit sur l’écran d’accueil. Sur un ordinateur partagé (CDI,
          salle informatique), pense à supprimer ton profil à la fin si tu ne veux pas qu’on le
          retrouve.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Clock size={19} />
          </span>
          <h2>Combien de temps</h2>
        </div>
        <p>
          Jusqu’à ce que tu supprimes ton profil ou que tu effaces les données de ton navigateur.
          Il n’y a pas de date d’expiration automatique, et aucune copie n’est gardée ailleurs.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <Trash2 size={19} />
          </span>
          <h2>Supprimer tes informations</h2>
        </div>
        <ul className="legal-list">
          <li>
            <strong>Supprimer un profil</strong>
            <span>
              Touche ta puce de profil en haut à droite : tu reviens à l’écran de choix des
              profils. Puis touche la corbeille à côté de ton profil. Le nom, les réponses, la
              progression et les lycées gardés sont effacés tout de suite.
            </span>
          </li>
          <li>
            <strong>Tout effacer</strong>
            <span>
              Dans les réglages du navigateur, efface les données de ce site (ou les cookies et
              données de site).
            </span>
          </li>
        </ul>
        <p className="legal-note">
          Supprimer un profil ne se défait pas : Mission Demain n’en garde aucune copie.
        </p>
      </article>

      <article className="legal-card">
        <div className="legal-card-head">
          <span className="legal-icon">
            <ShieldCheck size={19} />
          </span>
          <h2>Tes droits</h2>
        </div>
        <p>
          La loi sur la protection des données (RGPD) te donne le droit de voir tes informations,
          de les corriger et de les effacer. Comme tout reste dans ton navigateur et que Mission Demain ne
          collecte rien sur un serveur, tu peux le faire toi-même : regarde tes informations dans
          l’onglet « Résultats » et efface-les en supprimant ton profil.
        </p>
        <p>
          Aucune information n’est vendue ni transmise à des partenaires. Si Mission Demain t’est proposé
          par ton établissement, son délégué à la protection des données peut répondre à tes
          questions.
        </p>
      </article>
    </div>
  );
}

export default function InfoPage({ page, onBack, backLabel = 'Retour', onOpenPage, reportSource }) {
  const credits = page === 'credits';
  const signaler = page === 'signaler';
  return (
    <div className="legal-page">
      <div className="container legal-container">
        {onBack && (
          <button type="button" className="btn btn-small btn-ghost legal-back" onClick={onBack}>
            <ArrowLeft size={15} />
            {backLabel}
          </button>
        )}
        <span className="eyebrow">
          {signaler ? <MessageCircle size={14} /> : credits ? <Sparkles size={14} /> : <ShieldCheck size={14} />}
          {signaler ? 'Sans compte' : credits ? 'À propos de Mission Demain' : 'Ta vie privée'}
        </span>
        <h1>
          {signaler
            ? 'Signaler un problème ou proposer une idée'
            : credits
              ? 'Crédits'
              : 'Données personnelles'}
        </h1>
        {signaler ? (
          <>
            <p className="legal-lead">
              Tu n’as pas besoin de compte. Écris ton message ci-dessous : il est envoyé par e-mail
              à l’auteur de Mission Demain.
            </p>
            <Signalement
              source={reportSource}
              onBack={onBack}
              backLabel={backLabel}
              onOpenPage={onOpenPage}
            />
          </>
        ) : (
          <>
            <p className="legal-lead">
              {credits
                ? 'Mission Demain est un outil gratuit d’aide à l’orientation après la 3ème. Voici d’où viennent les informations et les outils qui le font fonctionner.'
                : 'Mission Demain fonctionne sans compte et sans serveur. Ce que tu écris reste dans ton navigateur, sur cet appareil, et rien n’est envoyé à Mission Demain.'}
            </p>
            <p className="legal-updated">Dernière mise à jour : {UPDATED}</p>
            {credits ? <CreditsContent onOpenPage={onOpenPage} /> : <DonneesContent />}
          </>
        )}
      </div>
    </div>
  );
}
