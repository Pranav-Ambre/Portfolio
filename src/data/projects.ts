export const projectFilters = ["AI", "Real-time", "Java"] as const;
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
      "Appointment booking and real-time queue tracking, with role-based dashboards, UPI payment verification and AI-powered complaint handling.",
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "SSE",
      "Cloudinary",
      "Groq AI API",
    ],
    image: "/images/projects/barber-queue.svg",
    repoUrl: "https://github.com/Pranav-Ambre",
    liveUrl: "https://example.com",
    filters: ["AI", "Real-time"],
    featured: true,
    isSample: true,
  },
  {
    slug: "sigmagpt",
    title: "SigmaGPT",
    shortTitle: "SigmaGPT",
    category: "Full Stack / AI",
    description:
      "An AI chat application built on the Google Gemini API, with secure authentication and saved, user-specific conversation history.",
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
    ],
    image: "/images/projects/sigmagpt.svg",
    repoUrl: "https://github.com/Pranav-Ambre",
    liveUrl: "https://example.com",
    filters: ["AI"],
    featured: true,
    isSample: true,
  },
  {
    slug: "question-paper-generator",
    title: "Automatic Question Paper Generation System",
    shortTitle: "Question Paper Generator",
    category: "Java / Internship",
    description:
      "Developed in Java during my internship at Innovatus Technologies.",
    tech: ["Java"],
    image: "/images/projects/question-paper.svg",
    filters: ["Java"],
    featured: false,
    isSample: true,
    
  },
  
];

export const featuredProjects = projects.filter((project) => project.featured);
