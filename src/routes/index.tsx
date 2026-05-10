import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Thoughts } from "@/components/portfolio/Thoughts";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emmanuel Ogie Thompson — Backend & Systems Engineer" },
      { name: "description", content: "Founding engineer building scalable backend systems, AI platforms, and digital infrastructure for Africa and emerging markets." },
      { property: "og:title", content: "Emmanuel Ogie Thompson — Backend & Systems Engineer" },
      { property: "og:description", content: "Founding engineer building scalable backend systems, AI platforms, and digital infrastructure for Africa." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative bg-background text-foreground overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Thoughts />
        <Contact />
      </main>
    </div>
  );
}
