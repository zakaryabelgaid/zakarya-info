"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.how.eyebrow}</span>
          <h2 className="section-title">{t.how.title}</h2>
          <p className="section-sub">{t.how.subtitle}</p>
        </div>

        <ol className={styles.steps}>
          {t.how.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.num}>{index + 1}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
