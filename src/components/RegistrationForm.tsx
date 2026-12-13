"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Phone, Send } from "lucide-react";
import {
  PHONE_PRIMARY,
  type LevelKey,
} from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./RegistrationForm.module.css";

type FormStatus = "idle" | "submitting" | "success" | "error";

type Props = {
  headingLevel?: "h1" | "h2";
};

export default function RegistrationForm({ headingLevel = "h2" }: Props) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [level, setLevel] = useState("");

  const Heading = headingLevel;

  const googleFormUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;
  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  const subjectOptions = level
    ? t.subjects.items.filter((item) =>
        item.levels.includes(level as LevelKey)
      )
    : [];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const levelKey = String(formData.get("level") ?? "");
    const subjectKey = String(formData.get("subject") ?? "");

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      level:
        t.levels.items.find((item) => item.key === levelKey)?.title ?? levelKey,
      subject:
        t.subjects.items.find((item) => item.key === subjectKey)?.title ??
        subjectKey,
      email: String(formData.get("email") ?? "").trim(),
    };

    if (!payload.name || !payload.phone || !levelKey || !subjectKey) {
      setStatus("error");
      return;
    }

    if (!formEndpoint || formEndpoint.includes("YOUR_SCRIPT_ID")) {
      setStatus("error");
      return;
    }

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // no-cors returns an opaque response; treat as success if it didn't throw
      void response;
      setStatus("success");
      form.reset();
      setLevel("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="register" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.intro}>
            <Heading className={styles.title}>{t.form.title}</Heading>
            <p className={styles.subtitle}>{t.form.subtitle}</p>
            <a href={`tel:${PHONE_PRIMARY}`} className={styles.phone}>
              <Phone size={16} aria-hidden="true" />
              <span dir="ltr">{PHONE_PRIMARY}</span>
            </a>
          </div>

          <div className={styles.card}>
            {status === "success" ? (
              <div className={styles.success} role="status">
                <CheckCircle2 size={44} className={styles.successIcon} aria-hidden="true" />
                <p>{t.form.success}</p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStatus("idle")}
                >
                  {t.form.submit}
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                  <label htmlFor="name">{t.form.name}</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.form.namePlaceholder}
                    autoComplete="name"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="phone">{t.form.phone}</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder={t.form.phonePlaceholder}
                    autoComplete="tel"
                    dir="ltr"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="level">{t.form.level}</label>
                  <select
                    id="level"
                    name="level"
                    required
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    <option value="" disabled>
                      {t.form.levelPlaceholder}
                    </option>
                    {t.levels.items.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="subject">{t.form.subject}</label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    disabled={!level}
                    key={level}
                  >
                    <option value="" disabled>
                      {level ? t.form.subjectPlaceholder : t.form.subjectHint}
                    </option>
                    {subjectOptions.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${styles.field} ${styles.full}`}>
                  <label htmlFor="email">
                    {t.form.email}{" "}
                    <span className={styles.optional}>
                      {t.form.emailOptional}
                    </span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.form.emailPlaceholder}
                    autoComplete="email"
                    dir="ltr"
                  />
                </div>

                {status === "error" && (
                  <p className={styles.error} role="alert">
                    {t.form.error}
                  </p>
                )}

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.submit}`}
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    t.form.submitting
                  ) : (
                    <>
                      {t.form.submit}
                      <Send size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}

            {googleFormUrl && !googleFormUrl.includes("YOUR_FORM_ID") && (
              <div className={styles.fallback}>
                <p>{t.form.googleForm}</p>
                <a
                  href={googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  {t.form.googleFormBtn}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
