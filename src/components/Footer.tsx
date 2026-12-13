"use client";

import Link from "next/link";
import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import {
  EMAIL,
  FACEBOOK_URL,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  WHATSAPP_URL,
} from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <Link href="/" className={styles.brand}>
              <span className={styles.monogram} aria-hidden="true">
                ZB
              </span>
              <span>{t.header.logo}</span>
            </Link>
            <p className={styles.tagline}>{t.footer.tagline}</p>
          </div>

          <nav className={styles.block} aria-label={t.footer.links}>
            <h3 className={styles.heading}>{t.footer.links}</h3>
            <div className={styles.links}>
              <Link href="/#levels">{t.header.nav.levels}</Link>
              <Link href="/#subjects">{t.header.nav.subjects}</Link>
              <Link href="/#faq">{t.header.nav.faq}</Link>
              <Link href="/inscription">{t.header.cta}</Link>
            </div>
          </nav>

          <div className={styles.block}>
            <h3 className={styles.heading}>{t.footer.contact}</h3>
            <div className={styles.links}>
              <a href={`tel:${PHONE_PRIMARY}`}>
                <Phone size={14} aria-hidden="true" />
                <span dir="ltr">{PHONE_PRIMARY}</span>
              </a>
              <a href={`tel:${PHONE_SECONDARY}`}>
                <Phone size={14} aria-hidden="true" />
                <span dir="ltr">{PHONE_SECONDARY}</span>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={14} aria-hidden="true" />
                <span dir="ltr">{EMAIL}</span>
              </a>
            </div>
          </div>

          <div className={styles.block}>
            <h3 className={styles.heading}>{t.footer.social}</h3>
            <div className={styles.links}>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                <Globe size={14} aria-hidden="true" />
                {t.footer.facebook}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={14} aria-hidden="true" />
                {t.footer.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
