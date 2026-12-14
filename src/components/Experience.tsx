import type { Experience as ExperienceData } from "../types";
import { experiences } from "../data/content";

function Experience({ title, company, companyLink, time, bullets }: ExperienceData) {
  return (
    <div className="experience">
      <h3>
        {title} -{" "}
        <a href={companyLink} target="_blank" rel="noopener noreferrer">
          {company}
        </a>
      </h3>
      <span className="experienceTime">{time}</span>
      <ul>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

export default function RelevantExperience() {
  return (
    <section className="relevantExperience">
      <h2>Relevant Work Experience</h2>
      {experiences.map((experience) => (
        <Experience key={`${experience.company}-${experience.title}`} {...experience} />
      ))}
    </section>
  );
}
