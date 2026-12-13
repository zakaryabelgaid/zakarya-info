"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DocumentMeta from "@/components/DocumentMeta";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubjectCard from "@/components/SubjectCard";
import type { LevelKey } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./DetailPage.module.css";

export default function LevelPageContent({ level }: { level: LevelKey }) {
  const { t } = useLanguage();
  const item = t.levels.items.find((entry) => entry.key === level);
  const subjects = t.subjects.items.filter((subject) =>
    subject.levels.includes(level)
  );

  if (!item) return null;

  return (
    <>
      <DocumentMeta
        title={`${item.title} | ${t.header.logo}`}
        description={item.description}
      />
      <Header />
      <main>
        <section className={styles.intro}>
          <div className="container">
            <Link href="/" className={styles.back}>
              <ArrowLeft size={16} aria-hidden="true" />
              {t.pages.back}
            </Link>
            <span className="eyebrow">{t.levels.eyebrow}</span>
            <h1 className={styles.heading}>{item.title}</h1>
            <span className={styles.tag}>{item.tag}</span>
            <p className={styles.lead}>{item.description}</p>
          </div>
        </section>

        <section className={`section ${styles.body}`}>
          <div className="container">
            <h2 className={styles.h2}>{t.pages.availableSubjects}</h2>
            <div className={styles.grid}>
              {subjects.map((subject) => (
                <SubjectCard key={subject.key} item={subject} />
              ))}
            </div>
            <Link href="/#register" className="btn btn-primary">
              {t.pages.levelCta}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
