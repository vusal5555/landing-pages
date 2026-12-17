import type { IconName } from "@/components/portfolio/Icon";

export const consulting = {
  positioning: "Applied AI Engineering & Consulting",
  description: "Novra AI helps AI agencies and B2B SaaS companies build production-ready AI agents, RAG systems, intelligent workflows and reliable AI solutions through custom development and fractional engineering partnerships.",
  markets: ["United States", "United Kingdom", "Europe"],
} as const;

export const audiences = [
  {
    title: "AI & Software Agencies",
    icon: "layers",
    description: "Expand your technical delivery capacity without the overhead of hiring full-time AI engineers.",
    benefits: ["White-label AI development", "Client project delivery", "AI system architecture and integrations", "Ongoing engineering support", "AI evaluation and reliability improvements"],
  },
  {
    title: "B2B SaaS & Technology Companies",
    icon: "layout",
    description: "Build reliable AI-powered features and improve existing products with an experienced engineering partner.",
    benefits: ["Custom AI agents", "Intelligent product features", "RAG and knowledge retrieval systems", "Backend and API integrations", "AI performance optimization"],
  },
] as const satisfies readonly { title: string; icon: IconName; description: string; benefits: readonly string[] }[];

export const services = [
  ["AI Agent Development", "Custom AI agents that handle complex workflows, intelligent routing, structured data extraction and business processes.", "route"],
  ["RAG & Knowledge Systems", "AI-powered knowledge assistants, document processing, semantic search, vector databases and verifiable source citations.", "layers"],
  ["Intelligent Workflow Automation", "Automation of repetitive and complex business processes through AI-powered workflows and system integrations.", "activity"],
  ["AI Evaluation & Reliability", "Automated evaluation pipelines, accuracy measurement, hallucination mitigation and continuous performance improvements.", "shield"],
  ["Backend & AI Integrations", "Reliable APIs, database integrations, AI infrastructure and integration with existing software systems.", "code"],
  ["Fractional AI Engineering", "Ongoing technical expertise, AI development, architecture guidance and engineering support without requiring a full-time hire.", "message"],
] as const satisfies readonly (readonly [string, string, IconName])[];

type CaseStudy = {
  title: string;
  industry: string;
  icon: IconName;
  challenge: string;
  solution: string;
  agents?: readonly string[];
  contributions: readonly string[];
  value?: string;
  results?: readonly { scope: string; detail: string }[];
  tags: readonly string[];
};

export const caseStudies: readonly CaseStudy[] = [
  {
    title: "AI-Powered Compliance Knowledge Assistant",
    industry: "Compliance & Professional Services",
    icon: "file",
    challenge: "A German compliance team needed a more efficient way to retrieve and verify information contained across numerous internal documents.",
    solution: "Developed a retrieval-augmented generation (RAG) application through an AI software agency.",
    contributions: [
      "Processed over 60 PDF documents and additional document formats.",
      "Implemented document chunking and embedding pipelines.",
      "Developed semantic retrieval and LLM-powered question answering.",
      "Implemented source citations for generated answers.",
      "Made citations clickable so users could jump to the relevant portions of the original documents.",
      "Enabled independent verification of AI-generated information.",
    ],
    value: "Improved access to internal knowledge while enabling compliance professionals to verify answers against original documentation.",
    tags: ["RAG", "LLMs", "Document Processing", "Vector Databases", "Semantic Search"],
  },
  {
    title: "Multi-Agent AI Reservation System",
    industry: "Hospitality SaaS",
    icon: "route",
    challenge: "A commercial hospitality SaaS platform needed to classify incoming reservation emails and extract complex booking information into structured formats.",
    solution: "Developed four specialized AI agents for classification and extraction.",
    agents: ["Intent Recognition Agent", "Room Booking Agent", "Meeting Room Agent", "Special Rate Agent"],
    contributions: [
      "Intelligent email classification and workflow routing.",
      "Structured JSON extraction.",
      "Complex hotel-specific business logic.",
      "Automated evaluation pipelines.",
      "Precision, recall and F1 measurement.",
      "AWS Bedrock integration to support data protection requirements.",
    ],
    results: [
      { scope: "Broader SaaS platform scale", detail: "The platform serves over 500 hotels and processes approximately 15,000 emails daily. These are platform-wide figures, not individual agent results." },
      { scope: "Special Rate Agent evaluation", detail: "20 correct predictions out of 21 samples (95.2%) on a historical evaluation set. This does not measure wider agent or platform accuracy." },
    ],
    tags: ["AI Agents", "AWS Bedrock", "Structured Outputs", "LLM Evaluations", "Workflow Automation"],
  },
  {
    title: "AI Customer Support & Knowledge Synchronization",
    industry: "Hospitality SaaS",
    icon: "database",
    challenge: "An AI customer support system needed to retrieve relevant hotel information while keeping its knowledge base synchronized with changing business data.",
    solution: "Developed AI-powered FAQ retrieval and response generation with automated knowledge synchronization.",
    contributions: [
      "Transformed existing FAQ database records into vector embeddings.",
      "Implemented semantic knowledge retrieval.",
      "Developed an automated synchronization script triggered by source database updates.",
      "Enabled automatic knowledge base updates without requiring manual reindexing.",
      "Integrated AWS Bedrock to support data protection requirements.",
      "Supported enquiries about hotel services, policies and reservations.",
    ],
    value: "Designed the retrieval architecture to stay aligned with changing business information and reduce manual synchronization requirements.",
    tags: ["RAG", "AWS Bedrock", "Vector Databases", "AI Customer Support", "Database Synchronization"],
  },
];

type Engagement = {
  title: string;
  price: string;
  period?: string;
  billing: string;
  features: readonly string[];
  scope?: string;
  cta: string;
};

export const engagements: readonly Engagement[] = [
  {
    title: "AI Opportunity & Technical Audit",
    price: "$750–$1,500",
    billing: "One-time fixed fee",
    features: [
      "Business workflow analysis",
      "AI opportunity identification",
      "Technical feasibility assessment",
      "Architecture recommendations",
      "Estimated implementation costs and potential ROI",
      "Prioritized implementation roadmap",
    ],
    cta: "Book an AI Consultation",
  },
  {
    title: "Custom AI Solution",
    price: "$3,000–$10,000+",
    billing: "Fixed-scope project",
    features: [
      "Custom AI agent development",
      "RAG applications",
      "Intelligent workflow automation",
      "Backend and API integrations",
      "Automated evaluations and testing",
      "Deployment and technical documentation",
    ],
    cta: "Discuss Your Project",
  },
  {
    title: "Fractional AI Engineering Partner",
    price: "$3,000–$5,000",
    period: "/month",
    billing: "Monthly partnership",
    features: [
      "Ongoing AI engineering and development",
      "Technical architecture guidance",
      "New features and integrations",
      "AI evaluation and performance optimization",
      "Maintenance and troubleshooting",
      "Regular progress updates",
      "White-label engineering support when required",
    ],
    scope: "All work is performed within agreed scope, priorities and engineering capacity.",
    cta: "Become a Partner",
  },
];

export const projectTypes = [...engagements.map(({ title }) => title), "Other / not sure yet"];
export const budgets = ["Not yet defined", "Under $1,500", "$1,500–$2,999", "$3,000–$5,000", "$5,001–$10,000", "Over $10,000"];
