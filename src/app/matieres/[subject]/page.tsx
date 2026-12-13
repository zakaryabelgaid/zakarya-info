import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubjectPageContent from "@/components/pages/SubjectPageContent";
import { SUBJECTS, isSubjectKey } from "@/lib/catalog";
import { translations, type SubjectKey } from "@/lib/i18n";

type Props = {
  params: Promise<{ subject: string }>;
};

export function generateStaticParams() {
  return SUBJECTS.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject } = await params;
  const item = translations.ar.subjects.items.find(
    (entry) => entry.key === subject
  );

  if (!item) return {};

  return {
    title: `${item.title} | ${translations.ar.header.logo}`,
    description: item.description,
  };
}

export default async function SubjectPage({ params }: Props) {
  const { subject } = await params;

  if (!isSubjectKey(subject)) notFound();

  return <SubjectPageContent subject={subject as SubjectKey} />;
}
