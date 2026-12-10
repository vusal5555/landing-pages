export const profile = {
  name: "Vusal Novruzov",
  email: "vusal@novraai.dev",
  linkedin: "https://www.linkedin.com/in/vusal-novruzovv/",
  youtube: "https://www.youtube.com/@VusalNovruzov55",
} as const;

export const categories = ["AI Agents", "RAG Systems", "Automation", "Generative AI", "Full-Stack Applications"] as const;
export type Category = (typeof categories)[number];
export type DemoId = "reservation" | "meeting" | "intent" | "faq" | "rag" | "structured";
export type ProjectIcon = "mail" | "calendar" | "route" | "message" | "tag" | "layers" | "file" | "search" | "layout" | "activity" | "image" | "video" | "pen" | "database";

export type Project = {
  id: string;
  title: string;
  categories: readonly Category[];
  icon: ProjectIcon;
  description: string;
  problem?: string;
  solution?: string;
  capabilities?: readonly string[];
  stack?: readonly string[];
  demo?: DemoId | "dashboard";
  status?: string;
  evaluation?: { correct: number; total: number };
};

export const projects: readonly Project[] = [
  {
    id: "hotel-booking", title: "Hotel Room Booking Agent", categories: ["AI Agents", "Automation"], icon: "mail", demo: "reservation",
    description: "Turns unstructured guest emails into validated, structured reservation requests.",
    problem: "Room requests arrive in free text, often with several rooms, different stay dates, and guest counts scattered across the message.",
    solution: "Extract each stay independently, reason over context, and validate the shape of the result before passing it downstream.",
    capabilities: ["Arrival and departure dates", "Adult and child counts", "Room type identification", "Multiple rooms and reservation periods", "Contextual reasoning", "Structured output validation", "AI evaluation pipelines"],
  },
  {
    id: "meeting-room", title: "Meeting Room Reservation Agent", categories: ["AI Agents", "Automation"], icon: "calendar", demo: "meeting",
    description: "Converts complex meeting and event enquiries into structured requirements.",
    problem: "Meeting enquiries combine event dates, headcounts, room layouts, and equipment in a single message.",
    solution: "Interpret the enquiry in context and convert its requirements into fields that a reservation workflow can use.",
    capabilities: ["Natural language understanding", "Event requirement extraction", "Contextual processing", "Structured data generation", "Business workflow automation"],
  },
  {
    id: "intent-recognition", title: "Intent Recognition Agent", categories: ["AI Agents", "Automation"], icon: "route", demo: "intent",
    description: "Classifies incoming customer emails and routes them into the right workflow.",
    problem: "A shared inbox is a poor routing layer when booking requests, FAQs, and event enquiries all look like ordinary emails.",
    solution: "Classify each message in context and use the intent to select a downstream handler. The same pattern can coordinate multiple specialized agents.",
    capabilities: ["Intent classification", "Email categorization", "Context-aware decisions", "Workflow routing", "Multi-agent orchestration concepts"],
  },
  {
    id: "faq-agent", title: "FAQ Agent", categories: ["AI Agents", "Generative AI", "Automation"], icon: "message", demo: "faq",
    description: "Answers common customer questions using available business information.",
    problem: "Support teams repeatedly answer questions whose answers are already available in business reference material.",
    solution: "Interpret customer questions in context and use the available business information to produce a relevant answer.",
    capabilities: ["Question understanding", "Context-aware responses", "Business knowledge integration", "Customer support automation"],
  },
  {
    id: "special-rate", title: "Special Rate Agent", categories: ["AI Agents", "Automation"], icon: "tag",
    description: "Identifies special hotel rate enquiries and extracts the information required by business rules.",
    problem: "Special-rate enquiries can look like ordinary booking requests unless the system understands the business-specific wording and rules.",
    solution: "Identify the enquiry type, extract relevant details, and evaluate predictions against labeled examples.",
    capabilities: ["Business-specific reasoning", "Structured information extraction", "Complex business rules", "Evaluation-driven development"],
    evaluation: { correct: 20, total: 21 },
  },
  {
    id: "heydata", title: "HeyData — RAG Knowledge Assistant", categories: ["RAG Systems", "Generative AI"], icon: "layers", demo: "rag",
    description: "A document-grounded knowledge assistant for GDPR and ISO-related material.",
    problem: "Answers are often spread across long documents, making it hard to find the passages that support a response.",
    solution: "Ingest and chunk documents, embed them into a FAISS index, retrieve relevant passages with semantic search, and generate an answer from that context via Ollama.",
    capabilities: ["Document ingestion and chunking", "Vector embeddings", "FAISS vector search", "Context retrieval", "Ollama integration", "Context-grounded answers"],
    stack: ["FAISS", "Ollama"],
  },
  {
    id: "legal-rag", title: "Legal RAG Assistant", categories: ["RAG Systems", "Generative AI"], icon: "file",
    description: "A document research and question-answering system for legal material.",
    problem: "Relevant legal passages may be difficult to locate by keyword when a researcher phrases the question differently from the source.",
    solution: "Retrieve semantically relevant material and use it as context to generate a grounded answer.",
    capabilities: ["Document retrieval", "Semantic search", "Contextual reasoning", "Grounded answer generation"],
  },
  {
    id: "compliance-research", title: "Compliance Research Agent", categories: ["AI Agents", "Automation"], icon: "search",
    description: "Helps organize and process information for compliance research.",
    problem: "Compliance research requires reviewing multiple documents and organizing findings into a usable format.",
    solution: "Automate parts of document analysis and produce structured research outputs for downstream review.",
    capabilities: ["Research automation", "Information organization", "Document analysis", "Structured outputs"],
  },
  {
    id: "hotel-enquiry", title: "Hotel Enquiry Automation Platform", categories: ["AI Agents", "Automation", "Full-Stack Applications"], icon: "layout", demo: "dashboard", status: "Active development",
    description: "An independent SaaS platform connecting hotel email inboxes with AI-powered reservation processing.",
    problem: "Hotels need a way to turn incoming email into reviewable reservation records without reprocessing messages or mixing organizations’ data.",
    solution: "Connect Gmail, prevent duplicate processing, extract reservation data, and give staff an organization-scoped dashboard with an approval workflow.",
    capabilities: ["Gmail OAuth", "Automated email processing", "Structured reservation extraction", "Duplicate email prevention", "Multi-tenant architecture", "Hotel management dashboard", "Authentication and organization management", "Reservation approvals", "Automated testing"],
    stack: ["FastAPI", "Python", "PostgreSQL", "Next.js", "Clerk", "Docker", "Pydantic", "LLM APIs"],
  },
  { id: "exactfit", title: "ExactFit AI", categories: [], icon: "activity", description: "AI-powered signals and scoring." },
  { id: "image-editing", title: "AI Image Editing Application", categories: [], icon: "image", description: "An application for AI-assisted image editing." },
  { id: "short-form-video", title: "AI Short-Form Video Generator", categories: ["Generative AI"], icon: "video", description: "An AI application for generating short-form video." },
  { id: "blog-generator", title: "AI Blog Post Generator", categories: ["Generative AI"], icon: "pen", description: "An AI application for generating blog posts." },
  { id: "bitcoin-crm", title: "CRM Platform for Bitcoin Traders", categories: [], icon: "database", description: "A customer relationship management platform for Bitcoin traders." },
];

export const skills = {
  "AI Engineering": [
    ["OpenAI", "openai"], ["Anthropic", "anthropic"], ["Gemini", "googlegemini"], ["Groq", null],
    ["LangChain", "langchain"], ["LangGraph", "langgraph"], ["LlamaIndex", null], ["Ollama", "ollama"],
    ["RAG", null], ["AI agents", null], ["Structured outputs", null], ["Prompt engineering", null], ["AI evaluations", null],
  ],
  "Backend Engineering": [["Python", "python"], ["FastAPI", "fastapi"], ["Node.js", "nodedotjs"], ["NestJS", "nestjs"], ["Laravel", "laravel"]],
  "Frontend Engineering": [["React", "react"], ["Next.js", "nextdotjs"], ["Vue.js", "vuedotjs"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwindcss"]],
  "Databases and Retrieval": [["PostgreSQL", "postgresql"], ["MySQL", "mysql"], ["MongoDB", "mongodb"], ["FAISS", null], ["pgvector", null]],
  "Infrastructure and Deployment": [["Docker", "docker"], ["AWS", "amazonwebservices"], ["Google Kubernetes Engine", "kubernetes"], ["Azure Kubernetes Service", "kubernetes"], ["Vercel", "vercel"], ["Render", "render"], ["DigitalOcean", "digitalocean"], ["Cloudflare", "cloudflare"]],
} as const;

export const process = [
  ["Understand the business problem", "Map the current workflow, who owns each step, and where errors or delays are expensive."],
  ["Define requirements and success metrics", "Agree on what a correct result looks like, which failure modes matter, and how to measure improvement."],
  ["Design the system architecture", "Choose data boundaries, schemas, retrieval paths, and human review points before connecting a model."],
  ["Build the AI workflow", "Implement extraction, retrieval or classification as explicit stages with testable inputs and outputs."],
  ["Implement validation and evaluations", "Validate output contracts and use representative examples to measure performance and catch regressions."],
  ["Integrate into existing applications", "Connect the workflow to the inboxes, APIs, dashboards, and approval queues people already use."],
  ["Deploy, monitor and optimize", "Track errors and edge cases in production, then use that evidence to guide improvements."],
] as const;

export const services = [
  ["Custom AI Agent Development", "Turn unstructured requests into validated data, decisions, or handoffs your team can act on.", "route"],
  ["RAG and Knowledge Management Systems", "Make your documents searchable in natural language and give users the source context behind each answer.", "layers"],
  ["Business Process Automation", "Reduce repetitive triage, data entry, and follow-up while keeping people in control of exceptions.", "activity"],
  ["AI Integration and Implementation", "Add AI to the software your team already uses, with practical data boundaries and workflows.", "layout"],
  ["LLM Evaluation and Optimization", "Measure failure modes with labeled examples and make prompt or model changes with evidence.", "search"],
  ["Full-Stack Software Development", "Build the APIs, data models, and user interfaces needed to turn a prototype into usable software.", "database"],
  ["AI SaaS Development", "Build an AI product with authentication, organization boundaries, and workflows users can run themselves.", "calendar"],
  ["Engineering Partnerships for Software Agencies", "Bring AI implementation and evaluation expertise into your delivery team for client projects.", "message"],
] as const;

export const projectTypes = [...services.map(([name]) => name), "Other / not sure yet"];
export const budgets = ["Not yet defined", "Under $5,000", "$5,000–$15,000", "$15,000–$30,000", "$30,000+"];
