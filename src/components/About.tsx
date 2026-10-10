import { Code2, ShieldCheck, Workflow } from "lucide-react";
import { Divider } from "./Divider";
import { scrollToSection } from "../lib/navigation";
export function About() {
  return (
    <section id="about" className="bg-gray-200 text-black py-20 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        {/* About Me Title */}
        <div className="flex justify-center mb-12" data-reveal="heading">
          <div className="border-4 border-black px-12 py-4">
            <h2 className="text-2xl md:text-3xl tracking-widest">ABOUT ME</h2>
          </div>
        </div>

        {/* About Description */}
        <p
          className="text-center text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed"
          data-reveal="up"
          data-reveal-delay="80"
        >
          I'm a Computer Science student at the University of Texas at Arlington
          with a passion for creating products that solve real-world problems.
          At Xome, part of Rocket Companies, I focus on QA engineering and test
          automation. My work spans automated browser tests, API testing, and
          integration checks in CI/CD pipelines.
        </p>

        {/* Explore Button */}
        <div
          className="flex justify-center mb-16"
          data-reveal="up"
          data-reveal-delay="140"
        >
          <button
            onClick={() => scrollToSection("portfolio")}
            className="px-8 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
          >
            EXPLORE
          </button>
        </div>

        {/* Decorative Divider */}
        <Divider />

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Software Development */}
          <div
            className="capability text-center"
            data-reveal="up"
            data-reveal-delay="0"
          >
            <div className="flex justify-center mb-4">
              <div className="capability-icon w-16 h-16 rounded-full bg-white flex items-center justify-center">
                <Code2 className="w-8 h-8" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl mb-3 tracking-wide">SOFTWARE DEVELOPMENT</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              I build web applications that solve everyday problems, from
              helping students find parking to turning a syllabus into a usable
              calendar. I enjoy connecting what users see with the systems
              behind it.
            </p>
          </div>

          {/* Quality & Testing */}
          <div
            className="capability text-center"
            data-reveal="up"
            data-reveal-delay="100"
          >
            <div className="flex justify-center mb-4">
              <div className="capability-icon w-16 h-16 rounded-full bg-white flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl mb-3 tracking-wide">
              QUALITY &amp; TESTING
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              At Xome, I create automated checks to make sure software works as
              expected. I test user tasks and how applications share
              information, helping the team identify problems before releasing
              changes.
            </p>
          </div>

          {/* AI & Automation */}
          <div
            className="capability text-center"
            data-reveal="up"
            data-reveal-delay="200"
          >
            <div className="flex justify-center mb-4">
              <div className="capability-icon w-16 h-16 rounded-full bg-white flex items-center justify-center">
                <Workflow className="w-8 h-8" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-xl mb-3 tracking-wide">AI &amp; AUTOMATION</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              I use AI to explore code, support development, and automate
              repetitive work. My projects and internship have taught me to
              review its suggestions carefully and understand the decisions I
              make.
            </p>
          </div>
        </div>

        {/* Decorative Divider */}
        <Divider />

        {/* Skills Title */}
        <div className="flex justify-center" data-reveal="heading">
          <div className="border-4 border-black px-12 py-4">
            <h2 className="text-2xl md:text-3xl tracking-widest">SKILLS</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
