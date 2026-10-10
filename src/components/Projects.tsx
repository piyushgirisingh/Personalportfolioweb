import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data/projects";
import "./Projects.css";

export function Projects() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className="project-tile"
          data-reveal="up"
          data-reveal-delay={(index % 2) * 100}
          data-hover-card
          aria-labelledby={`${project.id}-title`}
        >
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <p className="project-contribution">{project.contribution}</p>
          <ul
            className="project-technologies"
            aria-label={`${project.title} technologies`}
          >
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <a
            className="project-link"
            href={project.link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.link.kind === "github" ? "View" : "Open"} ${project.title} ${project.link.kind === "github" ? "on GitHub" : "live app"} (opens in a new tab)`}
          >
            {project.link.kind === "github" ? (
              <Github size={18} aria-hidden="true" />
            ) : (
              <ExternalLink size={18} aria-hidden="true" />
            )}
            {project.link.kind === "github"
              ? "View on GitHub"
              : "Open live app"}
          </a>
        </article>
      ))}
    </div>
  );
}
