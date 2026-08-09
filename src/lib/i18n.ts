export type Locale = "ar" | "fr" | "en";

export const locales: Locale[] = ["ar", "fr", "en"];

export const localeLabels: Record<Locale, string> = {
  ar: "AR",
  fr: "FR",
  en: "EN",
};

export type Translations = {
  dir: "rtl" | "ltr";
  lang: string;
  meta: { title: string; description: string };
  header: {
    logo: string;
    cta: string;
  };
  hero: {
    hook: string;
    title: string;
    badge: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  benefits: {
    title: string;
    items: { icon: string; title: string; description: string }[];
  };
  levels: {
    title: string;
    items: { level: string; title: string; description: string }[];
  };
  instructor: {
    title: string;
    highlight: string;
    reassurance: string;
    badge: string;
  };
  form: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    level: string;
    levelOptions: { value: string; label: string }[];
    email: string;
    emailPlaceholder: string;
    emailOptional: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    googleForm: string;
    googleFormBtn: string;
  };
  footer: {
    tagline: string;
    contact: string;
    phone: string;
    email: string;
    social: string;
    facebook: string;
    whatsapp: string;
    rights: string;
  };
};

export const translations: Record<Locale, Translations> = {
  ar: {
    dir: "rtl",
    lang: "ar",
    meta: {
      title: "زكرياء بلقايد | الإعلام الآلي للبكالوريا",
      description:
        "تفوق في بكالوريا الإعلام الآلي مع مدرّس ذو خبرة 4 سنوات في التدريس الجامعي. تحضير مكثف لـ 2AS و 3AS.",
    },
    header: {
      logo: "زكرياء بلقايد | الإعلام الآلي للبكالوريا",
      cta: "سجّل الآن",
    },
    hero: {
      hook: "هل أنت حائر أمام مادة الإعلام الآلي الجديدة؟",
      title: "تفوق في بكالوريا الإعلام الآلي",
      badge: "الأستاذ: زكرياء بلقايد — خبرة 4 سنوات في التدريس الجامعي",
      ctaPrimary: "احجز مكانك الآن",
      ctaSecondary: "التسجيل عبر الهاتف",
    },
    benefits: {
      title: "لماذا تختار هذا البرنامج؟",
      items: [
        {
          icon: "📚",
          title: "تبسيط شامل من الصفر",
          description:
            "تبسيط شامل لكل التفاصيل من الصفر — لا حاجة لخلفية سابقة قوية.",
        },
        {
          icon: "💻",
          title: "تركيز على التطبيق والبرمجة",
          description:
            "تركيز على التمارين التطبيقية والبرمجة (أكثر من النظري).",
        },
        {
          icon: "🎯",
          title: "تحضير مكثف للبكالوريا",
          description: "التحضير المكثف للامتحان البكالوريا (3 ثانوي).",
        },
        {
          icon: "🌱",
          title: "دعم خاص لـ 2AS",
          description: "دعم خاص لطلبة السنة الثانية ثانوي (2 ثانوي).",
        },
      ],
    },
    levels: {
      title: "المستويات المتاحة",
      items: [
        {
          level: "2AS",
          title: "الثانية ثانوي",
          description:
            "أساسيات المنطق، هياكل الخوارزميات، ومبادئ الإعلام الآلي.",
        },
        {
          level: "3AS",
          title: "الثالثة ثانوي — البكالوريا",
          description:
            "حل المسائل المكثف، تحليل الخوارزميات، البرمجة التطبيقية، ومحاكاة امتحان البكالوريا.",
        },
      ],
    },
    instructor: {
      title: "تعلّم مع من لديه خبرة في التدريس الجامعي",
      highlight:
        "مهندس دولة بخبرة أكثر من 4 سنوات في التدريس الجامعي.",
      reassurance:
        "تعلّم مباشرة من مدرّس لديه خبرة جامعية لتحويل المادة الجديدة إلى أعلى نقاطك في البكالوريا.",
      badge: "20/20",
    },
    form: {
      title: "سجّل الآن",
      subtitle: "الاسم، الهاتف والمستوى إلزاميان. البريد الإلكتروني اختياري.",
      name: "اسم الطالب الكامل",
      namePlaceholder: "مثال: أحمد بن علي",
      phone: "رقم الهاتف",
      phonePlaceholder: "05XX XX XX XX",
      level: "المستوى الدراسي",
      levelOptions: [
        { value: "3AS", label: "السنة الثالثة ثانوي (BAC)" },
        { value: "2AS", label: "السنة الثانية ثانوي (2AS)" },
      ],
      email: "البريد الإلكتروني",
      emailPlaceholder: "example@email.com",
      emailOptional: "(اختياري)",
      submit: "إرسال الطلب",
      submitting: "جاري الإرسال...",
      success: "تم تسليم طلبك بنجاح! سنتصل بك قريباً.",
      error: "حدث خطأ. يرجى المحاولة مرة أخرى أو استخدام نموذج Google.",
      googleForm: "أو سجّل مباشرة عبر نموذج Google Forms",
      googleFormBtn: "فتح نموذج Google",
    },
    footer: {
      tagline: "زكرياء بلقايد — الإعلام الآلي للبكالوريا",
      contact: "تواصل معنا",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      social: "تابعنا",
      facebook: "Facebook",
      whatsapp: "WhatsApp",
      rights: "© 2026 زكرياء بلقايد. جميع الحقوق محفوظة.",
    },
  },
  fr: {
    dir: "ltr",
    lang: "fr",
    meta: {
      title: "Zakarya Belgaid | Informatique Baccalauréat",
      description:
        "Maîtrisez l'informatique au Baccalauréat avec 4 ans d'expérience dans l'enseignement universitaire. Préparation 2AS & 3AS.",
    },
    header: {
      logo: "Zakarya Belgaid | Informatique BAC",
      cta: "S'inscrire",
    },
    hero: {
      hook: "Perdu face à la nouvelle épreuve d'informatique ?",
      title: "Maîtrisez l'Informatique au Baccalauréat",
      badge:
        "Prof. Zakarya Belgaid — 4 ans d'expérience dans l'enseignement universitaire",
      ctaPrimary: "Réservez votre place",
      ctaSecondary: "Inscription par téléphone",
    },
    benefits: {
      title: "Pourquoi choisir ce programme ?",
      items: [
        {
          icon: "📚",
          title: "Simplification complète",
          description:
            "Simplification exhaustive de chaque détail, depuis les bases.",
        },
        {
          icon: "💻",
          title: "Exercices pratiques et programmation",
          description:
            "Focus sur les exercices pratiques et la programmation (plus que la théorie).",
        },
        {
          icon: "🎯",
          title: "Préparation intensive au BAC",
          description: "Préparation intensive à l'examen du Baccalauréat (3AS).",
        },
        {
          icon: "🌱",
          title: "Soutien dédié 2AS",
          description:
            "Accompagnement spécial pour les élèves de 2ème année secondaire.",
        },
      ],
    },
    levels: {
      title: "Niveaux proposés",
      items: [
        {
          level: "2AS",
          title: "2ème année secondaire",
          description:
            "Fondamentaux de la logique, structures algorithmiques et bases de l'informatique.",
        },
        {
          level: "3AS",
          title: "3ème année — Baccalauréat",
          description:
            "Résolution intensive de problèmes, analyse d'algorithmes, programmation pratique et simulation d'examen BAC.",
        },
      ],
    },
    instructor: {
      title: "Apprenez avec un professeur expérimenté",
      highlight:
        "Ingénieur d'État avec plus de 4 ans d'expérience dans l'enseignement universitaire.",
      reassurance:
        "Apprenez directement d'un professeur ayant une expérience universitaire pour transformer cette nouvelle matière en votre meilleure note au BAC.",
      badge: "20/20",
    },
    form: {
      title: "Inscription",
      subtitle: "Nom, téléphone et niveau sont obligatoires. L'e-mail est optionnel.",
      name: "Nom complet de l'élève",
      namePlaceholder: "Ex: Ahmed Benali",
      phone: "Numéro de téléphone",
      phonePlaceholder: "05XX XX XX XX",
      level: "Niveau scolaire",
      levelOptions: [
        { value: "3AS", label: "3ème année secondaire (BAC)" },
        { value: "2AS", label: "2ème année secondaire (2AS)" },
      ],
      email: "Adresse e-mail",
      emailPlaceholder: "exemple@email.com",
      emailOptional: "(optionnel)",
      submit: "Envoyer la demande",
      submitting: "Envoi en cours...",
      success: "Votre demande a été envoyée avec succès ! Nous vous contacterons bientôt.",
      error: "Une erreur s'est produite. Réessayez ou utilisez le formulaire Google.",
      googleForm: "Ou inscrivez-vous directement via Google Forms",
      googleFormBtn: "Ouvrir Google Forms",
    },
    footer: {
      tagline: "Zakarya Belgaid — Informatique Baccalauréat",
      contact: "Contact",
      phone: "Téléphone",
      email: "E-mail",
      social: "Réseaux sociaux",
      facebook: "Facebook",
      whatsapp: "WhatsApp",
      rights: "© 2026 Zakarya Belgaid. Tous droits réservés.",
    },
  },
  en: {
    dir: "ltr",
    lang: "en",
    meta: {
      title: "Zakarya Belgaid | Baccalaureate Computer Science",
      description:
        "Master Baccalaureate Computer Science with 4 years of experience teaching at university. 2AS & 3AS preparation.",
    },
    header: {
      logo: "Zakarya Belgaid | CS for BAC",
      cta: "Register Now",
    },
    hero: {
      hook: "Confused by the new Computer Science exam?",
      title: "Master Baccalaureate Computer Science",
      badge:
        "Prof. Zakarya Belgaid — 4 years of experience teaching at university",
      ctaPrimary: "Book Your Seat",
      ctaSecondary: "Call Us to Register",
    },
    benefits: {
      title: "Why choose this program?",
      items: [
        {
          icon: "📚",
          title: "Complete simplification from scratch",
          description:
            "Comprehensive simplification of every detail from the ground up.",
        },
        {
          icon: "💻",
          title: "Practical exercises & coding",
          description:
            "Focus on practical exercises and coding (more than theory).",
        },
        {
          icon: "🎯",
          title: "Intensive BAC preparation",
          description: "Intensive Baccalaureate exam preparation (3AS).",
        },
        {
          icon: "🌱",
          title: "Dedicated 2AS support",
          description: "Special foundation support for 2nd-year secondary students.",
        },
      ],
    },
    levels: {
      title: "Course levels offered",
      items: [
        {
          level: "2AS",
          title: "2nd year secondary",
          description:
            "Logic fundamentals, algorithm structures, and computer science basics.",
        },
        {
          level: "3AS",
          title: "3rd year — Baccalaureate",
          description:
            "Intensive problem-solving, algorithm analysis, practical coding, and BAC exam simulation.",
        },
      ],
    },
    instructor: {
      title: "Learn from an experienced teacher",
      highlight:
        "State Engineer with 4+ years of experience teaching at university.",
      reassurance:
        "Learn directly from a teacher with university experience to turn the new subject into your highest scoring module.",
      badge: "20/20",
    },
    form: {
      title: "Register Now",
      subtitle: "Name, phone, and level are required. Email is optional.",
      name: "Student's full name",
      namePlaceholder: "e.g. Ahmed Benali",
      phone: "Phone number",
      phonePlaceholder: "05XX XX XX XX",
      level: "School level",
      levelOptions: [
        { value: "3AS", label: "3rd year secondary (BAC)" },
        { value: "2AS", label: "2nd year secondary (2AS)" },
      ],
      email: "Email address",
      emailPlaceholder: "example@email.com",
      emailOptional: "(optional)",
      submit: "Submit request",
      submitting: "Submitting...",
      success: "Your request was submitted successfully! We'll contact you soon.",
      error: "Something went wrong. Please try again or use the Google Form.",
      googleForm: "Or register directly via Google Forms",
      googleFormBtn: "Open Google Form",
    },
    footer: {
      tagline: "Zakarya Belgaid — Baccalaureate Computer Science",
      contact: "Contact us",
      phone: "Phone",
      email: "Email",
      social: "Follow us",
      facebook: "Facebook",
      whatsapp: "WhatsApp",
      rights: "© 2026 Zakarya Belgaid. All rights reserved.",
    },
  },
};

export const PHONE_PRIMARY = "0540299820";
export const PHONE_SECONDARY = "0697984974";
export const EMAIL = "zakarya.belgaid@gmail.com";
