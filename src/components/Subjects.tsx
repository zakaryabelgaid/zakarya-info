"use client";

import { useState } from "react";
import type { LevelKey } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import SubjectCard from "./SubjectCard";
import styles from "./Subjects.module.css";

type Props = {
  fixedLevel?: LevelKey;
};

export default function Subjects({ fixedLevel }: Props) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<LevelKey | "all">("all");

  const active = fixedLevel ?? filter;
  const items = t.subjects.items.filter(
    (item) => active === "all" || item.levels.includes(active)
  );

  return (
    <section id="subjects" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.subjects.eyebrow}</span>
          <h2 className="section-title">{t.subjects.title}</h2>
          <p className="section-sub">{t.subjects.subtitle}</p>
        </div>

        {!fixedLevel && (
          <div className={styles.filters} role="group" aria-label={t.subjects.title}>
            <button
              type="button"
              className={`${styles.filter} ${active === "all" ? styles.active : ""}`}
              onClick={() => setFilter("all")}
              aria-pressed={active === "all"}
            >
              {t.subjects.all}
            </button>
            {t.levels.items.map((level) => (
              <button
                key={level.key}
                type="button"
                className={`${styles.filter} ${active === level.key ? styles.active : ""}`}
                onClick={() => setFilter(level.key)}
                aria-pressed={active === level.key}
              >
                {level.title}
              </button>
            ))}
          </div>
        )}

        <div className={styles.grid}>
          {items.map((item) => (
            <SubjectCard key={item.key} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
