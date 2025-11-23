import { useState } from "react";
import { Button } from "./components/ui/button";
import { Mail, Github, Linkedin, Menu, X } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import profileImage from "./assets/piyush.png";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Diagonal Split */}
      <section className="relative h-screen overflow-hidden">
        {/* Left Side - Light Gray */}
        <div className="absolute inset-0 bg-gray-200" />
        
        {/* Right Side - Black with Diagonal Cut */}
        <div 
          className="absolute inset-0 bg-black origin-top-right"
          style={{
            clipPath: "polygon(60% 0, 100% 0, 100% 100%, 45% 100%)"
          }}
        />

        {/* Logo */}
        <div className="absolute top-8 left-8 z-20">
          <div className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center">
            <span className="text-xl">PS</span>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex absolute top-8 right-8 z-20 items-center gap-8">
          <button 
            onClick={() => scrollToSection("about")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            About me
          </button>
          <button 
            onClick={() => scrollToSection("skills")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            Skills
          </button>
          <button 
            onClick={() => scrollToSection("portfolio")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            Portfolio
          </button>
          <Button 
            onClick={() => scrollToSection("contact")}
            className="bg-white text-black hover:bg-gray-200 rounded-full px-6"
          >
            CONTACT ME
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden absolute top-8 right-8 z-30 text-white"
        >
          {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 right-8 z-20 bg-black p-6 rounded-lg">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                About me
              </button>
              <button 
                onClick={() => scrollToSection("skills")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className="text-white hover:text-gray-300 transition-colors text-left"
              >
                Portfolio
              </button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="bg-white text-black hover:bg-gray-200 rounded-full"
              >
                CONTACT ME
              </Button>
            </div>
          </div>
        )}

        {/* Left Content */}
        <div className="absolute left-8 md:left-24 z-10 max-w-lg" style={{ top: '43%' }}>
          <p className="text-lg md:text-xl text-gray-600 mb-2">Hi, I am</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-4">
            Piyush Singh
          </h1>
          <p className="text-lg md:text-xl text-gray-500">
            Aspiring Product Manager / CS Student
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-12">
            <a 
              href="mailto:piyushgirisingh@gmail.com"
              className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
            >
              <Mail className="size-5" />
            </a>
            <a 
              href="https://github.com/piyushgirisingh"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
            >
              <Github className="size-5" />
            </a>
            <a 
              href="https://linkedin.com/in/piyushsingh469"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-gray-300 hover:bg-gray-400 transition-colors rounded-full flex items-center justify-center"
            >
              <Linkedin className="size-5" />
            </a>
          </div>
        </div>

        {/* Right Content - Photo */}
        <div className="absolute right-0 bottom-0 z-10 w-1/2 h-4/5 hidden md:block overflow-hidden">
          <ImageWithFallback
            src={profileImage}
            alt="Piyush Singh - Professional portrait"
            className="w-full h-full object-cover"
            style={{ transform: 'scale(1.545) translateY(20%)', transformOrigin: 'center bottom' }}
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-200 text-black py-20 px-8 md:px-24">
        <div className="max-w-4xl mx-auto">
          {/* About Me Title */}
          <div className="flex justify-center mb-12">
            <div className="border-4 border-black px-12 py-4">
              <h2 className="text-2xl md:text-3xl tracking-widest">ABOUT ME</h2>
            </div>
          </div>

          {/* About Description */}
          <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed">
            I'm a Computer Science student at the University of Texas at Arlington with a passion for creating products 
            that solve real-world problems. My journey combines technical expertise with a deep interest in user-centered 
            design and product strategy.
          </p>

          {/* Explore Button */}
          <div className="flex justify-center mb-16">
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="px-8 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
            >
              EXPLORE
            </button>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="w-16 h-0.5 bg-black"></div>
            <div className="flex gap-1">
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
            </div>
            <div className="w-16 h-0.5 bg-black"></div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Design */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl mb-3 tracking-wide">DESIGN</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                I can design the site based on your needs and suggestions. I can also design the site from scratch 
                and consult you during the job.
              </p>
            </div>

            {/* Development */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6"/>
                    <polyline points="8 6 2 12 8 18"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl mb-3 tracking-wide">DEVELOPMENT</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                I can design the site based on your needs and suggestions. I can also design the site from scratch 
                and consult you during the job.
              </p>
            </div>

            {/* Maintenance */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl mb-3 tracking-wide">MAINTENANCE</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                I can design the site based on your needs and suggestions. I can also design the site from scratch 
                and consult you during the job.
              </p>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="w-16 h-0.5 bg-black"></div>
            <div className="flex gap-1">
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
            </div>
            <div className="w-16 h-0.5 bg-black"></div>
          </div>

          {/* Skills Title */}
          <div className="flex justify-center">
            <div className="border-4 border-black px-12 py-4">
              <h2 className="text-2xl md:text-3xl tracking-widest">SKILLS</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-white py-20 px-8 md:px-24">
        <div className="max-w-5xl mx-auto">
          {/* Using Now Section */}
          <div className="mb-16">
            <h3 className="text-2xl mb-8 tracking-wide">USING NOW:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {/* Python */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">PYTHON</span>
              </div>

              {/* JavaScript */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">JAVASCRIPT</span>
              </div>

              {/* Java */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">JAVA</span>
              </div>

              {/* C/C++ */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">C/C++</span>
              </div>

              {/* React */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">REACT</span>
              </div>

              {/* Git */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">GIT</span>
              </div>

              {/* Docker */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">DOCKER</span>
              </div>

              {/* Flask */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" alt="Flask" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">FLASK</span>
              </div>
            </div>
          </div>

          {/* Learning Section */}
          <div className="mb-16">
            <h3 className="text-2xl mb-8 tracking-wide">LEARNING:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {/* Node.js */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">NODE.JS</span>
              </div>

              {/* MongoDB */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">MONGODB</span>
              </div>

              {/* TensorFlow */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" alt="TensorFlow" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">TENSORFLOW</span>
              </div>

              {/* AWS */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" alt="AWS" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">AWS</span>
              </div>
            </div>
          </div>

          {/* Other Skills Section */}
          <div>
            <h3 className="text-2xl mb-8 tracking-wide">OTHER SKILLS:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {/* MySQL */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">MySQL</span>
              </div>

              {/* Firebase */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">FIREBASE</span>
              </div>

              {/* PostgreSQL */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">POSTGRESQL</span>
              </div>

              {/* Figma */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-4 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="w-full h-full" />
                </div>
                <span className="text-sm text-gray-600 tracking-wide">FIGMA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-gray-50 py-20 px-8 md:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Projects Title */}
          <div className="flex justify-center mb-12">
            <div className="border-4 border-black px-12 py-4">
              <h2 className="text-2xl md:text-3xl tracking-widest">PROJECTS</h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {/* Project 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl mb-3">Mood2Food</h3>
              <p className="text-gray-600 mb-4">
                AI-powered emotional eating detection platform with 95% accuracy. Full-stack web app using React, 
                Spring Boot, and OpenAI API.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">AI/ML</span>
                <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">Full Stack</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl mb-3">Gemini Alert</h3>
              <p className="text-gray-600 mb-4">
                Emergency alert system delivering AI-generated safety guidance during crises. 1.2s average response time.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded">Emergency</span>
                <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded">AI</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl mb-3">WhiteCoatAI</h3>
              <p className="text-gray-600 mb-4">
                Medical document summarization tool using Gemini API. Tested with 50+ documents, achieved 0.72 L score.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-teal-100 text-teal-800 rounded">Healthcare</span>
                <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded">NLP</span>
              </div>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="w-16 h-0.5 bg-black"></div>
            <div className="flex gap-1">
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
              <div className="w-2 h-2 border border-black rotate-45"></div>
            </div>
            <div className="w-16 h-0.5 bg-black"></div>
          </div>

          {/* Experience Title */}
          <div className="flex justify-center mb-12">
            <div className="border-4 border-black px-12 py-4">
              <h2 className="text-2xl md:text-3xl tracking-widest">EXPERIENCE</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Experience 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl mb-2">Undergraduate Researcher</h3>
              <p className="text-gray-500 mb-3">OURC8@DFW | Feb 2025 - Mar 2025</p>
              <p className="text-gray-600 mb-4">
                Researched AI model robustness with adversarial attacks. Analyzed text summarization models 
                using ROUGE scores and Hugging Face. Recommended improvements after observing 10-15% drop in ROUGE recall.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-800 rounded">Research</span>
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">AI/ML</span>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl mb-2">Data Analytics Intern</h3>
              <p className="text-gray-500 mb-3">City of Irving | Sep 2023 - Dec 2023</p>
              <p className="text-gray-600 mb-4">
                Proposed IoT solutions for smart city initiatives including smart parking sensors and interactive kiosks.
                Reduced restroom downtime by 15-20% using occupancy sensors and Power BI analytics.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-orange-100 text-orange-800 rounded">Data Analytics</span>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-800 rounded">IoT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-900 text-white py-20 px-8 md:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12 tracking-wider">GET IN TOUCH</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl mb-4 text-gray-300">Contact Information</h3>
              <div className="space-y-3 text-gray-400">
                <p>Email: piyushgirisingh@gmail.com</p>
                <p>Phone: 214-470-6528</p>
                <p>Location: Arlington, TX</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl mb-4 text-gray-300">Social Links</h3>
              <div className="space-y-3">
                <a 
                  href="https://linkedin.com/in/piyushsingh469"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  LinkedIn →
                </a>
                <a 
                  href="https://github.com/piyushgirisingh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  GitHub →
                </a>
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-center">
            © {new Date().getFullYear()} Piyush Singh. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}