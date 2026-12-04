import Nav from "@/components/Nav";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Projects from "@/sections/Projects";
import Electrical from "@/sections/Electrical";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";
import { profile } from "@/data/site";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Electrical />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 sm:flex-row sm:px-8">
          <p className="label">© 2026 {profile.name}</p>
          <p className="label flex gap-5">
            <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="hover:text-accent" href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>
      </footer>
    </>
  );
}
