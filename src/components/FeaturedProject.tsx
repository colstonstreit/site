import type { Project } from "../types";
import { GitHubIcon, SeeLiveIcon } from "./Icons";
import { featuredProjects } from "../data/content";

function FeaturedProject({ title, tools, githubLink, liveLink, description }: Project) {
  return (
    <div className="featuredProject">
      <div className="projectTitleAndLinks">
        <h3 className="projectTitle">{title}</h3>
        <div className="projectLinks">
          <GitHubIcon dest={githubLink} />
          {liveLink && <SeeLiveIcon dest={liveLink} />}
        </div>
      </div>
      <p className="projectDescription">{description}</p>
      <ul className="projectTools">
        {tools.map((tool) => (
          <li className="projectTool" key={tool}>
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="projects">
      <h2>Featured Projects</h2>
      <div className="featuredProjects">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
