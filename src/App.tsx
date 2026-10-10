import { useEffect, useRef } from "react";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Resume } from "./components/Resume";
import { Divider } from "./components/Divider";
import { setupPortfolioMotion } from "./lib/motion";
import "./motion.css";

export default function App() {
  const page = useRef<HTMLElement>(null);
  useEffect(() => {
    if (page.current) return setupPortfolioMotion(page.current);
  }, []);
  return (
    <main ref={page} className="min-h-screen bg-white">
      <Hero />
      <About />
      <Skills />
      <div className="bg-gray-50 py-20 px-8 md:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <Experience />
          </div>
          <Divider />

          <section id="portfolio" aria-labelledby="projects-heading">
            <div className="flex justify-center mb-12" data-reveal="heading">
              <div className="border-4 border-black px-12 py-4">
                <h2
                  id="projects-heading"
                  className="text-2xl md:text-3xl tracking-widest"
                >
                  PROJECTS
                </h2>
              </div>
            </div>
            <Projects />
          </section>
        </div>
      </div>
      <Resume />
      <Contact />
    </main>
  );
}
