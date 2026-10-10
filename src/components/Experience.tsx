import { useState } from "react";
import { Camera, MapPin } from "lucide-react";
import { experiences, type ExperienceEntry } from "../data/experiences";
import "./Experience.css";

function ExperiencePhoto({ experience }: { experience: ExperienceEntry }) {
  const [failed, setFailed] = useState(false);
  const photo = experience.photo;

  return (
    <div
      className="experience-photo"
      data-reveal="photo"
      data-reveal-delay="120"
      style={
        photo && !failed
          ? { aspectRatio: `${photo.width} / ${photo.height}` }
          : undefined
      }
    >
      {photo && !failed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          width={photo.width}
          height={photo.height}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="experience-photo-placeholder">
          <Camera size={28} strokeWidth={1.25} aria-hidden="true" />
          <span className="experience-photo-organization">
            {experience.organization}
          </span>
          <span className="experience-photo-caption">Photo coming soon</span>
        </div>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="experience-heading-wrap" data-reveal="heading">
        <h2 id="experience-heading">EXPERIENCE</h2>
      </div>
      <p className="experience-intro" data-reveal="up" data-reveal-delay="80">
        My experience, from most recent to earliest.
      </p>
      <ol className="experience-list">
        {experiences.map((experience) => (
          <li key={experience.id}>
            <article
              className="experience-tile"
              data-reveal="up"
              data-hover-card
              aria-labelledby={`${experience.id}-title`}
            >
              <ExperiencePhoto
                key={experience.photo?.src ?? experience.id}
                experience={experience}
              />
              <div className="experience-content">
                <div className="experience-period-row">
                  <p className="experience-period">{experience.period}</p>
                  {experience.current && (
                    <span className="experience-current">Current</span>
                  )}
                </div>
                <h3 id={`${experience.id}-title`}>{experience.title}</h3>
                <p className="experience-company">
                  {experience.organization}
                  {experience.companyDetail && (
                    <span> · {experience.companyDetail}</span>
                  )}
                </p>
                <p className="experience-location">
                  <MapPin size={16} aria-hidden="true" />
                  {experience.location}
                </p>
                {experience.note && (
                  <p className="experience-note">{experience.note}</p>
                )}
                <ul className="experience-highlights">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <ul className="experience-skills" aria-label="Skills and tools">
                  {experience.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
