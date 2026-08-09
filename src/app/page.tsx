import DocumentMeta from "@/components/DocumentMeta";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Levels from "@/components/Levels";
import Instructor from "@/components/Instructor";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <DocumentMeta />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Levels />
        <Instructor />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
