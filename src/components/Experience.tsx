import SectionHeading from "./SectionHeading";
import type { Experience as ExperienceData } from "../types";
import { experiences } from "../data/content";

function Experience({ title, company, companyLink, start, end, context, bullets, tags }: ExperienceData) {
  return (
    <article className="timelineItem">
      <span className="timelineMarker" aria-hidden="true" />
      <span className="mono">
        <time dateTime={start}>{start}</time> → <time dateTime={end}>{end}</time>
      </span>
      <h3>
        {title} ·{" "}
        <a href={companyLink} target="_blank" rel="noopener noreferrer">
          {company}
        </a>
      </h3>
      {context && <p className="muted">{context}</p>}
      <ul className="bullets">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {tags && (
        <ul className="tags" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function WorkExperience() {
  return (
    <section id="work" className="section">
      <SectionHeading label="MAIN QUEST" title="Work" />
      <div className="timeline">
        {experiences.map((experience) => (
          <Experience key={`${experience.company}-${experience.title}`} {...experience} />
        ))}
      </div>
    </section>
  );
}
