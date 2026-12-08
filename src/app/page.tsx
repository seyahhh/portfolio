import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Beyond } from "@/components/sections/Beyond";
import { Credentials } from "@/components/sections/Credentials";
import { NotesTeaser } from "@/components/sections/NotesTeaser";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Credentials />
      <Beyond />
      <NotesTeaser />
      <Contact />
    </>
  );
}
