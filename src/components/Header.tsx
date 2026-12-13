"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { locales, localeLabels } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Header.module.css";

export default function Header() {
  const { locale, t, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/#levels", label: t.header.nav.levels },
    { href: "/#subjects", label: t.header.nav.subjects },
    { href: "/#how", label: t.header.nav.how },
    { href: "/#faq", label: t.header.nav.faq },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.monogram} aria-hidden="true">
            ZB
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{t.header.logo}</span>
            <span className={styles.brandTag}>{t.header.logoTag}</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.langSwitcher} role="group" aria-label="Language">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className={`${styles.langBtn} ${locale === code ? styles.langActive : ""}`}
                onClick={() => setLocale(code)}
                aria-pressed={locale === code}
              >
                {localeLabels[code]}
              </button>
            ))}
          </div>

          <Link href="/inscription" className={`btn btn-primary ${styles.cta}`}>
            {t.header.cta}
          </Link>

          <button
            type="button"
            className={styles.burger}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.mobilePanel}>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/inscription"
              className={`btn btn-primary ${styles.mobileCta}`}
              onClick={() => setOpen(false)}
            >
              {t.header.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
