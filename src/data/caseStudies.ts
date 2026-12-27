export interface CaseStudy {
  slug: string;
  overview: string;
  features: readonly string[];
  /** Sample text: replace with your own experience before launch. */
  problem: string;
  solution: string;
  contribution: string;
  challenges: string;
}

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "barber-queue",
    overview:
      "A full-stack platform for barber appointment booking and real-time queue tracking.",
    features: [
      "Role-based dashboards and authentication",
      "UPI payment verification",
      "Automated scheduling",
      "Live queue updates using SSE",
      "AI-powered complaint handling",
    ],
    problem:
      "Customers often wait at barber shops without knowing when their turn will come.",
    solution:
      "Online booking with a live queue, so customers can see their position and plan.",
    contribution:
      "I designed the database, built the REST APIs and developed the React screens.",
    challenges:
      "Keeping the queue consistent for everyone when bookings changed at the same time.",
  },
  {
    slug: "sigmagpt",
    overview: "A full-stack AI chat application using the Google Gemini API.",
    features: [
      "AI-generated conversational responses",
      "Authentication with JWT and Passport.js",
      "Refresh token rotation and CSRF protection",
      "Persistent, user-specific chat history",
      "Conversation management",
    ],
    problem:
      "Users need to return to earlier AI conversations without losing their context.",
    solution:
      "A chat interface that stores each user’s conversations securely.",
    contribution:
      "I built the chat interface, the authentication flow and the Gemini integration.",
    challenges:
      "Handling token expiry and refresh without interrupting an active chat.",
  },
];
