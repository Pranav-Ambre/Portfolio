export interface Achievement {
  title: string;
  event: string;
  summary: string;
  type: "win" | "certification";
  category: "Hackathons" | "Competitions" | "Certifications";
  /** Placeholder values: replace with real details before launch. */
  sampleDetails: readonly { label: string; value: string }[];
}

export const achievements: readonly Achievement[] = [
  {
    title: "Winner",
    event: "State-Level Project Competition",
    summary: "Recognised for innovation and technical excellence.",
    type: "win",
    category: "Competitions",
    sampleDetails: [
      { label: "Project", value: "Project name to be added" },
      { label: "Date", value: "Month 20XX" },
    ],
  },
  {
    title: "Internal Hackathon Winner",
    event: "Smart India Hackathon 2026",
    summary: "Selected to represent the college at the national level.",
    type: "win",
    category: "Hackathons",
    sampleDetails: [
      { label: "Project", value: "Project name to be added" },
      { label: "Team size", value: "To be added" },
    ],
  },
  {
    title: "Full Stack Web Development Certification",
    event: "Apna College",
    summary: "Comprehensive training in MERN stack development.",
    type: "certification",
    category: "Certifications",
    sampleDetails: [{ label: "Completed", value: "Month 20XX" }],
  },
];