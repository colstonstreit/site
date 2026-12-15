export interface Experience {
  title: string;
  company: string;
  companyLink: string;
  /* "YYYY-MM" */
  start: string;
  /** "YYYY-MM" */
  end: string;
  context?: string;
  bullets: string[];
  tags?: string[];
}

export interface Project {
  title: string;
  summary: string;
  tools: string[];
  githubLink: string;
  /** Omitted when the project has no public deployment. */
  liveLink?: string;
  /** Omitted until a screenshot exists; the card shows a fallback tile instead. */
  image?: {
    src: string;
    alt: string;
  };
}

export interface DebugEntry {
  id: string;
  category: string;
  title: string;
  cause: string;
  fix: string;
}

export interface ResourceLink {
  text: string;
  link: string;
}
