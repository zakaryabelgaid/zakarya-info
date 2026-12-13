"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Levels.module.css";

export default function Levels() {
  const { t } = useLanguage();

  return (
    <section id="levels" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.levels.eyebrow}</span>
          <h2 className="section-title">{t.levels.title}</h2>
          <p className="section-sub">{t.levels.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {t.levels.items.map((item, index) => (
            <Link
              key={item.key}
              href={`/niveaux/${item.key}`}
              className={styles.card}
            >
              <div className={styles.top}>
                <span className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.tag}>{item.tag}</span>
              </div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.desc}>{item.description}</p>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
