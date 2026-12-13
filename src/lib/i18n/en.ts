import type { Translations } from "./types";

export const en: Translations = {
  dir: "ltr",
  lang: "en",
  meta: {
    title: "Zakarya Belgaid | Tutoring — from high school to university",
    description:
      "School and university tutoring: high school and university (L1/L2) in computer science, algorithms, databases and networks. In AR, FR and EN.",
  },
  header: {
    logo: "Zakarya Belgaid",
    logoTag: "Tutoring",
    nav: {
      levels: "Levels",
      subjects: "Subjects",
      how: "Method",
      faq: "FAQ",
    },
    cta: "Sign up",
  },
  hero: {
    eyebrow: "Tutoring for high school and university",
    title: "Level up, from high school to university.",
    subtitle:
      "Personalized support in computer science, with a focus on university students: algorithms, databases and networks.",
    badge: "Zakarya Belgaid — 4 years of university teaching experience",
    ctaPrimary: "Book my seat",
    ctaSecondary: "Call us:",
  },
  stats: [
    { value: "4+", label: "years teaching at university" },
    { value: "2", label: "cycles: high school and university" },
    { value: "3", label: "languages: AR · FR · EN" },
    { value: "L1–L2", label: "targeted university support" },
  ],
  levels: {
    eyebrow: "Levels",
    title: "High school and university",
    subtitle:
      "Each level has its own program and pace, with support that fits.",
    items: [
      {
        key: "lycee",
        title: "High school",
        tag: "1AS → 3AS",
        description:
          "Computer science in high school: programming basics, BAC and term exam preparation.",
      },
      {
        key: "universite",
        title: "University",
        tag: "L1 · L2",
        description:
          "Support in computer science modules: algorithms, databases and networks.",
      },
    ],
  },
  subjects: {
    eyebrow: "Subjects & modules",
    title: "What we teach",
    subtitle: "Pick a level to filter, or browse everything.",
    all: "All",
    items: [
      {
        key: "informatique",
        title: "Computer Science",
        tag: "High school",
        description:
          "Computer science and programming basics, with Baccalaureate preparation.",
        levels: ["lycee"],
        topics: ["Algorithms", "Programming", "Databases", "Networks"],
      },
      {
        key: "algorithmique",
        title: "Algorithms",
        tag: "L1 · L2",
        description:
          "From core concepts to analysis, complexity and hands-on practice.",
        levels: ["universite"],
        topics: ["Complexity", "Sorting & search", "Recursion", "Data structures"],
      },
      {
        key: "bases-de-donnees",
        title: "Databases",
        tag: "L1 · L2",
        description: "Modeling, SQL and designing solid databases.",
        levels: ["universite"],
        topics: ["SQL", "Modeling (MCD/MLD)", "Normalization", "Joins"],
      },
      {
        key: "reseaux",
        title: "Networks",
        tag: "L1 · L2",
        description: "Understand protocols and network architecture in practice.",
        levels: ["universite"],
        topics: ["OSI / TCP-IP", "IP addressing", "Routing", "Subnetting"],
      },
    ],
  },
  how: {
    eyebrow: "The method",
    title: "Sign up in three steps",
    subtitle: "Simple and fast: fill in the form, we'll call you back.",
    steps: [
      {
        title: "Pick your level",
        description: "From high school to university, depending on your need.",
      },
      {
        title: "Fill in the form",
        description: "Name, phone and level, email if you want.",
      },
      {
        title: "We contact you",
        description:
          "We confirm the schedule and details together by phone or WhatsApp.",
      },
    ],
  },
  instructor: {
    badge: "The teacher",
    title: "Zakarya Belgaid",
    highlight: "4 years of experience teaching at university.",
    reassurance:
      "Simple explanations from scratch, a focus on practical exercises and programming, and personal support for every student.",
    points: [
      "Simple explanations from scratch",
      "Practice and programming first",
      "Intensive BAC preparation",
      "University support (L1/L2)",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Everything you need to know",
    items: [
      {
        question: "Which levels do you cover?",
        answer: "High school and university (L1 and L2).",
      },
      {
        question: "Which university modules?",
        answer:
          "Algorithms, databases and networks for now, with more modules possible later.",
      },
      {
        question: "Do I need prior experience?",
        answer: "No, we start from the basics, especially in algorithms and programming.",
      },
      {
        question: "How do I register?",
        answer:
          "Fill in the registration form on this page and we'll call you to confirm the schedule and details.",
      },
      {
        question: "In which languages?",
        answer: "Arabic, French or English, depending on your preference.",
      },
    ],
  },
  form: {
    title: "Registration",
    subtitle: "Fill in the form and we'll contact you to confirm your seat.",
    name: "Full name",
    namePlaceholder: "e.g. Mohamed Ben Ali",
    phone: "Phone",
    phonePlaceholder: "05 00 00 00 00",
    level: "Level",
    levelPlaceholder: "Choose your level",
    subject: "Subject / Module",
    subjectPlaceholder: "Choose the subject",
    subjectHint: "Choose a level first to see the available subjects.",
    email: "Email",
    emailOptional: "(optional)",
    emailPlaceholder: "you@example.com",
    submit: "Confirm registration",
    submitting: "Sending…",
    success: "Registration received! We'll contact you soon.",
    error:
      "Something went wrong. Check your details or call us directly.",
    googleForm: "Form not working?",
    googleFormBtn: "Use the Google Form",
  },
  footer: {
    tagline:
      "Tutoring for high school and university, specialized in computer science and university modules.",
    links: "Quick links",
    contact: "Contact",
    phone: "Phone",
    email: "Email",
    social: "Follow us",
    facebook: "Facebook",
    whatsapp: "WhatsApp",
    rights: "© 2026 Zakarya Belgaid. All rights reserved.",
  },
  pages: {
    back: "Back to home",
    levelCta: "Register for this level",
    subjectCta: "Register for this subject",
    availableSubjects: "Available subjects",
    coveredTopics: "What we cover",
    concernedLevels: "Concerned levels",
  },
};
