/* ==============================================================================
   RoleCraft AI - Normalized Mock Jobs Database (Firestore Schema compliant)
   ============================================================================== */

export const INITIAL_NORMALIZED_JOBS = [
  {
    id: "job_stripe_staff_fullstack",
    title: "Senior / Staff Full-Stack Engineer",
    company: "Stripe",
    logoText: "S",
    logoColor: "#635BFF",
    location: "San Francisco, CA / Remote",
    isRemote: true,
    jobType: "Full-time",
    experienceLevel: "Senior",
    salary: "$185,000 - $240,000 + Equity",
    source: "remoteok",
    sourceUrl: "https://remoteok.com",
    postedAt: "2026-08-22T14:30:00Z",
    description: `Stripe is looking for a Senior / Staff Full-Stack Engineer to build reliable financial infrastructure used by millions of internet businesses. You will design, scale, and optimize full-stack applications with React, TypeScript, Node.js, GraphQL, and distributed backend services.`,
    requirements: [
      "5+ years building scalable web applications with React, TypeScript, and modern JS/TS ecosystem.",
      "Strong backend experience with Node.js, Go, or Java, building high-throughput REST and GraphQL APIs.",
      "Experience with relational databases (PostgreSQL, MySQL) and caching layers (Redis).",
      "Hands-on expertise with AWS or GCP Cloud infrastructure, Docker, CI/CD pipelines, and microservices.",
      "Track record of writing clean, thoroughly tested code (Jest, Cypress) and leading architectural decisions."
    ],
    extractedSkills: ["React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "AWS", "Docker", "REST API", "System Design"],
    atsKeywords: ["React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "AWS", "CI/CD", "Docker", "Microservices", "System Design", "Agile", "REST", "Redis"]
  },
  {
    id: "job_google_ai_ml_engineer",
    title: "Staff AI / ML Solutions Engineer",
    company: "Google Cloud",
    logoText: "G",
    logoColor: "#4285F4",
    location: "Mountain View, CA / Hybrid",
    isRemote: false,
    jobType: "Full-time",
    experienceLevel: "Staff",
    salary: "$210,000 - $285,000 + Bonus + Equity",
    source: "linkedin",
    sourceUrl: "https://linkedin.com",
    postedAt: "2026-08-23T09:15:00Z",
    description: `Join Google Cloud Vertex AI team to design and deploy generative AI applications, LLM fine-tuning pipelines, and RAG architectures at enterprise scale.`,
    requirements: [
      "6+ years experience in Applied Machine Learning, NLP, and Deep Learning.",
      "Deep expertise with Python, PyTorch, TensorFlow, LangChain, LlamaIndex, and Vector DBs (Pinecone, Chroma, Vertex Search).",
      "Proven experience building and optimizing Retrieval-Augmented Generation (RAG) and LLM agentic workflows.",
      "Strong background in GCP (Vertex AI, Cloud Run, BigQuery, GKE).",
      "Strong communication skills for presenting architectures to enterprise technical stakeholders."
    ],
    extractedSkills: ["Python", "PyTorch", "Vertex AI", "LangChain", "RAG", "LLM", "GCP", "Vector DB", "Docker"],
    atsKeywords: ["Python", "PyTorch", "Vertex AI", "RAG", "LLM", "LangChain", "Prompt Engineering", "GCP", "Docker", "Machine Learning", "NLP", "BigQuery"]
  },
  {
    id: "job_spotify_lead_frontend",
    title: "Lead Frontend Engineer - Web Player",
    company: "Spotify",
    logoText: "Sp",
    logoColor: "#1DB954",
    location: "Stockholm / London / Remote",
    isRemote: true,
    jobType: "Full-time",
    experienceLevel: "Lead",
    salary: "€110,000 - €145,000 + Equity",
    source: "arbeitnow",
    sourceUrl: "https://arbeitnow.com",
    postedAt: "2026-08-21T18:00:00Z",
    description: `Spotify's Web Player team is searching for a Lead Frontend Engineer to architect high-performance audio streaming web apps using Next.js, WebAssembly, and modern web audio APIs.`,
    requirements: [
      "7+ years experience in modern Frontend Engineering (React, Next.js, Web Audio API, TypeScript).",
      "Deep knowledge of Web Performance Optimization (Core Web Vitals, Bundle analysis, Memoization, WASM).",
      "Experience leading frontend design systems, state architecture (Zustand, Redux Toolkit), and accessibility (WCAG 2.1).",
      "Familiarity with CI/CD, Automated E2E testing with Playwright, and progressive web apps."
    ],
    extractedSkills: ["React", "Next.js", "TypeScript", "Performance", "WebAssembly", "Design Systems", "CSS3", "Playwright"],
    atsKeywords: ["React", "Next.js", "TypeScript", "Web Performance", "State Management", "Design Systems", "Playwright", "WCAG", "CI/CD", "Accessibility"]
  },
  {
    id: "job_datadog_devops_cloud",
    title: "Senior Cloud Platform & DevOps Engineer",
    company: "Datadog",
    logoText: "DD",
    logoColor: "#632CA6",
    location: "New York, NY / Remote",
    isRemote: true,
    jobType: "Full-time",
    experienceLevel: "Senior",
    salary: "$170,000 - $225,000",
    source: "indeed",
    sourceUrl: "https://indeed.com",
    postedAt: "2026-08-20T11:45:00Z",
    description: `Datadog is hiring a Senior Cloud Platform Engineer to manage multi-region Kubernetes clusters, Terraform infrastructure-as-code, and continuous deployment systems processing petabytes of telemetry data.`,
    requirements: [
      "5+ years managing production Kubernetes (EKS/GKE) and Linux infrastructure at scale.",
      "Expertise with Terraform, Helm, Ansible, and GitOps workflows (ArgoCD).",
      "Strong coding proficiency in Python or Go for infrastructure tooling and automation.",
      "Experience with Prometheus, Datadog monitoring, OpenTelemetry, and incident management."
    ],
    extractedSkills: ["Kubernetes", "Terraform", "AWS", "GCP", "Docker", "Python", "Go", "ArgoCD", "Prometheus", "CI/CD"],
    atsKeywords: ["Kubernetes", "Terraform", "AWS", "GCP", "Docker", "Python", "Go", "ArgoCD", "Prometheus", "GitOps", "Linux", "CI/CD"]
  },
  {
    id: "job_figma_product_manager",
    title: "Senior Technical Product Manager - AI Workflows",
    company: "Figma",
    logoText: "F",
    logoColor: "#F24E1E",
    location: "San Francisco, CA / Remote",
    isRemote: true,
    jobType: "Full-time",
    experienceLevel: "Senior",
    salary: "$190,000 - $250,000 + Equity",
    source: "glassdoor",
    sourceUrl: "https://glassdoor.com",
    postedAt: "2026-08-19T16:20:00Z",
    description: `Drive the roadmap for generative design and developer collaboration tools in Figma. Lead cross-functional teams of engineers, researchers, and designers to launch breakthrough AI features.`,
    requirements: [
      "4+ years as a Product Manager for developer, design, or AI products.",
      "Strong technical literacy: ability to evaluate AI model latency, API designs, and UX trade-offs.",
      "Data-driven mindset with proven mastery in metrics, A/B testing, user journey mapping, and SQL analytics.",
      "Exceptional written communication for PRDs, user stories, and executive presentations."
    ],
    extractedSkills: ["Product Strategy", "AI/LLM", "SQL", "A/B Testing", "Agile", "User Research", "PRD Writing"],
    atsKeywords: ["Product Management", "Roadmap", "Agile", "SQL", "A/B Testing", "AI Workflows", "User Stories", "PRD", "Cross-Functional Leadership"]
  },
  {
    id: "job_openai_backend_engineer",
    title: "Senior Backend Engineer - API & Infrastructure",
    company: "OpenAI",
    logoText: "OA",
    logoColor: "#10A37F",
    location: "San Francisco, CA / Hybrid",
    isRemote: false,
    jobType: "Full-time",
    experienceLevel: "Senior",
    salary: "$245,000 - $340,000 + Equity",
    source: "linkedin",
    sourceUrl: "https://linkedin.com",
    postedAt: "2026-08-23T11:00:00Z",
    description: `Scale high-reliability inference endpoints and developer APIs serving billions of tokens per day. Build distributed caching, rate-limiting, and billing pipelines.`,
    requirements: [
      "5+ years building highly reliable distributed systems in Python, Go, or Rust.",
      "Deep understanding of concurrency, streaming HTTP/2, WebSockets, and low-latency microservices.",
      "Expertise with Redis, Kafka, PostgreSQL, and Kubernetes.",
      "Passion for building bulletproof APIs that power next-generation AI products worldwide."
    ],
    extractedSkills: ["Python", "Go", "Rust", "Distributed Systems", "Kafka", "Redis", "PostgreSQL", "Kubernetes"],
    atsKeywords: ["Python", "Go", "Rust", "Distributed Systems", "High Availability", "Kafka", "Redis", "PostgreSQL", "Kubernetes", "Microservices", "REST API"]
  }
];
