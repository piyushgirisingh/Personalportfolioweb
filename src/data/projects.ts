type Project = {
  id: string;
  title: string;
  summary: string;
  contribution: string;
  technologies: string[];
  link: { url: string; kind: "github" | "live" };
};

export const projects: Project[] = [
  {
    id: "mood2food",
    title: "Mood2Food",
    summary:
      "A full-stack application that helps users recognize emotional eating patterns through mood and food logs, AI-powered analysis, and personalized feedback.",
    contribution:
      "Built secure REST APIs with JWT authentication and rate limiting. Tested the model on 150+ user logs with 95% classification accuracy and a two-second average API response time.",
    technologies: ["React", "Spring Boot", "Python", "OpenAI API", "AWS RDS"],
    link: {
      url: "https://github.com/piyushgirisingh/Mood2Food",
      kind: "github",
    },
  },
  {
    id: "syllable",
    title: "Syllable",
    summary:
      "Turns syllabus PDFs into an organized calendar of assignments, exams, and deadlines, with AI-generated audio summaries to make course planning easier.",
    contribution:
      "Built PDF-processing APIs with Gemini and ElevenLabs text-to-speech. Achieved 90% extraction accuracy and added calendar exports that reduced manual deadline tracking by 80%.",
    technologies: ["Next.js", "TypeScript", "Google Gemini", "ElevenLabs API"],
    link: { url: "https://syllabus-sync-drab.vercel.app/upload", kind: "live" },
  },
  {
    id: "mavpark",
    title: "MavPark",
    summary:
      "A near-real-time smart parking system for UTA students, combining camera-based vehicle detection with a React map of 247 calibrated parking spaces.",
    contribution:
      "Served as Product Owner for a six-member senior design team. Managed the backlog and sprint priorities, and coordinated frontend, computer vision, deployment, and integration work for a portable Raspberry Pi prototype.",
    technologies: [
      "React",
      "Python",
      "OpenCV",
      "YOLO",
      "Raspberry Pi",
      "WebSockets",
    ],
    link: { url: "https://github.com/axp8948/MavPark", kind: "github" },
  },
  {
    id: "whitecoatai",
    title: "WhiteCoatAI",
    summary:
      "A prototype that turns medical documents into plain-language summaries, charts, and a chat interface for exploring uploaded reports.",
    contribution:
      "Built with Streamlit and Google Gemini to process PDF and TXT files, visualize lab results, and answer questions about documents. MongoDB supports a searchable report history.",
    technologies: ["Python", "Streamlit", "Google Gemini", "MongoDB"],
    link: {
      url: "https://github.com/piyushgirisingh/whiteCoatAI/tree/main",
      kind: "github",
    },
  },
];
