import { useState } from "react";
import { Mail, Github, Linkedin, Menu, X } from "lucide-react";
import profileImage from "../assets/piyush.png";
import { scrollToSection } from "../lib/navigation";

const navigation = [
  { id: "about", label: "About me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
];
export function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = (id: string) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };
  return (
    <section className="portfolio-hero relative h-screen overflow-hidden">
      {/* Left Side - Light Gray */}
      <div className="absolute inset-0 bg-gray-200" />

      {/* Right Side - Black with Diagonal Cut */}
      <div
        className="absolute inset-0 bg-black origin-top-right"
        style={{
          clipPath: "polygon(60% 0, 100% 0, 100% 100%, 45% 100%)",
        }}
      />

      {/* Logo */}
      <div className="absolute top-8 left-8 z-20">
        <div className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center">
          <span className="text-xl">PS</span>
        </div>
      </div>

      {/* Navigation - Desktop */}
      <nav
        aria-label="Main navigation"
        className="hero-navigation hidden md:flex absolute top-8 right-8 z-20 items-center gap-8"
      >
        {navigation.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(id)}
            className="text-white hover:text-gray-300 transition-colors"
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => navigate("contact")}
          className="contact-button bg-white text-black hover:bg-gray-200 rounded-full px-6"
        >
          CONTACT ME
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen((open) => !open)}
        aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation"
        className="md:hidden absolute top-8 right-8 z-30 text-white"
      >
        {mobileMenuOpen ? (
          <X className="size-6" />
        ) : (
          <Menu className="size-6" />
        )}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden absolute top-20 right-8 z-20 bg-black p-6 rounded-lg"
        >
          <div className="flex flex-col gap-4">
            {navigation.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate("contact")}
              className="contact-button bg-white text-black hover:bg-gray-200 rounded-full"
            >
              CONTACT ME
            </button>
          </div>
        </nav>
      )}

      {/* Left Content */}
      <div
        className="hero-intro absolute left-8 md:left-24 z-10 max-w-lg"
        style={{ top: "43%" }}
      >
        <p className="text-lg md:text-xl text-gray-600 mb-2" data-reveal="up">
          Hi, I am
        </p>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl mb-4"
          data-reveal="up"
          data-reveal-delay="80"
        >
          Piyush Singh
        </h1>
        <p
          className="text-lg md:text-xl text-gray-500"
          data-reveal="up"
          data-reveal-delay="140"
        >
          Software Engineer / CS Student
        </p>
        <p
          className="text-lg md:text-xl text-gray-600 mt-4"
          data-reveal="up"
          data-reveal-delay="190"
        >
          QA Engineering at Xome
        </p>

        {/* Social Icons */}
        <div
          className="social-links flex gap-4 mt-12"
          data-reveal="up"
          data-reveal-delay="240"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=piyushgirisingh%40gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email Piyush Singh in Gmail (opens in a new tab)"
            className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
          >
            <Mail className="size-5" />
          </a>
          <a
            href="https://github.com/piyushgirisingh"
            aria-label="Piyush Singh on GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
          >
            <Github className="size-5" />
          </a>
          <a
            href="https://linkedin.com/in/piyushsingh469"
            aria-label="Piyush Singh on LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
          >
            <Linkedin className="size-5" />
          </a>
        </div>

        <div
          className="college-logos"
          data-reveal="up"
          data-reveal-delay="280"
          role="group"
          aria-label="Colleges attended and employer"
        >
          <div className="college-logo">
            <img
              src="/logos/dallas-college.svg"
              alt="Dallas College"
              width={222}
              height={58}
            />
          </div>
          <div className="college-logo">
            <img
              src="/logos/uta.jpg"
              alt="The University of Texas at Arlington (UTA)"
              width={1999}
              height={787}
            />
          </div>
          <div className="college-logo">
            <img src="/logos/xome.svg" alt="Xome" width={83} height={39} />
          </div>
        </div>
      </div>

      {/* Right Content - Photo */}
      <div
        className="absolute right-0 bottom-0 z-10 w-1/2 h-4/5 hidden md:block overflow-hidden"
        data-reveal="photo"
        data-reveal-delay="140"
      >
        <img
          src={profileImage}
          width={1800}
          height={1183}
          alt="Piyush Singh - Professional portrait"
          className="w-full h-full object-cover"
          style={{
            transform: "scale(1.545) translateY(20%)",
            transformOrigin: "center bottom",
          }}
        />
      </div>
    </section>
  );
}
