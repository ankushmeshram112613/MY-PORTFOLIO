import type { Project, Skill, NavItem } from "@/types";

export const EASE = [0.4, 0, 0.2, 1] as const;

export const WORDS = ["Build", "Create", "Inspire"];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "hero" },
  { label: "About", href: "about" },
  { label: "Projects", href: "projects" },
  { label: "Contact", href: "contact" },
];

export const OWNER = {
  name: "Ankush Meshram",
  title: "Full-Stack & Mobile App Developer & SDE Aspirant",
  location: "Bhopal, Madhya Pradesh, India",
  phone: "+91-9098998819",
  email: "0ankushmeshra123@gmail.com",
  linkedin: "https://linkedin.com/in/ankush-meshram-3b41a228b",
  github: "https://github.com/ankushmeshram112613",
  summary:
    "I’m Ankush Meshram, a Full-Stack Developer and Computer Science student who loves building scalable web and mobile applications. I specialize in the MERN stack and React Native, creating fast, user-friendly, and production-ready products. I enjoy solving real-world problems through clean code, intuitive UI, and efficient backend systems. From designing responsive interfaces to integrating APIs and managing application state, I focus on delivering smooth and impactful user experiences. I’ve worked on projects ranging from meditation apps to financial platforms and hiring systems, gaining hands-on experience in modern development practices and collaborative environments. Currently, I’m focused on strengthening my skills in Data Structures, system design, and advanced full-stack development, with the goal of becoming a skilled Software Development Engineer.",
};

export const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Meditation & Focus App",
    tags: ["React Native (Expo SDK 54)", "TypeScript", "Redux Toolkit", "Expo-AV", "Reanimated 4"],
    description: "Built a meditation and focus application with online/offline audio streaming support. Implemented Calm Timer, journaling module, and SOS reset functionality for mindfulness support. Designed smooth UI animations using Reanimated 4 and optimized global state with Redux Toolkit.",
    year: "2025",
    link: "https://github.com/ankushmeshram112613",
  },
  {
    num: "02",
    title: "Finturea – Financial Platform",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    description: "Built a scalable frontend with loan calculator, admin dashboard, and dynamic pages. Designed responsive UI and integrated APIs with optimized user experience. Resolved performance and state management challenges by optimizing component structure and API calls, improving load time and responsiveness.",
    year: "2025",
    link: "https://finturea.com",
  },
  {
    num: "03",
    title: "IT Staff Augmentation",
    tags: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Vite"],
    description: "Developed IT Staff Augmentation platform to streamline hiring, from job posting to onboarding. Centralized candidate management and scheduling, improving recruiter efficiency with a responsive, real-time UI.",
    year: "2025",
    link: "https://github.com/ankushmeshram112613",
  },
  {
    num: "04",
    title: "MediMap – Hospital Finder",
    tags: ["React Native", "TypeScript", "Expo", "Glassmorphism"],
    description: "Hospital finder app with real-time location tracking and medical service directory.",
    year: "2025",
    link: "https://github.com/ankushmeshram112613",
  },
  {
    num: "05",
    title: "Blockchain Ecosystem",
    tags: ["Solidity", "Web3", "Smart Contracts", "Koii Labs"],
    description: "Decentralized ecosystem research and development focused on cloud solutions.",
    year: "2025",
    link: "https://github.com/ankushmeshram112613",
  }
];

export const SKILLS: Skill[] = [
  { name: "JavaScript / TypeScript", level: "Expert" },
  { name: "Solidity / C++", level: "Advanced" },
  { name: "React / React Native / Expo", level: "Expert" },
  { name: "Node.js / Express / REST APIs", level: "Expert" },
  { name: "MongoDB", level: "Advanced" },
  { name: "Redux Toolkit / State Management", level: "Expert" },
  { name: "Tailwind CSS / UI / UX", level: "Expert" },
  { name: "Git / GitHub / Postman", level: "Advanced" },
];

export const TOOLS = ["Git", "GitHub", "Postman", "Appwrite", "Sentry", "Figma", "Canva", "LottieFiles"];

export const EXPERIENCE = [
  {
    role: "Mobile Application Developer",
    company: "SAA Consultancy, Bhopal",
    period: "Feb 2026 – Present",
    points: [
      "Developed and deployed cross-platform mobile applications using React Native and Expo with reusable component architecture.",
      "Integrated RESTful APIs, optimized navigation flows, and improved performance through efficient state management.",
      "Collaborated with backend and UI/UX teams to deliver scalable, production-ready features.",
    ],
  },
  {
    role: "Blockchain Development Intern",
    company: "Koii Labs (Campus Ambassador)",
    period: "Jan 2025 – Mar 2025",
    points: [
      "Contributed to Web3 and decentralized Cloud 2.0 solutions; assisted in smart contract research and ecosystem development.",
      "Organized technical workshops to promote blockchain adoption and educated peers about decentralized solutions.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science",
    institution: "University Institute of Technology, RGPV, Bhopal",
    period: "2023 – 2027",
    status: "Pursuing"
  },
  {
    degree: "Senior Secondary (XII) – 68.90%",
    institution: "Higher Secondary School Pipariya (Bhandi), Balaghat",
    period: "2021 – 2022"
  },
  {
    degree: "Secondary (X) – 86.60%",
    institution: "Higher Secondary School Pipariya (Bhandi), Balaghat",
    period: "2019 – 2020"
  }
];

export const CERTIFICATIONS = [
  { name: "Mastering Solidity – Ethereum Programming Language", issuer: "Udemy", date: "Jun 2025" },
  { name: "UX Design Introduction Job Simulation", issuer: "Forage", date: "Jul 2025" },
  { name: "AWS Solutions Architecture Job Simulation", issuer: "Forage", date: "2025" },
  { name: "LottieFiles for Figma & Farmer Course", issuer: "LottieFiles", date: "Oct/Nov 2024" },
];

export const EXTRA_CURRICULAR = [
  { title: "FutureHack 2.0 & SIH 2025", desc: "Participated at the college level, collaborating on innovative tech solutions." },
  { title: "Internshala ISP", desc: "Promoted programs, organized workshops, and guided peers in marketing and technical adoption." }
];

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/ankushmeshram112613" },
  { name: "LinkedIn", href: "https://linkedin.com/in/ankush-meshram-3b41a228b" },
  { name: "Twitter", href: "https://twitter.com" },
];
