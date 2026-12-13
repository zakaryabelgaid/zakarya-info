import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LevelPageContent from "@/components/pages/LevelPageContent";
import { LEVELS, isLevelKey } from "@/lib/catalog";
import { translations, type LevelKey } from "@/lib/i18n";

type Props = {
  params: Promise<{ level: string }>;
};

export function generateStaticParams() {
  return LEVELS.map((level) => ({ level }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level } = await params;
  const item = translations.ar.levels.items.find(
    (entry) => entry.key === level
  );

  if (!item) return {};

  return {
    title: `${item.title} | ${translations.ar.header.logo}`,
    description: item.description,
  };
}

export default async function LevelPage({ params }: Props) {
  const { level } = await params;

  if (!isLevelKey(level)) notFound();

  return <LevelPageContent level={level as LevelKey} />;
}
