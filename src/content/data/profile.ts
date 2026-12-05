export const siteConfig = {
  name: "Sumeet Singh",
  role: "Senior Software Engineer",
  headline:
    "Building scalable backend systems, distributed platforms, and AI-powered enterprise applications.",
  supportingDescription:
    "Senior Software Engineer with 5+ years of experience building production-grade backend systems, cloud-native applications, distributed architectures, real-time communication platforms, and AI-powered enterprise solutions.",
  email: "ssumeet389@gmail.com",
  github: "https://github.com/thecaspian007",
  githubProfileRepo: "https://github.com/thecaspian007/thecaspian007",
  linkedin: "https://www.linkedin.com/in/sumeet-singh-724839133/",
  resumePath: "/resume/Sumeet_Singh_CV.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sumeetsingh.dev",
  seoTitle: "Sumeet Singh | Senior Software Engineer",
  seoDescription:
    "Portfolio of Sumeet Singh, Senior Software Engineer specializing in backend engineering, distributed systems, Java, Spring Boot, cloud-native applications, and applied AI.",
  highlightTechnologies: [
    "Java",
    "Spring Boot",
    "Python",
    "Elixir",
    "AWS",
    "Kubernetes",
    "Distributed Systems",
    "LLMs and RAG",
  ],
};

export interface SnapshotMetric {
  value: string;
  label: string;
  scope: string;
  context: string;
}

export const professionalSnapshot: SnapshotMetric[] = [
  {
    value: "5+ yrs",
    label: "Backend & Distributed Systems",
    scope: "Experience",
    context: "Production engineering across IDfy (2021–2024) and SiftHub (2024–Present).",
  },
  {
    value: "100K+",
    label: "Daily Real-Time Calls",
    scope: "Platform Scale",
    context: "Supported on IDfy's WebRTC & Janus Video KYC infrastructure.",
  },
  {
    value: "7K+",
    label: "Concurrent Video Sessions",
    scope: "Platform Scale",
    context: "Peak concurrent real-time sessions supported across enterprise KYC workloads.",
  },
  {
    value: "2K → 25K",
    label: "Daily Review Capacity",
    scope: "Team & Engineering Impact",
    context: "12.5× operational throughput expansion for Video KYC review workflows.",
  },
  {
    value: "2d → <10m",
    label: "Review Turnaround Time",
    scope: "Operational Impact",
    context: "Reduced end-to-end KYC review latency from ~2 days to under 10 minutes.",
  },
  {
    value: "30+",
    label: "Enterprise Customers",
    scope: "Platform Reach",
    context: "Supported on SiftHub's multi-tenant AI SaaS platform.",
  },
  {
    value: "15+",
    label: "SaaS Integrations",
    scope: "Ecosystem",
    context: "Enterprise connectors including Salesforce, Gong, Zoom, Notion, Confluence, Outlook, and SharePoint.",
  },
];

export const educationInfo = {
  institution: "BITS Pilani, Pilani Campus",
  duration: "August 2016 – June 2021",
  program: "Five-year full-time Integrated Dual Degree Program",
  degrees: ["M.Sc. Mathematics (Hons.)", "B.E. Chemical Engineering (Hons.)"],
  notes:
    "Completed the five-year integrated dual-degree curriculum combining rigorous quantitative foundations in mathematics with chemical engineering systems modeling.",
};

export const engineeringPhilosophy = [
  {
    title: "Simplicity over unnecessary complexity",
    description:
      "Prefer boring, debuggable architectures—clear service boundaries, explicit contracts, and minimal moving parts—until scale or product constraints genuinely demand more.",
  },
  {
    title: "Designing for failure",
    description:
      "Networks partition, downstream SaaS APIs rate-limit, and queues redeliver messages. Idempotency, bounded retries, timeouts, and graceful degradation are baseline design requirements.",
  },
  {
    title: "Scalability with maintainability",
    description:
      "Throughput gains only hold if the team can evolve the codebase safely. Optimize hot paths and data models while keeping operational complexity within the team's bandwidth.",
  },
  {
    title: "Observability as a first-class concern",
    description:
      "Structured logs, correlation IDs, queue depth metrics, and latency distributions should ship with every feature—production debugging should rely on telemetry, not guesswork.",
  },
  {
    title: "Clear ownership",
    description:
      "Own services end-to-end from API and schema design through deployment, alerting, and incident post-mortems, with honest clarity about what worked and what did not.",
  },
  {
    title: "Pragmatic engineering decisions",
    description:
      "Balance correctness, delivery speed, and operational cost by documenting trade-offs explicitly rather than chasing architectural trends.",
  },
  {
    title: "Continuous learning",
    description:
      "Stay grounded in distributed systems fundamentals while thoughtfully applying emerging capabilities like LLMs, RAG pipelines, and agentic workflows where they solve real problems.",
  },
];

