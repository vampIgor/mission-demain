import { Globe } from 'lucide-react';
import { LANGUAGES } from '../lib/lang.js';
import { useT } from '../lib/i18n.jsx';

// Sélecteur de langue discret : la langue choisie est gardée dans le profil.
export default function LanguageSelect({ lang, onChange }) {
  const t = useT();
  return (
    <span className="lang-select">
      <Globe size={15} aria-hidden="true" />
      <select
        value={lang}
        onChange={(event) => onChange && onChange(event.target.value)}
        aria-label={t('common.langLabel')}
        title={t('common.langLabel')}
      >
        {LANGUAGES.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </span>
  );
}
