// English / Simplified Chinese switch, left of the name menu in the header.

import flagCn from 'flag-icons/flags/4x3/cn.svg';
import flagUs from 'flag-icons/flags/4x3/us.svg';

import { setLanguage, useLanguage, type Language } from './language.ts';
import styles from './LanguageToggle.module.css';

const OPTIONS: Array<{ lang: Language; flag: string; label: string }> = [
  { lang: 'en', flag: flagUs, label: 'English' },
  { lang: 'zh', flag: flagCn, label: '简体中文' },
];

export function LanguageToggle() {
  const lang = useLanguage();
  return (
    <div className={styles.toggle} role="group" aria-label="Language / 语言" data-no-translate>
      {OPTIONS.map((o) => (
        <button
          key={o.lang}
          type="button"
          className={styles.option}
          aria-pressed={lang === o.lang}
          aria-label={o.label}
          title={o.label}
          onClick={() => setLanguage(o.lang)}
        >
          <img src={o.flag} alt="" width={24} height={18} />
        </button>
      ))}
    </div>
  );
}
