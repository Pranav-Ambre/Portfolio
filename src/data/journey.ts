export interface Milestone {
  when: string;
  title: string;
  description: string;
  /** Shown on the page while part of the entry is temporary. */
  sampleNote?: string;
}

export const journey: readonly Milestone[] = [
  {
    when: "2022",
    title: "Started a Diploma in Information Technology",
    description:
      "I wrote my first programs and found I enjoyed solving problems with code.",
    sampleNote: "Sample story, to be replaced.",
  },
  {
    when: "20XX",
    title: "Full Stack Development Internship",
    description:
      "Worked with Core Python and Java, and built an Automatic Question Paper Generation System.",
    sampleNote: "Sample date and position, to be replaced.",
  },
  {
    when: "2025",
    title: "Joined B.E. Information Technology",
    description:
      "Continuing my degree at JSPM’s Jayawantrao Sawant College of Engineering, Pune.",
  },
  {
    when: "2026",
    title: "Smart India Hackathon internal winner",
    description: "Selected to represent the college at the national level.",
  },
  {
    when: "2026",
    title: "abc",
    description: "xyz",
  },
];
