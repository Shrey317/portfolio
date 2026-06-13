import type {
  Project,
  SkillCategory,
  Experience,
  Education,
  Certification,
  SiteConfig,
} from "./types";

export const siteConfig: SiteConfig = {
  name: "Shrey Patel",
  title: "Software Engineer",
  description:
    "BSc (Hons) IT student building responsive web apps, REST APIs, and database-driven systems — seeking a Junior Software Engineer or Graduate Developer role.",
  url: "https://shreypatel.vercel.app",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com/shreypatel",
    linkedin: "https://www.linkedin.com/in/shreypatel-a8a654200",
    twitter: "#",
    email: "drash1731@gmail.com",
  },
};

export const hero = {
  terminalText: "~ npx shrey-patel ~",
  headline: "Shrey Patel",
  tagline:
    "I build responsive web applications, REST APIs, and database-driven systems. Currently completing a BSc (Hons) in Information Technology — available for junior engineering roles.",
};

export const projects: Project[] = [
  {
    id: "mobile-web-services",
    name: "Mobile Application & Web Services Integration",
    description:
      "A mobile application integrated with backend web services for real-time data exchange. Includes secure user authentication, data validation, and thoroughly tested REST API endpoints.",
    tech: ["Python", "REST APIs"],
    featured: true,
  },
  {
    id: "ecommerce-web-app",
    name: "E-Commerce Web Application",
    description:
      "A responsive e-commerce platform with user login and shopping cart functionality. Frontend interfaces are integrated with a MySQL database for dynamic, accurate data management.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    featured: true,
  },
  {
    id: "database-optimization",
    name: "Database Systems Design & Optimisation",
    description:
      "A fully normalised relational database modelled on a real-world business scenario. Covers ER diagram design, query indexing, and performance tuning for efficient data retrieval.",
    tech: ["Python", "SQL", "OOP"],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

export const skills: SkillCategory[] = [
  {
    label: "Frontend",
    skills: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Python", icon: "python" },
      { name: "PHP", icon: "php" },
      { name: "Node.js", icon: "nodejs" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    label: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    label: "Tools & Practices",
    skills: [
      { name: "Git", icon: "git" },
      { name: "Excel", icon: "excel" },
      { name: "Agile / Scrum", icon: "agile" },
    ],
  },
  {
    label: "Security",
    skills: [
      { name: "Network Security", icon: "security" },
      { name: "Encryption", icon: "encryption" },
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "Krisha Gems",
    role: "Part-Time Data Entry / System Support",
    startDate: "Apr 2026",
    endDate: "Present",
    location: "Lenasia, Gauteng, ZA",
    description: [
      "Perform data entry and maintain accurate business records.",
      "Designed and developed an Excel-based fleet management system (Nita Travels).",
      "Designed and developed an Excel-based student accommodation system (Limuor House).",
      "Support structured data updates and ongoing administrative tasks.",
    ],
    tech: ["Excel", "Microsoft Office", "Data Management"],
  },
  {
    company: "BWS",
    role: "Full Stack Development Intern",
    startDate: "Dec 2025",
    endDate: "Jan 2026",
    location: "Remote",
    description: [
      "Completed an intensive internship in full stack web development.",
      "Built and deployed web applications across frontend and backend stacks.",
      "Collaborated on real-world project requirements and delivered working features.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Node.js"],
  },
];

export const education: Education[] = [
  {
    institution: "Eduvos",
    degree: "Honour's Degree — Information Technology",
    startDate: "2025",
    endDate: "2025",
  },
  {
    institution: "Eduvos",
    degree: "Bachelor's Degree — Information Technology",
    startDate: "2024",
    endDate: "2024",
  },
  {
    institution: "Parktown Boys' High School",
    degree: "Matric (National Senior Certificate)",
    startDate: "2020",
    endDate: "2020",
  },
];

export const certifications: Certification[] = [
  {
    name: "Internship in Full Stack Development",
    issuer: "BWS",
    startDate: "Dec 2025",
    endDate: "Jan 2026",
  },
];
