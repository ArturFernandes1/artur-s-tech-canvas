import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { TechSection } from "@/components/TechSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Artur Dantas | Desenvolvedor Frontend" },
      {
        name: "description",
        content:
          "Portfólio de Artur Dantas Fernandes — Desenvolvedor Frontend especializado em Angular, React, TypeScript e interfaces modernas.",
      },
      { property: "og:title", content: "Artur Dantas | Desenvolvedor Frontend" },
      {
        property: "og:description",
        content:
          "Portfólio profissional de Artur Dantas — criando experiências digitais com foco em performance e design.",
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TechSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
