import { Button } from "./ui/button";
import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl mb-8">Let's Connect</h2>
        
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always interested in discussing product management opportunities, 
          collaboration on projects, or just connecting with fellow product enthusiasts.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <a 
            href="mailto:piyushgirisingh@gmail.com"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Mail className="size-5 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">Email</div>
              <div>piyushgirisingh@gmail.com</div>
            </div>
          </a>

          <a 
            href="tel:214-470-6528"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Phone className="size-5 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">Phone</div>
              <div>214-470-6528</div>
            </div>
          </a>

          <a 
            href="https://linkedin.com/in/piyushsingh469"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Linkedin className="size-5 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">LinkedIn</div>
              <div>linkedin.com/in/piyushsingh469</div>
            </div>
          </a>

          <a 
            href="https://github.com/piyushgirisingh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Github className="size-5 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">GitHub</div>
              <div>github.com/piyushgirisingh</div>
            </div>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <MapPin className="size-4" />
          <span>Arlington, TX</span>
        </div>
      </div>

      <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
        <p>© {new Date().getFullYear()} Piyush Singh. All rights reserved.</p>
      </footer>
    </section>
  );
}
