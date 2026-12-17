import type { DebugEntry, Experience, InventoryItem, Project } from "../types";

const resumeLink = "https://drive.google.com/file/d/1tsjg7WHdJnDsvEdJYDme4lXjqfZE3QfN/view?usp=sharing";

export const profile = {
  name: "Colston Streit",
  headline: "Software Engineer",
  education: "Purdue CS + Math",
  pitch: "Real-time capture, media pipelines, and production support in C#/.NET, C++, Python, and SQL Server.",
  status: "online · open to mid/senior roles · remote or hybrid",
  resume: resumeLink,
  email: "colstonstreit@gmail.com",
  github: "https://github.com/colstonstreit",
  linkedIn: "https://www.linkedin.com/in/colston-streit/",
  // Bump whenever you review or update the page content (shown in the footer).
  lastUpdated: "2026-12",
} as const;

export const aboutParagraphs: string[] = [
  "Hi! My name is Colston Streit, and I am a software engineer who loves figuring out why a system behaves the way it does, then making it faster, sturdier, or simpler for the people who depend on it. I am happiest working on lower-level systems or troubleshooting rare, unanticipated issues, but really anything can pique my interest as long as I am solving a problem for someone.",
  "I spent nearly four years at Memnon building and supporting software for large-scale media digitization, finishing as a technical lead who mentored teammates and served as the go-to person for many of our systems until the company closed abruptly in December 2026. Before that, I graduated from Purdue University in 2023, where I majored in Computer Science and Mathematics and minored in Statistics, Biological Sciences, and Psychology.",
  "Professionally, I have worked mainly with C#/.NET, C++, Python, and SQL Server, but I am always eager to learn something new, and I am currently building personal projects in Rust and TypeScript to broaden my horizons. Outside of work, I often spend time hanging out with my family (and my cat!), reading, playing tennis, practicing the piano, or playing retro video games.",
  "I am based in Franklin, Indiana, and I am looking for a mid- to senior-level software engineering role, ideally remote or hybrid. If you would like to chat or discuss an opportunity, please reach out!",
];

export const inventory: InventoryItem[] = [
  {
    label: "RESUME.PDF",
    detail: "Latest version",
    ariaLabel: "Resume (PDF on Google Drive, opens in a new tab)",
    icon: "page",
    link: resumeLink,
  },
  {
    label: "TRANSCRIPT.PDF",
    detail: "Purdue · CS + Math, 2023",
    ariaLabel: "Purdue transcript (PDF on Google Drive, opens in a new tab)",
    icon: "diploma",
    link: "https://drive.google.com/file/d/1f7s7ZzVjoKKtCFHsQIxFUprbOt3pinDP/view?usp=sharing",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Developer → Technical Lead",
    company: "Memnon",
    companyLink: "https://www.linkedin.com/company/memnon/",
    start: "2023-05",
    end: "2026-12",
    context:
      "Memnon digitized audio, video, and film archives for clients worldwide, including major news and sports broadcasters, government agencies, and university libraries. I built and supported the software behind ingest, post-production, and client delivery alongside an international team of developers, and was promoted to technical lead in September 2025.",
    bullets: [
      "Developed real-time C++ and C#/.NET (WPF) ingest software, including an ASIO multichannel audio capture app validated at 192 kHz / 24-bit across 16 channels, CD/DVD capture modules, and a video ingest service",
      "Designed and shipped a re-architected C#/.NET post-production job system that gave production staff direct control of job priority and kept worker machines busy whenever work was available, then led its production cutover with zero incidents",
      "Resolved 500+ production support tickets across five international sites by tracing failures through SQL Server, C#/.NET services, Kafka, FFmpeg, Telestream Vantage, and production logs",
      "Built client delivery pipelines in C#/.NET and Python targeting AWS S3, Sony Ci, LTO tape, SFTP, and hard drives",
      "Migrated 20+ projects from monorepos into standalone repositories with Bitbucket CI pipelines, GitVersion, and Nexus/NuGet packaging, enabling automatic, independent versioning and releases",
      "Created workflows for 50+ digitization projects and built 40+ self-service SQL tools that let production staff resolve issues and pull data without developer assistance",
      "Mentored new hires and wrote much of the team's onboarding and training documentation along with many application user guides",
    ],
    tags: ["C#/.NET", "C++", "Python", "SQL Server", "Kafka", "FFmpeg"],
  },
  {
    title: "Technology Coordinator → Supervisor / Analyst",
    company: "Purdue IT",
    companyLink: "https://it.purdue.edu/about/index.php",
    start: "2021-08",
    end: "2023-05",
    context:
      "Purdue IT provides technology services and support to Purdue's students, faculty, and staff, including the computer labs across campus. As a student employee, I supervised lab staff, supported users, and worked with other analysts on internal tools for the department. I was promoted to technology supervisor in March 2022 and took on additional technology analyst responsibilities in January 2023.",
    bullets: [
      "Built two web tools in HTML/CSS/JavaScript with other technology analysts: one for student staff to track their computer lab and support responsibilities, and one that showed users which lab workstations were available",
      "Supervised student employees, coordinating coverage so that computer labs and classroom technology stayed available and functional across campus",
      "Troubleshot hardware, software, and network issues for students, faculty, and staff",
    ],
    tags: ["HTML/CSS", "JavaScript"],
  },
  {
    title: "Software Development Engineer Intern",
    company: "iA",
    companyLink: "https://iarx.com/",
    start: "2022-05",
    end: "2022-11",
    context:
      "iA builds automated pharmacy fulfillment solutions. As an intern, I built internal tools in C#/.NET while working on an agile team using Scrum and Azure DevOps.",
    bullets: [
      "Developed a C#/.NET (WinForms) simulator backed by SQL Server, allowing QA to test one of iA's new products more easily",
      "Designed and built a WPF GUI for an existing console application",
      "Researched and proposed strategies to improve employee satisfaction and presented them to iA's executive team",
    ],
    tags: ["C#/.NET", "WinForms", "WPF", "SQL Server", "Azure DevOps"],
  },
  {
    title: "Computer Architecture Teaching Assistant",
    company: "Purdue University",
    companyLink: "https://www.cs.purdue.edu/index.html",
    start: "2021-08",
    end: "2021-12",
    context:
      "I was a teaching assistant for CS 25000: Computer Architecture, a course covering digital logic and circuits, instruction sets and pipelining, memory hierarchy and virtual memory, and assembly language programming.",
    bullets: [
      "Helped students debug circuit-building labs and low-level C and ARM assembly assignments",
      "Presented course material and lab instructions to students during several lab sessions",
      "Worked with the professor and other TAs to keep the course running smoothly for students",
    ],
    tags: ["C", "ARM Assembly"],
  },
];

export const featuredProjects: Project[] = [
  {
    title: "Grade Calculator",
    summary:
      "Calculate what you need to get an A, including support for dropped homeworks and extra credit. Graph your final grade against what's still to come.",
    tools: ["TypeScript", "React", "Vite", "MongoDB", "Node", "Express"],
    githubLink: "https://github.com/colstonstreit/GradeCalculator",
    liveLink: "https://colstonstreit.github.io/GradeCalculator/",
    image: {
      src: `${import.meta.env.BASE_URL}projects/GradeCalculator_FeatureImage.png`,
      alt: "Grade Calculator course page showing current grade, target grade, and grade breakdown",
    },
  },
  {
    title: "Kadence",
    summary:
      "Build playlists based on mood, intervals, local artists, or live Fitbit heart rate. Supports Spotify and Apple Music. A group project for my Software Engineering Senior Project course.",
    tools: ["Next.js", "HTML/CSS", "MongoDB", "Spotify API", "Apple Music API", "Fitbit API"],
    githubLink: "https://github.com/colstonstreit/CS-40700-Kadence",
    image: {
      src: `${import.meta.env.BASE_URL}projects/Kadence_FeatureImage.png`,
      alt: "Kadence app screens showing the login page, a user profile, and playlist settings",
    },
  },
  {
    title: "Scholasticate",
    summary:
      "Find classmates, message them, form study groups, and see friends live on a map. A group project for my Intro to Software Engineering course.",
    tools: ["JavaScript", "HTML/CSS", "SQLite", "Flask", "Mapbox API"],
    githubLink: "https://github.com/colstonstreit/CS-30700-Scholasticate",
    image: {
      src: `${import.meta.env.BASE_URL}projects/Scholasticate_FeatureImage.png`,
      alt: "The sign up page for the Scholasticate website.",
    },
  },
];

export const debugLog: DebugEntry[] = [
  {
    id: "001",
    category: "throughput",
    title: "Servers capped at two real-time HD ingests",
    cause: "The video ingest service had hit the machine's maximum TCP loopback throughput, as measured by iperf.",
    fix: "Re-architected the service and switched it to named pipes, doubling capacity from two to four real-time HD ingests per server.",
  },
  {
    id: "002",
    category: "performance",
    title: "Some MOV files took forever to load",
    cause: "The QuickTime audio chunk table was fragmented, which I found by writing an MOV atom parser in Python.",
    fix: "Applied uniform audio chunking in post-production to repair existing files, and updated the video ingest service to chunk properly going forward.",
  },
  {
    id: "003",
    category: "real-time",
    title: "Unreliable real-time audio ingest",
    cause: "C#/.NET garbage collection pauses caused latency spikes, preventing dependable real-time capture.",
    fix: "Built a C++ ASIO app that avoided those pauses, allowing stable ingest of up to 16 channels at 192 kHz / 24-bit.",
  },
];
