import type { Experience, Project, ResourceLink } from "../types";

export const profile = {
  name: "Colston Streit",
  tagline: "Software Engineer · C#/.NET, C++, Python, SQL Server",
  email: "colstonstreit@gmail.com",
  github: "https://github.com/colstonstreit",
  linkedIn: "https://www.linkedin.com/in/colston-streit/",
} as const;

export const aboutParagraphs: string[] = [
  "Hi! My name is Colston Streit, and I am a software engineer who loves figuring out why a system behaves the way it does, then making it faster, sturdier, or simpler for the people who depend on it. I am happiest working on lower-level systems or troubleshooting rare, unanticipated issues, but really anything can pique my interest as long as I am solving a problem for someone.",
  "I spent nearly four years at Memnon building and supporting software for large-scale media digitization, finishing as a technical lead who mentored teammates and served as the go-to person for many of our systems, until the company closed abruptly in December 2026. A few favorites from my time there: tracking down the fragmented QuickTime audio chunk table that made some MOV files take forever to load, building a C++ ASIO multichannel audio capture app that finally gave operators reliable real-time audio ingest, and doubling our parallel real-time HD ingests by replacing TCP streams with named pipes.",
  "Before that, I graduated from Purdue University in 2023, where I majored in Computer Science and Mathematics, with concentrations in Software Engineering, Systems Software, Security, Algorithmic Foundations, and Computational Science and Engineering. I also minored in Statistics, Biological Sciences, and Psychology.",
  "Professionally I have worked mainly with C#/.NET, C++, Python, and SQL Server, but I am always eager to learn something new, and I am currently building personal projects in Rust and TypeScript to broaden my horizons. I am based in Franklin, Indiana, and I am looking for a mid- to senior-level software engineering role, ideally remote or hybrid. If you would like to chat or discuss an opportunity, please reach out!",
];

export const aboutLinks: ResourceLink[] = [
  {
    text: "See My Resume",
    link: "https://drive.google.com/file/d/1tsjg7WHdJnDsvEdJYDme4lXjqfZE3QfN/view?usp=sharing",
  },
  {
    text: "See My Purdue Transcript",
    link: "https://drive.google.com/file/d/1f7s7ZzVjoKKtCFHsQIxFUprbOt3pinDP/view?usp=sharing",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Developer → Technical Lead",
    company: "Memnon",
    companyLink: "https://www.linkedin.com/company/memnon/",
    time: "May 2023 - December 2026",
    context:
      "Memnon digitized audio, video, and film archives for clients worldwide, including major news and sports broadcasters, government agencies, and university libraries. I built and supported the software behind ingest, post-production, and client delivery alongside an international team of developers, and was promoted to technical lead in September 2025. The company closed abruptly in December 2026.",
    bullets: [
      "Developed real-time C++ and C#/.NET (WPF) ingest software, including an ASIO multichannel audio capture app validated at 192 kHz/24-bit across 16 channels, CD/DVD capture modules, and a video ingest service",
      "Re-architected that ingest service to use named pipes instead of TCP streams, doubling the parallel real-time HD ingests each server could run from two to four",
      "Designed and shipped a re-architected C#/.NET post-production job system, leading its production cutover with zero incidents, which gave production staff direct control of job priority and kept worker machines busy whenever work was available",
      "Resolved 500+ production support tickets across five international sites by tracing failures through SQL Server, C#/.NET services, Kafka, FFmpeg, Telestream Vantage, and production logs",
      "Built client delivery pipelines in C#/.NET and Python targeting AWS S3, Sony Ci, LTO tape, SFTP, and hard drives",
      "Migrated 20+ projects from monorepos into standalone repositories with Bitbucket CI pipelines, GitVersion, and Nexus/NuGet packaging, enabling automatic, independent versioning and releases",
      "Created workflows for 50+ digitization projects and 40+ self-service SQL tools that let production staff resolve issues and pull data without developer assistance",
      "Mentored new hires and wrote much of the team's onboarding and training documentation along with many application user guides",
    ],
  },
  {
    title: "Technology Coordinator → Supervisor / Analyst",
    company: "Purdue IT",
    companyLink: "https://it.purdue.edu/about/index.php",
    time: "August 2021 - May 2023",
    context:
      "Purdue IT provides technology services and support to Purdue's students, faculty, and staff, including the computer labs across campus. As a student employee, I supervised lab staff, supported users, and worked with other analysts on internal tools for the department. I was promoted to technology supervisor in March 2022 and took on additional technology analyst responsibilities in January 2023.",
    bullets: [
      "Built two web tools in HTML/CSS/JavaScript with other technology analysts: one for student staff to track their computer lab and support responsibilities, and one that showed users which lab workstations were available",
      "Supervised student employees, coordinating coverage so that computer labs and classroom technology stayed available and functional across campus",
      "Troubleshot hardware, software, and network issues for students, faculty, and staff",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company: "iA",
    companyLink: "https://iarx.com/",
    time: "May - November 2022",
    context:
      "iA builds automated pharmacy fulfillment solutions. As an intern, I built internal tools in C#/.NET while working on an agile team using Scrum and Azure DevOps.",
    bullets: [
      "Developed a C#/.NET (WinForms) simulator with another intern that interacted with a Microsoft SQL Server database, allowing QA to test one of iA's new products more easily",
      "Designed and built a WPF GUI for an existing console application",
      "Researched and proposed strategies to improve employee satisfaction and presented them to iA's executive team",
    ],
  },
  {
    title: "Computer Architecture Teaching Assistant",
    company: "Purdue University",
    companyLink: "https://www.cs.purdue.edu/index.html",
    time: "August - December 2021",
    context:
      "Teaching assistant for CS 25000: Computer Architecture, a course covering digital logic and circuits, instruction sets and pipelining, memory hierarchy and virtual memory, and assembly language programming.",
    bullets: [
      "Helped students debug circuit-building labs and low-level C and ARM assembly assignments",
      "Presented course material and lab instructions to students during several lab sessions",
      "Worked with the professor and other TAs to keep the course running smoothly for students",
    ],
  },
];

export const featuredProjects: Project[] = [
  {
    title: "Kadence",
    tools: ["Next.js", "HTML/CSS", "MongoDB", "Spotify", "Apple Music", "Fitbit"],
    githubLink: "https://github.com/AverySchaefer/Kadence_New",
    description:
      "This was a group project for my Software Engineering Senior Project course, which I built in 2023 alongside four other students. The app aimed to improve the sometimes mediocre playlist recommendations of Spotify and Apple Music. We offered four modes (mood mode, interval mode, fitness mode, and local artist mode) where songs were automatically generated for the user based on both their preferences and the mode they selected. For example, fitness mode queried heart rate data from a Fitbit device and queued songs that matched that tempo on the user's preferred music platform. It was a lot of fun to build with all of the technologies we had to throw together to get it working, and the automatic CI/CD pipeline we set up made development much easier.",
  },
  {
    title: "Grade Calculator",
    tools: ["Javascript", "HTML/CSS", "MongoDB", "Node", "Express"],
    githubLink: "https://github.com/colstonstreit/GradeCalculator",
    liveLink: "https://colstonstreit.github.io/GradeCalculator/",
    description:
      "A project I had wanted to build for a long time. My motivation was that existing grade calculators often do not account for more complicated scoring, like being able to drop the lowest homework or include extra credit, without forcing the user to calculate these things themselves (which is rather the point). This tool also lets users visualize their final grade as a function of scores yet to be determined. The backend is not hosted, so I designed it to work offline as well.",
  },
  {
    title: "Scholasticate",
    tools: ["Javascript", "HTML/CSS", "SQLite", "Flask", "Mapbox API"],
    githubLink: "https://github.com/colstonstreit/CS-30700-Scholasticate",
    description:
      "This was a group project for my Intro to Software Engineering course. As part of a team of six students, we created a social media site where students could easily find people who were in the same classes. Users could message each other, form study groups, and even see real-time location info for friends and study groups using the Mapbox API.",
  },
];
