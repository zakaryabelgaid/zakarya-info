import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegistrationForm from "@/components/RegistrationForm";
import { translations } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${translations.ar.form.title} | ${translations.ar.header.logo}`,
  description: translations.ar.form.subtitle,
};

export default function InscriptionPage() {
  return (
    <>
      <Header />
      <main>
        <RegistrationForm headingLevel="h1" />
      </main>
      <Footer />
    </>
  );
}
