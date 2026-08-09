"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Levels.module.css";

export default function Levels() {
  const { t } = useLanguage();

  return (
    <section className={`section ${styles.section}`} id="levels">
      <div className="container">
        <h2 className="section-title">{t.levels.title}</h2>
        <div className={`grid-2 ${styles.grid}`}>
          {t.levels.items.map((item) => (
            <article key={item.level} className={`card ${styles.card}`}>
              <span className={styles.levelBadge}>{item.level}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.desc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
