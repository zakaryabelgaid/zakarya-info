export type Locale = "ar" | "fr" | "en";

export type LevelKey = "lycee" | "universite";

export type SubjectKey =
  | "informatique"
  | "algorithmique"
  | "bases-de-donnees"
  | "reseaux";

export type LevelItem = {
  key: LevelKey;
  title: string;
  tag: string;
  description: string;
};

export type SubjectItem = {
  key: SubjectKey;
  title: string;
  tag: string;
  description: string;
  levels: LevelKey[];
  topics: string[];
};

export type Translations = {
  dir: "rtl" | "ltr";
  lang: string;
  meta: { title: string; description: string };
  header: {
    logo: string;
    logoTag: string;
    nav: {
      levels: string;
      subjects: string;
      how: string;
      faq: string;
    };
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stats: { value: string; label: string }[];
  levels: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: LevelItem[];
  };
  subjects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    items: SubjectItem[];
  };
  how: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  instructor: {
    badge: string;
    title: string;
    highlight: string;
    reassurance: string;
    points: string[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  form: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    level: string;
    levelPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    subjectHint: string;
    email: string;
    emailOptional: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    googleForm: string;
    googleFormBtn: string;
  };
  footer: {
    tagline: string;
    links: string;
    contact: string;
    phone: string;
    email: string;
    social: string;
    facebook: string;
    whatsapp: string;
    rights: string;
  };
  pages: {
    back: string;
    levelCta: string;
    subjectCta: string;
    availableSubjects: string;
    coveredTopics: string;
    concernedLevels: string;
  };
};
