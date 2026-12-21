import { Contact } from "@ppaop/features/Contact";
import { Experience } from "@ppaop/features/Experience";
import { Header } from "@ppaop/features/Header";
import { Hero } from "@ppaop/features/Hero";
import { TechStack } from "@ppaop/features/TechStack";
import { Values } from "@ppaop/features/Values";

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TechStack />
        <Experience />
        <Values />
        <Contact />
      </main>
    </div>
  );
}
