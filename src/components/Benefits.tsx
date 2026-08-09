"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Benefits.module.css";

export default function Benefits() {
  const { t } = useLanguage();

  return (
    <section className="section" id="benefits">
      <div className="container">
        <h2 className="section-title">{t.benefits.title}</h2>
        <div className={`grid-4 ${styles.grid}`}>
          {t.benefits.items.map((item) => (
            <article key={item.title} className={`card card-white ${styles.card}`}>
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
