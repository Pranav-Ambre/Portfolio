export type AchievementCategory =
  | "Hackathons"
  | "Competitions"
  | "Certifications";

export interface Achievement {
  title: string;
  event: string;
  summary: string;
  type: "win" | "certification";
  category: AchievementCategory;
  image: string;
  sampleDetails: readonly {
    label: string;
    value: string;
  }[];
}

export const achievements: readonly Achievement[] = [
  {
    title: "Winner",
    event: "State-Level Project Competition",
    summary:
      "Recognised for innovation and technical excellence through an outstanding technical project.",
    type: "win",
    category: "Competitions",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94",
    sampleDetails: [
      { label: "Project", value: "Project name to be added" },
      { label: "Date", value: "Month 20XX" },
    ],
  },
  {
    title: "Internal Hackathon Winner",
    event: "Smart India Hackathon 2026",
    summary:
      "Selected to represent the college at the national level after winning the internal hackathon.",
    type: "win",
    category: "Hackathons",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    sampleDetails: [
      { label: "Project", value: "Project name to be added" },
      { label: "Team size", value: "To be added" },
    ],
  },
  {
    title: "Full Stack Web Development",
    event: "Apna College Certification",
    summary:
      "Completed comprehensive training in full-stack web development and modern web technologies.",
    type: "certification",
    category: "Certifications",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    sampleDetails: [{ label: "Completed", value: "Month 20XX" }],
  },
];
