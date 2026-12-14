import type { Experience, Project, ResourceLink } from "../types";

// All site copy lives here. NOTE: several strings below are stale as of the last
// content update (April 2023) — graduation date, "Present" on the Purdue IT role,
// and the in-progress framing on both Kadence and Grade Calculator.

export const profile = {
  name: "Colston Streit",
  tagline: "Software Engineer",
  email: "colstonstreit@gmail.com",
  github: "https://github.com/colstonstreit",
  linkedIn: "https://www.linkedin.com/in/colston-streit/",
} as const;

export const aboutParagraphs: string[] = [
  "Hi! My name is Colston Streit, and I am a software engineer.",
  "I am currently a senior at Purdue University, where I am majoring in Computer Science and Mathematics, with concentrations in Software Engineering, Systems Software, Security, Algorithmic Foundations, and Computational Science and Engineering. I am also minoring in Statistics, Biological Sciences, and Psychology.",
  "I have specialized in backend work in both my work experiences and school projects, but I am actively working on improving my frontend skills. I am currently looking for a position for after I graduate in May 2023.",
];

export const aboutLinks: ResourceLink[] = [
  {
    text: "See My Resume",
    link: "https://drive.google.com/file/d/1L7RFFOuvD2Uw1KL0K6oA8j5kxQZol2tn/view?usp=share_link",
  },
  {
    text: "See My Transcript",
    link: "https://drive.google.com/file/d/1f7s7ZzVjoKKtCFHsQIxFUprbOt3pinDP/view?usp=share_link",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Engineering Intern",
    company: "iA",
    companyLink: "https://iarx.com/",
    time: "May - November 2022",
    bullets: [
      "Worked with another intern to create a simulator using C#/.NET and WinForms that interacted with a Microsoft SQL Server database to help QA more easily test one of iA’s new products",
      "Designed and implemented a GUI with C#/.NET and WPF for an existing console application",
      "Participated in daily Scrum/Agile practices with the rest of the team using Azure DevOps",
      "Developed and presented strategies to improve employee satisfaction to iA’s executive team",
    ],
  },
  {
    title: "Technology Supervisor / Analyst",
    company: "Purdue IT",
    companyLink: "https://www.itap.purdue.edu/about/index.html",
    time: "August 2021 - May 2022, January 2023 - Present",
    bullets: [
      "Collaborates with other technology analysts to develop tools used by the IT department",
      "Supervises student employees to ensure computer labs and technology are available across campus",
      "Assists students and customers by troubleshooting myriad technological issues",
    ],
  },
  {
    title: "Computer Architecture TA",
    company: "Purdue CS",
    companyLink: "https://www.cs.purdue.edu/index.html",
    time: "August - December 2021",
    bullets: [
      "Assisted students with circuit building and low-level C / ARM Assembly coding assignments",
      "Coordinated with the professor and other TAs to ensure a positive environment for student",
    ],
  },
];

export const featuredProjects: Project[] = [
  {
    title: "Kadence",
    tools: ["Next.js", "HTML/CSS", "MongoDB", "Spotify", "Apple Music", "Fitbit"],
    githubLink: "https://github.com/AverySchaefer/Kadence_New",
    description:
      "This is a group project for my Software Engineering Senior Project course, which I'm currently developing alongside four other students. This app aims to improve the sometimes mediocre playlist recommendations of Spotify and Apple Music. We offer four modes (mood mode, interval mode, fitness mode, and local artist mode) where songs are automatically generated for the user based on both their preferences and the mode they selected. For example, fitness mode will query your heart rate data from a Fitbit device and queue songs that match that tempo on your preferred music platform. This has been a lot of fun to develop so far with all of the technologies we've had to throw together to get it working. We also have an automatic CI/CD pipeline, which has made development much easier.",
  },
  {
    title: "Grade Calculator",
    tools: ["Javascript", "HTML/CSS", "MongoDB", "Node", "Express"],
    githubLink: "https://github.com/colstonstreit/GradeCalculator",
    liveLink: "https://colstonstreit.github.io/GradeCalculator/",
    description:
      "This is an active project that I've been wanting to develop for a long time. My motivation for it was that existing grade calculators often do not account for more complicated scoring like being able to drop the lowest homework or include extra credit without forcing the user to calculate these things themselves (which is not the point). This tool also allows users to visualize their final grade as a function of scores yet to be determined. Currently the backend is not hosted, but I've designed it so users can work offline as well. Please note additionally that this is very much a work in progress (i.e., the UI will be made better eventually).",
  },
  {
    title: "Scholasticate",
    tools: ["Javascript", "HTML/CSS", "SQLite", "Flask", "Mapbox API"],
    githubLink: "https://github.com/colstonstreit/CS-30700-Scholasticate",
    description:
      "This was a group project for my Intro to Software Engineering course. As part of a team of six students, we created a social media site where students can easily find people who are in the same classes. Users can message each other, form study groups, and even see real-time location info using the Mapbox API for friend and study group locations.",
  },
];
