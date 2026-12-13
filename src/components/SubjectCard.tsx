"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Binary,
  Code2,
  Database,
  Network,
  type LucideIcon,
} from "lucide-react";
import type { SubjectItem, SubjectKey } from "@/lib/i18n";
import styles from "./SubjectCard.module.css";

const icons: Record<SubjectKey, LucideIcon> = {
  informatique: Code2,
  algorithmique: Binary,
  "bases-de-donnees": Database,
  reseaux: Network,
};

export default function SubjectCard({ item }: { item: SubjectItem }) {
  const Icon = icons[item.key];

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          <Icon size={20} />
        </span>
        <span className={styles.tag}>{item.tag}</span>
      </div>

      <h3 className={styles.title}>{item.title}</h3>
      <p className={styles.desc}>{item.description}</p>

      <ul className={styles.topics}>
        {item.topics.map((topic) => (
          <li key={topic} className={styles.topic}>
            {topic}
          </li>
        ))}
      </ul>

      <Link
        href={`/matieres/${item.key}`}
        className={styles.more}
        aria-label={item.title}
      >
        <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
