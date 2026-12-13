"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  title?: string;
  description?: string;
};

export default function DocumentMeta({ title, description }: Props) {
  const { t } = useLanguage();

  const resolvedTitle = title ?? t.meta.title;
  const resolvedDescription = description ?? t.meta.description;

  useEffect(() => {
    document.title = resolvedTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", resolvedDescription);
    }
  }, [resolvedTitle, resolvedDescription]);

  return null;
}
