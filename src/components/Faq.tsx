"use client";

import { Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Faq.module.css";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={`section-head ${styles.head}`}>
            <span className="eyebrow">{t.faq.eyebrow}</span>
            <h2 className="section-title">{t.faq.title}</h2>
          </div>

          <div className={styles.items}>
            {t.faq.items.map((item) => (
              <details key={item.question} className={styles.item}>
                <summary className={styles.summary}>
                  <span>{item.question}</span>
                  <Plus size={18} className={styles.icon} aria-hidden="true" />
                </summary>
                <p className={styles.answer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
