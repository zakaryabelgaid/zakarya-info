import type { Translations } from "./types";

export const fr: Translations = {
  dir: "ltr",
  lang: "fr",
  meta: {
    title: "Zakarya Belgaid | Cours de soutien — du lycée à l'université",
    description:
      "Soutien scolaire et universitaire : lycée et université (L1/L2) en informatique, algorithmique, bases de données et réseaux. En AR, FR et EN.",
  },
  header: {
    logo: "Zakarya Belgaid",
    logoTag: "Cours de soutien",
    nav: {
      levels: "Niveaux",
      subjects: "Matières",
      how: "Méthode",
      faq: "FAQ",
    },
    cta: "S'inscrire",
  },
  hero: {
    eyebrow: "Cours de soutien lycée et université",
    title: "Progressez, du lycée à l'université.",
    subtitle:
      "Un accompagnement personnalisé en informatique, avec un focus pour les étudiants : algorithmique, bases de données et réseaux.",
    badge:
      "Zakarya Belgaid — 4 ans d'expérience dans l'enseignement universitaire",
    ctaPrimary: "Réserver ma place",
    ctaSecondary: "Appelez-nous :",
  },
  stats: [
    { value: "4+", label: "années d'enseignement universitaire" },
    { value: "2", label: "cycles : lycée et université" },
    { value: "3", label: "langues : AR · FR · EN" },
    { value: "L1–L2", label: "soutien universitaire ciblé" },
  ],
  levels: {
    eyebrow: "Les niveaux",
    title: "Lycée et université",
    subtitle:
      "Chaque niveau a son programme et son rythme, avec un accompagnement adapté.",
    items: [
      {
        key: "lycee",
        title: "Lycée",
        tag: "1AS → 3AS",
        description:
          "L'informatique au lycée : bases de la programmation, préparation du BAC et des examens trimestriels.",
      },
      {
        key: "universite",
        title: "Université",
        tag: "L1 · L2",
        description:
          "Soutien dans les modules d'informatique : algorithmique, bases de données et réseaux.",
      },
    ],
  },
  subjects: {
    eyebrow: "Matières & modules",
    title: "Ce que nous enseignons",
    subtitle: "Choisissez un niveau pour filtrer, ou parcourez tout.",
    all: "Tous",
    items: [
      {
        key: "informatique",
        title: "Informatique",
        tag: "Lycée",
        description:
          "Bases de l'informatique et de la programmation, avec préparation au Baccalauréat.",
        levels: ["lycee"],
        topics: ["Algorithmique", "Programmation", "Bases de données", "Réseaux"],
      },
      {
        key: "algorithmique",
        title: "Algorithmique",
        tag: "L1 · L2",
        description:
          "Des concepts de base à l'analyse, la complexité et la pratique.",
        levels: ["universite"],
        topics: ["Complexité", "Tri & recherche", "Récursivité", "Structures de données"],
      },
      {
        key: "bases-de-donnees",
        title: "Bases de données",
        tag: "L1 · L2",
        description: "Modélisation, SQL et conception de bases solides.",
        levels: ["universite"],
        topics: ["SQL", "Modélisation (MCD/MLD)", "Normalisation", "Jointures"],
      },
      {
        key: "reseaux",
        title: "Réseaux",
        tag: "L1 · L2",
        description: "Comprendre les protocoles et l'architecture des réseaux.",
        levels: ["universite"],
        topics: ["OSI / TCP-IP", "Adressage IP", "Routage", "Subnetting"],
      },
    ],
  },
  how: {
    eyebrow: "La méthode",
    title: "S'inscrire en trois étapes",
    subtitle: "Simple et rapide : remplissez le formulaire, on vous rappelle.",
    steps: [
      {
        title: "Choisissez votre niveau",
        description: "Du lycée à l'université, selon votre besoin.",
      },
      {
        title: "Remplissez le formulaire",
        description: "Nom, téléphone et niveau, email si vous voulez.",
      },
      {
        title: "Nous vous contactons",
        description:
          "Nous confirmons ensemble l'horaire et les détails par téléphone ou WhatsApp.",
      },
    ],
  },
  instructor: {
    badge: "Le professeur",
    title: "Zakarya Belgaid",
    highlight: "4 ans d'expérience dans l'enseignement universitaire.",
    reassurance:
      "Des explications simples à partir de zéro, un accent sur les exercices pratiques et la programmation, et un accompagnement personnel pour chaque étudiant.",
    points: [
      "Explications simples, à partir de zéro",
      "Priorité à la pratique et à la programmation",
      "Préparation intensive au BAC",
      "Accompagnement universitaire (L1/L2)",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Tout ce qu'il faut savoir",
    items: [
      {
        question: "Quels niveaux sont couverts ?",
        answer: "Lycée et université (L1 et L2).",
      },
      {
        question: "Quels modules à l'université ?",
        answer:
          "Algorithmique, bases de données et réseaux pour l'instant, d'autres modules pourront s'ajouter.",
      },
      {
        question: "Faut-il un niveau préalable ?",
        answer:
          "Non, on commence par les bases, notamment en algorithmique et en programmation.",
      },
      {
        question: "Comment s'inscrire ?",
        answer:
          "Remplissez le formulaire de cette page : nous vous rappelons pour confirmer l'horaire et les détails.",
      },
      {
        question: "Dans quelles langues ?",
        answer: "Arabe, français ou anglais, selon votre préférence.",
      },
    ],
  },
  form: {
    title: "Inscription",
    subtitle:
      "Remplissez le formulaire et nous vous contacterons pour confirmer votre place.",
    name: "Nom complet",
    namePlaceholder: "Ex. : Mohamed Ben Ali",
    phone: "Téléphone",
    phonePlaceholder: "05 00 00 00 00",
    level: "Niveau",
    levelPlaceholder: "Choisissez votre niveau",
    subject: "Matière / Module",
    subjectPlaceholder: "Choisissez la matière",
    subjectHint: "Choisissez d'abord un niveau pour voir les matières.",
    email: "Email",
    emailOptional: "(facultatif)",
    emailPlaceholder: "you@example.com",
    submit: "Confirmer l'inscription",
    submitting: "Envoi…",
    success: "Inscription bien reçue ! Nous vous contacterons bientôt.",
    error:
      "Une erreur est survenue. Vérifiez vos informations ou appelez-nous directement.",
    googleForm: "Un problème avec le formulaire ?",
    googleFormBtn: "Utiliser le formulaire Google",
  },
  footer: {
    tagline:
      "Cours de soutien lycée et université, spécialisés en informatique et modules universitaires.",
    links: "Liens rapides",
    contact: "Contact",
    phone: "Téléphone",
    email: "Email",
    social: "Suivez-nous",
    facebook: "Facebook",
    whatsapp: "WhatsApp",
    rights: "© 2026 Zakarya Belgaid. Tous droits réservés.",
  },
  pages: {
    back: "Retour à l'accueil",
    levelCta: "S'inscrire à ce niveau",
    subjectCta: "S'inscrire à cette matière",
    availableSubjects: "Matières disponibles",
    coveredTopics: "Au programme",
    concernedLevels: "Niveaux concernés",
  },
};
