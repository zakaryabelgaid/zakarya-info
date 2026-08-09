"use client";

import { PHONE_PRIMARY, PHONE_SECONDARY } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.hook}>{t.hero.hook}</p>
        <h1 className={styles.title}>{t.hero.title}</h1>
        <div className={styles.badge}>{t.hero.badge}</div>

        <div className={styles.actions}>
          <a href="#register" className="btn btn-primary">
            {t.hero.ctaPrimary}
          </a>
          <div className={styles.phoneGroup}>
            <span className={styles.phoneLabel}>{t.hero.ctaSecondary}</span>
            <div className={styles.phones}>
              <a href={`tel:${PHONE_PRIMARY}`} className={styles.phoneLink}>
                {PHONE_PRIMARY}
              </a>
              <span className={styles.separator}>/</span>
              <a href={`tel:${PHONE_SECONDARY}`} className={styles.phoneLink}>
                {PHONE_SECONDARY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
