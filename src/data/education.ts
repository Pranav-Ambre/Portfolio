export interface Education {
  course: string;
  institution: string;
  period: string;
  score: string;
}

export const education: readonly Education[] = [
  {
    course: "B.E. Information Technology",
    institution: "JSPM's Jayawantrao Sawant College of Engineering, Pune",
    period: "2025 – Present",
    score: "CGPA 9.05",
  },
  {
    course: "Diploma in Information Technology",
    institution: "Amrutvahini Polytechnic, Ahmednagar",
    period: "2022 – 2025",
    score: "90.19%",
  },
];
