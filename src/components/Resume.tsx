import { Download, ExternalLink } from "lucide-react";

const resumeUrl = "/resume/Piyush_Singh.pdf";

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="resume-section"
    >
      <div className="resume-content" data-reveal="up">
        <div className="resume-heading-wrap">
          <h2 id="resume-heading">RESUME</h2>
        </div>
        <p>Explore my experience, education, projects, and technical skills.</p>
        <div className="resume-actions">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-action"
            aria-label="View resume (PDF, opens in a new tab)"
          >
            View Resume <ExternalLink size={18} aria-hidden="true" />
          </a>
          <a
            href={resumeUrl}
            download="Piyush_Singh_Resume.pdf"
            className="resume-action resume-download"
          >
            Download PDF <Download size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
