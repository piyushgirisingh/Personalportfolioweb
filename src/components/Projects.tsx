import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Mood2Food",
      tags: ["Python", "Spring Boot", "React", "Flask", "OpenAI API", "AWS RDS"],
      description: "AI-powered emotional eating detection and support platform",
      highlights: [
        "Built an AI-powered full stack web app for the Gemini AI model evaluation to detect emotional eating patterns (tested on 150+ user logs with 95% classification accuracy) and integrated NLP emotion detection with GPT-4 chatbot responses, achieving 2s average API response time.",
        "Developed 8+ secure REST endpoints with JWT authentication and rate limiting, reducing invalid requests by 30%.",
        "Implemented reinforcement learning from user feedback, achieving 85% success rate (ratings ≥4/5) and 15-25% improvement in user satisfaction scores over time."
      ],
      link: null
    },
    {
      title: "Gemini Alert",
      tags: ["Python", "Flask", "Firebase", "Gemini API"],
      description: "Emergency alert system with AI-generated safety guidance",
      highlights: [
        "Built a prototype emergency alert web app using the Gemini API to deliver AI-generated safety guidance during natural disasters and crises, using geolocation and text routing for responders and civilians.",
        "Simulated 10 emergency scenarios; average response time measured at 1.2 seconds via the Flask backend.",
        "Integrated Firebase for user authentication and precise real-time location tracking during live alert testing."
      ],
      link: null
    },
    {
      title: "WhiteCoatAI",
      tags: ["Python", "Streamlit", "MongoDB", "Gemini API"],
      description: "Medical document summarization tool",
      highlights: [
        "Collaborated with 3 teammates on a tool to simplify and summarize medical documents (PDF/TXT) using Gemini; tested with 50+ documents and compared summaries against 5 expert-written samples for readability, medical accuracy, and key term preservation.",
        "Achieved estimated L score of 0.72 on an internal test set after fine-tuning and optimizing summarization parameters.",
        "Integrated MongoDB for searchable history and Q&A session logging with efficient indexing for faster retrieval."
      ],
      link: null
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-center">Projects</h2>
        
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {project.title}
                      {project.link && (
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80"
                        >
                          <ExternalLink className="size-5" />
                        </a>
                      )}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {project.description}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <Badge key={i} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
