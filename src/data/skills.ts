export interface SkillGroup {
  category: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    category: "CS Fundamentals",
    skills: ["DSA (Java)", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    category: "AI & Data Analysis",
    skills: ["Gemini API", "OpenAI API", "Groq API", "Prompt Engineering"],
  },
  {
    category: "Mobile & Web",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render"],
  },
];
