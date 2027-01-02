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
      "Barber Queue Management System is a full-stack web application designed to simplify appointment booking and queue management for barber shops. It connects customers with nearby shops and allows them to book appointments, monitor their queue position in real time, and receive booking updates. Shop owners can manage appointments, customer queues, shop operations, and payments through dedicated dashboards. The platform also includes automated notifications and AI-assisted complaint handling.",

    features: [
      "Customer, barber shop, and admin dashboards with role-based access control",
      "Shop discovery with shop details, services, and customer reviews",
      "Online appointment booking and booking management",
      "Real-time queue position and status updates using Server-Sent Events (SSE)",
      "UPI payment submission and verification workflow",
      "Automated email notifications and OTP-based authentication using Brevo",
      "Cloudinary integration for image uploads and management",
      "AI-assisted complaint handling using the Groq API",
      "Automated background workers for scheduled queue processing and email delivery",
      "Customer profiles, booking history, and complaint management",
    ],

    problem:
      "Traditional barber shop visits often involve unpredictable waiting times, crowded waiting areas, and a lack of information about queue progress. Customers have no convenient way to know how many people are ahead of them or when they should visit. At the same time, shop owners often manage appointments and queues manually, making it difficult to handle bookings, customer communication, and daily operations efficiently.",

    solution:
      "Developed a centralized web-based queue management platform that allows customers to discover barber shops, book appointments, and track their queue position without having to wait physically at the shop. Dedicated dashboards help shop owners manage bookings, update queue statuses, and monitor shop activities. Real-time updates keep customers informed, while automated email notifications, payment verification, and AI-assisted complaint handling improve the overall experience.",

    contribution:
      "Designed and implemented the application's database structure using MySQL, including relationships between customers, shops, bookings, payments, reviews, and complaints. Developed RESTful APIs using Node.js and Express.js, implemented JWT-based authentication and role-based authorization, and built responsive React interfaces for customer, shop, and admin workflows. Integrated Server-Sent Events for live queue updates, Cloudinary for media management, Brevo for transactional emails, and Groq AI for complaint assistance. Also worked on deployment and production configuration across Vercel, Render, and Railway.",

    challenges:
      "One of the major challenges was maintaining accurate and consistent queue information when multiple customers booked, cancelled, or modified appointments around the same time. This required careful backend validation and reliable queue-processing logic. Implementing real-time updates was another challenge, as customers needed to receive the latest queue status without repeatedly refreshing the page. I addressed these requirements through backend-controlled queue management, Server-Sent Events, and background processing. Integrating multiple external services while keeping the application reliable in production also required careful environment configuration and error handling.",
  },

  {
    slug: "sigmagpt",

    overview:
      "SigmaGPT is a full-stack AI-powered conversational platform that integrates Google's Gemini API to deliver intelligent responses through an interactive chat interface. It provides secure user authentication, persistent conversation storage, and personalized chat management, allowing users to access their previous conversations across sessions. The application follows a separated frontend-backend architecture and is deployed using Vercel, Render, and MongoDB Atlas.",

    features: [
      "AI-powered conversations integrated with Google Gemini API",
      "Interactive chat interface with real-time response presentation",
      "Secure user registration and login using Passport.js and JWT",
      "Short-lived access tokens and rotating refresh tokens for session management",
      "CSRF protection and HTTP-only authentication cookies",
      "Persistent, user-specific conversation history using MongoDB",
      "Create, retrieve, and delete conversations",
      "Protected API endpoints with user-level authorization",
      "Centralized frontend and backend error handling",
      "Custom error page for server failures, network issues, and AI API quota exhaustion",
      "Rate limiting and security middleware for API protection",
      "Production deployment with Vercel and Render",
    ],

    problem:
      "Many AI chat applications require users to maintain conversation context and securely access their previous interactions. Building such an experience involves more than integrating an AI API: it also requires reliable authentication, persistent data storage, secure session management, and appropriate handling of API failures. The objective was to build a platform where users could interact with AI while keeping their conversations organized, private, and accessible across sessions.",

    solution:
      "Developed SigmaGPT as a full-stack conversational application using React.js and Node.js. Integrated Google Gemini API for AI-generated responses and MongoDB for persistent conversation storage. Implemented user authentication with Passport.js and JWT, supported by refresh token rotation, HTTP-only cookies, and CSRF protection. Added user-specific authorization to ensure conversations remain isolated between accounts. Implemented centralized error handling to provide a consistent experience when the backend, network, or AI service becomes unavailable.",

    contribution:
      "Designed and developed the application across both frontend and backend. Built the React-based chat interface, implemented REST APIs using Express.js, integrated Google Gemini API, and designed MongoDB data models for conversation persistence. Developed the authentication and authorization flow using Passport.js and JWT, including refresh token rotation and CSRF protection. Implemented centralized API error handling, custom error-page navigation, and production deployment configuration for Vercel and Render.",

    challenges:
      "One of the major challenges was implementing secure authentication without interrupting active user sessions. This involved coordinating access-token expiration, refresh-token rotation, CSRF validation, and cookie handling. Another challenge was ensuring that conversations remained isolated between users while maintaining persistent chat history. Handling external AI service failures and quota exhaustion also required a consistent error-response structure between the backend and frontend. These challenges were addressed through structured middleware, protected routes, centralized error handling, and user-specific database queries.",
  },
  {
    slug: "placement-hub",

    overview:
      "ProofHire is an AI-assisted, evidence-first placement platform designed to bridge the gap between students and recruiters. It connects job requirements with verified skill evidence, helping students discover relevant opportunities, generate tailored ATS-friendly resumes, and track their placement journey through a unified platform.",

    features: [
      "AI-assisted job description parsing and skill extraction",
      "Evidence-based student skill profiling using projects, assessments, and GitHub repositories",
      "Intelligent job-to-candidate matching with explainable compatibility scores",
      "Identification of missing required and preferred skills",
      "AI-assisted, job-specific ATS-friendly resume generation",
      "Automatic detection of potentially duplicate job listings",
      "Dedicated student and placement officer dashboards",
      "Application tracking with placement pipeline status updates",
      "Secure authentication and role-based data access",
      "PostgreSQL Row Level Security for protecting user information",
    ],

    problem:
      "Traditional placement processes often rely on generic resumes and keyword-based shortlisting, making it difficult for recruiters to evaluate a candidate's actual skills. Students struggle to identify suitable opportunities, understand their skill gaps, and maintain application records. Placement officers also face challenges managing multiple job listings, identifying duplicate opportunities, and shortlisting candidates efficiently.",

    solution:
      "Developed ProofHire, an AI-assisted placement management platform that connects student profiles, job requirements, and supporting skill evidence in one ecosystem. The platform extracts and normalizes skills from job descriptions, evaluates candidate-job compatibility, and provides explainable matching results highlighting strengths and missing requirements. It also supports personalized resume generation, job management, and application tracking to make the placement process more transparent and efficient.",

    contribution:
      "Collaborated with the Codeholics team to develop ProofHire as a full-stack hackathon project. Contributed to building the application architecture, integrating frontend and backend functionality, implementing placement-related workflows, and developing an intuitive user experience for students and placement officers. Worked on integrating database services and designing a scalable foundation for AI-assisted job matching and evidence-based candidate evaluation.",

    challenges:
      "One of the major challenges was designing a meaningful candidate-matching system that goes beyond simple keyword comparison. Mapping different variations of technical skills to standardized names, evaluating supporting evidence, and generating explainable compatibility scores required careful consideration. Another challenge involved maintaining secure access to student information through authentication and database-level authorization while coordinating multiple application workflows within a limited 24-hour hackathon development timeline.",
  },
];
