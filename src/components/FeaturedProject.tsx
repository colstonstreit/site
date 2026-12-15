import SectionHeading from "./SectionHeading";
import type { Project } from "../types";
import { featuredProjects } from "../data/content";

function FeaturedProject({ title, summary, tools, githubLink, liveLink, image }: Project) {
  return (
    <article className="card projectCard">
      {image ? (
        <img className="projectImage" src={image.src} alt={image.alt} loading="lazy" />
      ) : (
        <div className="projectImage projectImageFallback" aria-hidden="true">
          {title}
        </div>
      )}
      <div className="projectBody">
        <h3>{title}</h3>
        <p className="muted">{summary}</p>
        <p className="mono">{tools.join(" · ")}</p>
        <div className="projectLinks">
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer">
              Live ↗
            </a>
          )}
          <a href={githubLink} target="_blank" rel="noopener noreferrer">
            Source ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading label="SIDE QUESTS" title="Projects" />
      <div className="cardGrid">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
