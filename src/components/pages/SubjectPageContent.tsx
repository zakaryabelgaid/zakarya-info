"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DocumentMeta from "@/components/DocumentMeta";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { SubjectKey } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./DetailPage.module.css";

export default function SubjectPageContent({
  subject,
}: {
  subject: SubjectKey;
}) {
  const { t } = useLanguage();
  const item = t.subjects.items.find((entry) => entry.key === subject);
  const relatedLevels = item
    ? t.levels.items.filter((level) => item.levels.includes(level.key))
    : [];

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
            <span className="eyebrow">{t.subjects.eyebrow}</span>
            <h1 className={styles.heading}>{item.title}</h1>
            <span className={styles.tag}>{item.tag}</span>
            <p className={styles.lead}>{item.description}</p>
          </div>
        </section>

        <section className={`section ${styles.body}`}>
          <div className={`container ${styles.detailGrid}`}>
            <div>
              <h2 className={styles.h2}>{t.pages.coveredTopics}</h2>
              <ul className={styles.topics}>
                {item.topics.map((topic) => (
                  <li key={topic} className={styles.topic}>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={styles.h2}>{t.pages.concernedLevels}</h2>
              <div className={styles.levelsRow}>
                {relatedLevels.map((level) => (
                  <Link
                    key={level.key}
                    href={`/niveaux/${level.key}`}
                    className={styles.levelLink}
                  >
                    <span>{level.title}</span>
                    <span className={styles.levelTag}>{level.tag}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="container">
            <Link href="/#register" className="btn btn-primary">
              {t.pages.subjectCta}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
