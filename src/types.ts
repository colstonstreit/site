export interface Experience {
  title: string;
  company: string;
  companyLink: string;
  time: string;
  context?: string;
  bullets: string[];
}

export interface Project {
  title: string;
  tools: string[];
  githubLink: string;
  /** Omitted when the project has no public deployment. */
  liveLink?: string;
  description: string;
}

export interface ResourceLink {
  text: string;
  link: string;
}
