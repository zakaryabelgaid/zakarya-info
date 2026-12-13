"use client";

import { ArrowDown, GraduationCap } from "lucide-react";
import { PHONE_PRIMARY, PHONE_SECONDARY } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">{t.hero.eyebrow}</span>

        <h1 className={styles.title}>{t.hero.title}</h1>
        <p className={styles.subtitle}>{t.hero.subtitle}</p>

        <div className={styles.badge}>
          <GraduationCap size={17} aria-hidden="true" />
          {t.hero.badge}
        </div>

        <div className={styles.actions}>
          <a href="#register" className="btn btn-primary">
            {t.hero.ctaPrimary}
            <ArrowDown size={16} aria-hidden="true" />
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

        <div className={styles.stats}>
          {t.stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
