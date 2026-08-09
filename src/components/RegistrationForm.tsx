"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./RegistrationForm.module.css";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function RegistrationForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<FormStatus>("idle");

  const googleFormUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;
  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      level: String(formData.get("level") ?? ""),
      email: String(formData.get("email") ?? "").trim(),
    };

    if (!payload.name || !payload.phone || !payload.level) {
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

      // no-cors returns opaque response; treat as success if no throw
      void response;
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className={`section ${styles.section}`} id="register">
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-title">{t.form.title}</h2>
          <p className={styles.subtitle}>{t.form.subtitle}</p>
        </div>

        <div className={styles.wrapper}>
          {status === "success" ? (
            <div className={styles.success} role="status">
              <span className={styles.successIcon} aria-hidden="true">
                ✓
              </span>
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
                <select id="level" name="level" required defaultValue="">
                  <option value="" disabled>
                    —
                  </option>
                  {t.form.levelOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="email">
                  {t.form.email}{" "}
                  <span className={styles.optional}>{t.form.emailOptional}</span>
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
                {status === "submitting" ? t.form.submitting : t.form.submit}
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
    </section>
  );
}
