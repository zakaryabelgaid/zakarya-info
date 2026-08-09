"use client";

import { locales, localeLabels, type Locale } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Header.module.css";

export default function Header() {
  const { locale, t, setLocale } = useLanguage();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.logo}>
          {t.header.logo}
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          <div className={styles.langSwitcher} role="group" aria-label="Language">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className={`${styles.langBtn} ${locale === code ? styles.langActive : ""}`}
                onClick={() => setLocale(code as Locale)}
                aria-pressed={locale === code}
              >
                {localeLabels[code]}
              </button>
            ))}
          </div>

          <a href="#register" className={`btn btn-primary ${styles.cta}`}>
            {t.header.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
