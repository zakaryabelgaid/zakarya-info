import type { LevelKey, SubjectKey } from "@/lib/i18n";

export const LEVELS: LevelKey[] = ["lycee", "universite"];

export const SUBJECTS: SubjectKey[] = [
  "informatique",
  "algorithmique",
  "bases-de-donnees",
  "reseaux",
];

/**
 * Which subjects are offered for each level.
 * University modules are the current three; extend this map later.
 */
export const subjectsByLevel: Record<LevelKey, SubjectKey[]> = {
  lycee: ["informatique"],
  universite: ["algorithmique", "bases-de-donnees", "reseaux"],
};

export function isLevelKey(value: string): value is LevelKey {
  return LEVELS.includes(value as LevelKey);
}

export function isSubjectKey(value: string): value is SubjectKey {
  return SUBJECTS.includes(value as SubjectKey);
}
