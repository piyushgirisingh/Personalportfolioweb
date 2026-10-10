export type ExperienceEntry = {
  id: string;
  title: string;
  organization: string;
  companyDetail?: string;
  location: string;
  period: string;
  current?: boolean;
  note?: string;
  highlights: string[];
  skills: string[];
  // One photo per experience. Set its public URL and descriptive alt text here.
  photo: { src: string; alt: string; width: number; height: number } | null;
};

// Most recent experience first.
export const experiences: ExperienceEntry[] = [
  {
    id: "xome",
    title: "QA & Automation Engineer",
    organization: "Xome",
    companyDetail: "Part of Rocket Companies",
    location: "Lewisville, Texas",
    period: "Summer 2026 – Present",
    current: true,
    highlights: [
      "Created reusable Postman collections for application API testing and automated their execution with Newman.",
      "Developed Playwright tests that reproduce user workflows to verify application features.",
      "Managed a dedicated QA stage in the CI/CD pipeline, running browser tests, API checks, and integration tests before releases.",
      "Collaborated with developers to investigate issues, communicate testing progress, and validate changes across multiple enterprise projects.",
    ],
    skills: ["Postman", "Newman", "Playwright", "Azure DevOps", "CI/CD", "Git"],
    photo: {
      src: "/experience/xome.jpeg",
      alt: "Group photo in front of the orange Xome logo at the office",
      width: 2048,
      height: 1535,
    },
  },
  {
    id: "ourcs",
    title: "Undergraduate Researcher",
    organization: "OURCS@DFW",
    location: "Arlington, Texas",
    period: "March 2024 – April 2024",
    highlights: [
      "Investigated text summarization robustness by applying adversarial attacks and evaluating their impact with Hugging Face and ROUGE scores.",
      "Explored AI security vulnerabilities and model evaluation techniques to assess reliability and performance.",
      "Recommended prompt improvements after observing a 10–15% drop in ROUGE recall on adversarial samples.",
    ],
    skills: ["Hugging Face", "ROUGE", "Model Evaluation", "AI Security"],
    photo: {
      src: "/experience/research.jpeg",
      alt: "OURCS@DFW research group holding a certificate in front of the UTA Computer Science and Engineering backdrop",
      width: 2048,
      height: 1536,
    },
  },
  {
    id: "irving",
    title: "Data Analytics Intern",
    organization: "City of Irving",
    location: "Irving, Texas",
    period: "September 2023 – December 2023",
    highlights: [
      "Contributed to a smart redevelopment plan for Irving Mall, a retail property spanning more than one million square feet.",
      "Proposed smart parking sensors, interactive kiosks, occupancy monitoring, and IoT-based footfall analytics to improve the visitor experience.",
      "Collaborated with a four-member Agile team using Trello, Power BI, and benchmarks from comparable smart-city installations.",
    ],
    skills: ["Power BI", "Trello", "IoT", "Data Analytics", "Agile"],
    photo: {
      src: "/experience/irving.jpeg",
      alt: "Group photo in front of the City of Irving, Texas display",
      width: 1152,
      height: 1536,
    },
  },
];
