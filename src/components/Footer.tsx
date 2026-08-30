"use client";

import { EMAIL, PHONE_PRIMARY, PHONE_SECONDARY } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.tagline}>{t.footer.tagline}</p>

        <div className={styles.grid}>
          <div className={styles.block}>
            <h3 className={styles.heading}>{t.footer.contact}</h3>
            <div className={styles.links}>
              <p>
                <span className={styles.label}>{t.footer.phone}:</span>{" "}
                <a href={`tel:${PHONE_PRIMARY}`} dir="ltr">
                  {PHONE_PRIMARY}
                </a>
                {" / "}
                <a href={`tel:${PHONE_SECONDARY}`} dir="ltr">
                  {PHONE_SECONDARY}
                </a>
              </p>
              <p>
                <span className={styles.label}>{t.footer.email}:</span>{" "}
                <a href={`mailto:${EMAIL}`} dir="ltr">
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>

          <div className={styles.block}>
            <h3 className={styles.heading}>{t.footer.social}</h3>
            <div className={styles.socials}>
              <a
                href="https://www.facebook.com/profile.php?id=61593946111752"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                {t.footer.facebook}
              </a>
              <a
                href={`https://wa.me/213${PHONE_PRIMARY.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                {t.footer.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <p className={styles.rights}>{t.footer.rights}</p>
      </div>
    </footer>
  );
}
