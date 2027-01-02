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
    event: "Pravara TechnoFest 2025",
    summary:
      "Secured Second Prize in the State-Level Project Competition at Pravara TechnoFest 2025 for developing an innovative road safety solution that automatically adjusts vehicle speed based on road signs, promoting safer driving and intelligent transportation.",

    type: "win",
    category: "Competitions",

    image: "/images/Achievements/Project-Compition.jpg",

    sampleDetails: [
      {
        label: "Project",
        value: "Automatic Vehicle Speed Control Using Road Signs",
      },
      {
        label: "Achievement",
        value: "Second Prize (Runner-up)",
      },
      {
        label: "Event",
        value: "Pravara TechnoFest 2025",
      },
      {
        label: "Competition",
        value: "State-Level Project Competition",
      },
      {
        label: "Year",
        value: "2025",
      },
    ],
  },
  {
    title: "Internal Hackathon Winner",
    event: "Smart India Hackathon 2026",
    summary:
      "Successfully cleared the internal hackathon selection round and advanced to the next stage of Smart India Hackathon (SIH) 2026. Collaborated with teammates to understand the problem statement, brainstorm innovative solutions, develop a prototype, and present the proposed solution to the evaluation panel.",

    type: "win",
    category: "Hackathons",

    image: "/images/Achievements/SIH.jpg",

    sampleDetails: [
      {
        label: "Event",
        value: "Smart India Hackathon (SIH) 2026",
      },
      {
        label: "Achievement",
        value: "Selected for Next Stage",
      },
      {
        label: "Selection",
        value: "Internal Hackathon",
      },
      {
        label: "Recognition",
        value: "Institutional-Level Selection",
      },
      {
        label: "Year",
        value: "2026",
      },
    ],
  },
  {
    title: "Full Stack Web Development (MERN)",
    event: "Apna College Certification",

    summary:
      "Successfully completed the Full Stack Web Development course by Apna College, gaining hands-on experience in building modern, responsive, and dynamic web applications using the MERN stack. Developed practical skills in frontend development, backend engineering, database management, REST API integration, and full-stack application development.",

    type: "certification",
    category: "Certifications",

    image: "/images/Achievements/ApnaCollege.png",

    sampleDetails: [
      {
        label: "Certification",
        value: "Full Stack Web Development",
      },
      {
        label: "Platform",
        value: "Apna College",
      },
      {
        label: "Technology",
        value: "MERN Stack",
      },
      {
        label: "Skills Covered",
        value: "MongoDB, Express.js, React.js, Node.js",
      },
      {
        label: "Status",
        value: "Successfully Completed",
      },
    ],
  },
  {
    title: "Amazon ML Challenge 2026",
    event: "Amazon ML Challenge 2026",

    summary:
      "Participated in the Amazon ML Challenge 2026, tackling a large-scale Business Entity Resolution problem involving matching business records across multiple data sources. Collaborated with the team to develop and optimize an end-to-end machine learning pipeline involving data normalization, candidate generation, feature engineering, model training, and large-scale inference. Achieved a global rank of 6,025 among 89,000+ participating teams with a final score of 0.601.",

    type: "win",
    category: "Hackathons",

    image: "/images/Achievements/Amazon ML Challenge 2026 Infographic.png",

    sampleDetails: [
      {
        label: "Competition",
        value: "Amazon ML Challenge 2026",
      },
      {
        label: "Problem Statement",
        value: "Business Entity Resolution",
      },
      {
        label: "Global Rank",
        value: "6,025 / 89,000+ Teams",
      },
      {
        label: "Final Score",
        value: "0.601",
      },
      {
        label: "Machine Learning",
        value: "LightGBM, Feature Engineering",
      },
      {
        label: "Data Processing",
        value: "Python, Polars, Parquet",
      },
      {
        label: "Cloud Infrastructure",
        value: "AWS EC2",
      },
      {
        label: "Key Techniques",
        value:
          "Data Normalization, Blocking, Candidate Generation, Threshold Optimization",
      },
    ],
  },
  {
    title: "Hackathon Participant",
    event: "First Hackathon – PathVision",

    summary:
      "Participated in my first hackathon by developing PathVision, an AI-powered navigation solution designed to improve mobility and independence for visually impaired individuals. The project combines object detection, depth estimation, predictive safety analysis, and voice-based guidance to identify obstacles and anticipate potential hazards, enabling safer and smarter navigation.",

    type: "win",
    category: "Hackathons",

    image: "/images/Achievements/Path Vision.jpg",

    sampleDetails: [
      {
        label: "Project",
        value: "PathVision – AI Navigation with Predictive Safety",
      },
      {
        label: "Event",
        value: "First Hackathon Participation",
      },
      {
        label: "Domain",
        value: "Artificial Intelligence & Computer Vision",
      },
      {
        label: "Technologies",
        value: "Object Detection, Depth Estimation, Voice Guidance",
      },
      {
        label: "Focus",
        value: "Assistive Technology & Predictive Safety",
      },
    ],
  },

  {
    title: "Project Presenter",
    event: "Vishwanova Hackathon – MIT World Peace University",

    summary:
      "Presented FastCare AI, an intelligent emergency hospital matching system designed to improve emergency healthcare response. The solution uses AI-driven decision-making to identify suitable hospitals based on factors such as ICU availability, specialist presence, and traffic conditions rather than relying solely on geographical distance. The project aims to reduce emergency response delays, improve hospital preparedness, and support faster medical assistance during critical situations.",

    type: "win",
    category: "Hackathons",

    image: "/images/Achievements/MIT.jpg",

    sampleDetails: [
      {
        label: "Project",
        value: "FastCare AI – Intelligent Emergency Hospital Matching System",
      },
      {
        label: "Event",
        value: "Vishwanova Hackathon",
      },
      {
        label: "Venue",
        value: "MIT World Peace University, Pune",
      },
      {
        label: "Domain",
        value: "AI, Healthcare Technology & Smart Routing",
      },
      {
        label: "Key Focus",
        value: "Emergency Hospital Matching & Intelligent Decision-Making",
      },
      {
        label: "Participation",
        value: "Project Presentation",
      },
    ],
  },

  {
    title: "24-Hour Hackathon Participant",
    event: "Kurukshetra Hackathon",

    summary:
      "Participated in the 24-hour Kurukshetra Hackathon organized by D. Y. Patil College of Engineering, Pimpri, Pune. Collaborated with teammates to conceptualize, design, and develop a full-stack application from the ground up within a limited timeframe. Applied practical software development skills, problem-solving techniques, and collaborative development practices while transforming an idea into a functional application.",

    type: "win",
    category: "Hackathons",

    image: "/images/Achievements/DYPatil.jpg",

    sampleDetails: [
      {
        label: "Event",
        value: "Kurukshetra Hackathon",
      },
      {
        label: "Duration",
        value: "24 Hours",
      },
      {
        label: "Organizer",
        value: "D. Y. Patil College of Engineering",
      },
      {
        label: "Location",
        value: "Pimpri, Pune",
      },
      {
        label: "Focus",
        value: "Full-Stack Development & Problem Solving",
      },
      {
        label: "Experience",
        value: "Collaborative Software Development",
      },
    ],
  },
  {
    title: "Case Study Round Qualifier",
    event: "TVS Credit E.P.I.C. 2026",

    summary:
      "Successfully qualified for the first round of TVS Credit E.P.I.C. 2026 and progressed to the Case Study Round. Collaborated with the team to analyze a real-world business challenge, apply critical thinking, develop an innovative solution, and present the proposed approach. Gained valuable experience in business problem-solving, strategic thinking, teamwork, and presenting practical solutions under competitive conditions.",

    type: "win",
    category: "Competitions",

    image: "/images/Achievements/TVS.jpg",

    sampleDetails: [
      {
        label: "Competition",
        value: "TVS Credit E.P.I.C. 2026",
      },
      {
        label: "Achievement",
        value: "Selected for Case Study Round",
      },
      {
        label: "Selection Stage",
        value: "Successfully Qualified 1st Round",
      },
      {
        label: "Next Stage",
        value: "Case Study Presentation",
      },
      {
        label: "Focus",
        value: "Business Problem Solving & Innovation",
      },
      {
        label: "Year",
        value: "2026",
      },
    ],
  },
  {
    title: "Data Structures & Algorithms in Java",
    event: "Apna College DSA Certification",

    summary:
      "Successfully completed the Data Structures and Algorithms (DSA) course in Java offered by Apna College. Gained a strong foundation in problem-solving, algorithm design, and efficient data structures through practical coding exercises. Covered essential concepts including arrays, strings, recursion, searching, sorting, linked lists, stacks, queues, trees, graphs, and dynamic programming, strengthening analytical thinking and programming skills.",

    type: "certification",
    category: "Certifications",

    image: "/images/Achievements/apna-college-dsa-java.png",

    sampleDetails: [
      {
        label: "Certification",
        value: "Data Structures & Algorithms in Java",
      },
      {
        label: "Platform",
        value: "Apna College",
      },
      {
        label: "Programming Language",
        value: "Java",
      },
      {
        label: "Skills Covered",
        value: "Data Structures, Algorithms, Problem Solving",
      },
      {
        label: "Core Concepts",
        value:
          "Arrays, Recursion, Linked Lists, Trees, Graphs, Dynamic Programming",
      },
      {
        label: "Status",
        value: "Successfully Completed",
      },
    ],
  },
  {
    title: "Complete Python 2025 Bootcamp",
    event: "Udemy Certification",

    summary:
      "Successfully completed the Complete 2025 Python Bootcamp: Learn Python from Scratch on Udemy. Gained foundational knowledge of Python programming through structured learning and practical exercises, strengthening programming fundamentals, logical thinking, and problem-solving skills.",

    type: "certification",
    category: "Certifications",

    image: "/images/Achievements/udemy-python-certificate.png",

    sampleDetails: [
      {
        label: "Certification",
        value: "Complete 2025 Python Bootcamp",
      },
      {
        label: "Platform",
        value: "Udemy",
      },
      {
        label: "Instructor",
        value: "Haris Ali Khan",
      },
      {
        label: "Duration",
        value: "12.5 Hours",
      },
      {
        label: "Completed",
        value: "June 26, 2025",
      },
      {
        label: "Programming Language",
        value: "Python",
      },
      {
        label: "Status",
        value: "Successfully Completed",
      },
    ],
  },
];
