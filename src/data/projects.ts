export const projectFilters = ["AI", "Real-time", "Fullstack"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  tech: readonly string[];
  image: string;
  repoUrl?: string;
  liveUrl?: string;
  filters: readonly ProjectFilter[];
  /** Shown in the Home page carousel. */
  featured: boolean;
  /** True while the image or links are temporary. Set to false after replacing them. */
  isSample: boolean;
}

export const projects: readonly Project[] = [
  {
    slug: "barber-queue",
    title: "Barber Queue Management System",
    shortTitle: "Barber Queue",
    category: "Full Stack / Real-time",
    description:
      "A full-stack platform for discovering barber shops, booking appointments, tracking live queues, and managing shop operations through dedicated dashboards. Includes UPI payment verification, email notifications, and AI-assisted complaint handling.",
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT Authentication",
      "Server-Sent Events",
      "Cloudinary",
      "Brevo Email API",
      "Groq AI",
    ],
    image: "/images/projects/Barber Queue Management Dashboard.png",
    repoUrl: "https://github.com/Pranav-Ambre/Barber-Queue-Management-System",
    liveUrl: "https://barber-queue-management-system-fron.vercel.app/",
    filters: ["AI", "Real-time", "Fullstack"],
    featured: true,
    isSample: false,
  },

  {
    slug: "sigmagpt",
    title: "SigmaGPT – AI-Powered Chat Application",
    shortTitle: "SigmaGPT",
    category: "Full Stack / AI",
    description:
      "A full-stack AI conversational platform powered by Google Gemini API, featuring secure JWT authentication, refresh token rotation, CSRF protection, persistent user-specific chat history, and centralized error handling for a reliable user experience.",
    tech: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini API",
      "JWT",
      "Passport.js",
      "REST API",
      "Vercel",
      "Render",
    ],
    image: "/images/projects/sigmaGPT.png",
    repoUrl: "https://github.com/Pranav-Ambre/SigmaGPT",
    liveUrl: "https://sigmagpt-frontend-orpin.vercel.app/",
    filters: ["AI", "Fullstack"],
    featured: true,
    isSample: false,
  },
  {
    slug: "placement-hub",
    title: "ProofHire – AI-Powered Placement Hub",
    shortTitle: "ProofHire",
    category: "Full Stack / AI",

    description:
      "An AI-assisted placement platform that connects students with relevant job opportunities through evidence-backed skill matching. Features include intelligent job-skill extraction, explainable candidate ranking, ATS-friendly resume generation, duplicate job detection, and application tracking.",

    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Row Level Security (RLS)",
      "GitHub API",
      "LLM Integration",
      "Vercel",
    ],

    image:
      "/images/projects/ProofHire_ Smarter Placements, Brighter Futures.png",

    repoUrl:
      "https://github.com/Pranav-Ambre/Codeholics-KK26-2919--Placement-Hub",

    liveUrl: "https://codeholics-kk-26-2919-placement-hub.vercel.app/",

    filters: ["AI", "Fullstack"],

    featured: true,
    isSample: false,
  },

  {
    slug: "automatic-vehicle-speed-control",
    title: "Automatic Vehicle Speed Control Using Road Sign Detection",
    shortTitle: "Smart Vehicle Speed Control",
    category: "AI/ML / Computer Vision / Hardware",
    description:
      "Developed an AI-powered vehicle speed control system that detects and recognizes road speed-limit signs using image recognition and automatically adjusts vehicle speed. This project secured a State-Level Project Competition Winner position, demonstrating an innovative application of AI/ML for intelligent transportation and road safety.",
    tech: ["Python", "MobileNetV2", "Computer Vision", "Road Sign Recognition"],
    image: "/images/projects/Automatic-Vehicle-Speed-Control.png",
    filters: ["AI"],
    featured: false,
    isSample: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
