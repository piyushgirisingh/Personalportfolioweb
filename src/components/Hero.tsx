import { Button } from "./ui/button";
import { ArrowDown, Linkedin, Github, Mail } from "lucide-react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10" />
      
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl tracking-tight">
            Piyush Singh
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Aspiring Product Manager | Computer Science Student
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bridging technology and user needs to build impactful products
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button asChild>
            <a href="https://linkedin.com/in/piyushsingh469" target="_blank" rel="noopener noreferrer">
              <Linkedin className="size-4 mr-2" />
              LinkedIn
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://github.com/piyushgirisingh" target="_blank" rel="noopener noreferrer">
              <Github className="size-4 mr-2" />
              GitHub
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="mailto:piyushgirisingh@gmail.com">
              <Mail className="size-4 mr-2" />
              Email
            </a>
          </Button>
        </div>

        <div className="pt-8">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => scrollToSection("about")}
            className="animate-bounce"
          >
            <ArrowDown className="size-6" />
          </Button>
        </div>
      </div>
    </section>
  );
}
