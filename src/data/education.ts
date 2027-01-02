export interface Education {
  course: string;
  institution: string;
  period: string;
  score: string;
  description: string;
}

export const education: readonly Education[] = [
  {
    course: "B.E. Information Technology",
    institution: "JSPM's Jayawantrao Sawant College of Engineering, Pune",
    period: "2025 – Present",
    score: "CGPA 9.05",
    description:
      "Currently strengthening my computer science fundamentals while exploring full-stack development, data structures and algorithms, and AI/ML. Actively building projects, participating in hackathons, and applying my technical knowledge to practical problems.",
  },
  {
    course: "Diploma in Information Technology",
    institution: "Amrutvahini Polytechnic, Ahmednagar",
    period: "2022 – 2025",
    score: "90.19%",
    description:
      "Built a strong foundation in programming, databases, and web development. Developed an Automatic Vehicle Speed Control Using Road Sign Board & Automatic Question Paper Generation System as my diploma project and explored practical software development through academic projects and technical competitions.",
  },
];
