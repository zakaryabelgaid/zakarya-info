"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Instructor.module.css";

export default function Instructor() {
  const { t } = useLanguage();

  return (
    <section className={`section ${styles.section}`} id="instructor">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.badge}>{t.instructor.badge}</div>
          <div className={styles.content}>
            <h2 className={styles.title}>{t.instructor.title}</h2>
            <p className={styles.highlight}>{t.instructor.highlight}</p>
            <p className={styles.reassurance}>{t.instructor.reassurance}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
