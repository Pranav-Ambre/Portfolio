export interface SkillGroup {
  category: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "JavaScript", "SQL", "Python (basic)"],
  },
  {
    category: "Web",
    skills: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React.js",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  { category: "Databases", skills: ["MySQL", "MongoDB"] },
  {
    category: "AI",
    skills: ["Gemini API", "OpenAI API", "Groq API", "Prompt Engineering"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render"],
  },
  {
    category: "CS fundamentals",
    skills: ["DSA (Java)", "DBMS", "Operating Systems", "Computer Networks"],
  },
];
