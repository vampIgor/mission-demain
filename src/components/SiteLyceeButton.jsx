import { useEffect, useRef, useState } from 'react';
import { Globe, RefreshCw } from 'lucide-react';
import { estSiteMort, verifierSiteWeb } from '../lib/sitesWeb.js';

// Bouton « Site du lycée » :
// - adresse connue comme injoignable (liste vérifiée) : simple étiquette, pas de lien ;
// - sinon, au clic : l'onglet s'ouvre tout de suite, le site est testé 4 s et
//   l'onglet n'y va que si le serveur répond. Sinon l'onglet se ferme et le
//   bouton indique que le site ne répond pas.
export default function SiteLyceeButton({ url }) {
  const mortConnu = estSiteMort(url);
  const [echec, setEchec] = useState(false);
  const [verification, setVerification] = useState(false);
  const monte = useRef(true);

  useEffect(() => {
    monte.current = true;
    setEchec(false);
    setVerification(false);
    return () => {
      monte.current = false;
    };
  }, [url]);

  if (mortConnu || echec) {
    return (
      <span
        className="btn btn-small btn-outline site-lycee-indispo"
        title="Le site officiel ne répond pas. La fiche Onisep donne les informations à jour."
      >
        <Globe size={14} />
        Site du lycée ne répond pas
      </span>
    );
  }

  const ouvrir = async (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (verification) {
      event.preventDefault();
      return;
    }
    // Ouvrir l'onglet tout de suite : après l'attente, le navigateur le bloquerait.
    const onglet = window.open('about:blank', '_blank');
    if (!onglet) return; // onglet refusé : le lien s'ouvre normalement
    event.preventDefault();
    try {
      onglet.opener = null;
    } catch {
      /* rien */
    }
    setVerification(true);
    const resultat = await verifierSiteWeb(url);
    if (resultat === 'mort') {
      try {
        onglet.close();
      } catch {
        /* rien */
      }
      if (monte.current) {
        setVerification(false);
        setEchec(true);
      }
      return;
    }
    try {
      onglet.location.href = url;
    } catch {
      window.open(url, '_blank', 'noreferrer');
    }
    if (monte.current) setVerification(false);
  };

  return (
    <a
      className={`btn btn-small btn-outline ${verification ? 'site-lycee-verif' : ''}`}
      href={url}
      target="_blank"
      rel="noreferrer"
      onClick={ouvrir}
      aria-busy={verification || undefined}
    >
      {verification ? (
        <RefreshCw size={14} className="spin" />
      ) : (
        <Globe size={14} />
      )}
      {verification ? 'Vérification du site…' : 'Site du lycée'}
    </a>
  );
}
