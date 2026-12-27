export interface Experience {
  role: string;
  company: string;
  period: string;
  points: readonly string[];
  /** True while the dates are temporary. */
  isSample: boolean;
}

export const experience: readonly Experience[] = [
  {
    role: "Full Stack Development Intern",
    company: "Innovatus Technologies",
    period: "Month 20XX – Month 20XX",
    points: [
      "Gained hands-on experience in Core Python and Java full-stack development.",
      "Developed an Automatic Question Paper Generation System using Java.",
    ],
    isSample: true,
  },
];
