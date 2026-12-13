import DocumentMeta from "@/components/DocumentMeta";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Levels from "@/components/Levels";
import Subjects from "@/components/Subjects";
import HowItWorks from "@/components/HowItWorks";
import Instructor from "@/components/Instructor";
import Faq from "@/components/Faq";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <DocumentMeta />
      <Header />
      <main>
        <Hero />
        <Levels />
        <Subjects />
        <HowItWorks />
        <Instructor />
        <Faq />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
