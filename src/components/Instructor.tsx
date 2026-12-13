"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Instructor.module.css";

export default function Instructor() {
  const { t } = useLanguage();

  return (
    <section id="instructor" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.content}>
            <span className={styles.badge}>{t.instructor.badge}</span>
            <h2 className={styles.name}>{t.instructor.title}</h2>
            <p className={styles.highlight}>{t.instructor.highlight}</p>
            <p className={styles.reassurance}>{t.instructor.reassurance}</p>

            <ul className={styles.points}>
              {t.instructor.points.map((point) => (
                <li key={point} className={styles.point}>
                  <span className={styles.check} aria-hidden="true">
                    <Check size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <div className={styles.ring}>
              <div className={styles.core}>
                <span className={styles.monogram}>ZB</span>
              </div>
            </div>
            <span className={styles.dot1} />
            <span className={styles.dot2} />
            <span className={styles.dot3} />
          </div>
        </div>
      </div>
    </section>
  );
}
