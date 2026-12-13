import type { MetadataRoute } from "next";
import { LEVELS, SUBJECTS } from "@/lib/catalog";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zakarya-info.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const levelEntries: MetadataRoute.Sitemap = LEVELS.map((level) => ({
    url: `${baseUrl}/niveaux/${level}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const subjectEntries: MetadataRoute.Sitemap = SUBJECTS.map((subject) => ({
    url: `${baseUrl}/matieres/${subject}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/inscription`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...levelEntries,
    ...subjectEntries,
  ];
}
