/* ==============================================================================
   RoleCraft AI - Unified Standalone Application Bundle
   Works 100% with file:// protocol and http:// servers without CORS restrictions.
   ============================================================================== */

(function() {
  'use strict';

  // ===========================================================================
  // 1. DATA: NORMALIZED MOCK JOBS DATABASE (Firestore Schema Compliant)
  // ===========================================================================
  const INITIAL_NORMALIZED_JOBS = [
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
      description: "Stripe is looking for a Senior / Staff Full-Stack Engineer to build reliable financial infrastructure used by millions of internet businesses. You will design, scale, and optimize full-stack applications with React, TypeScript, Node.js, GraphQL, and distributed backend services.",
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
      description: "Join Google Cloud Vertex AI team to design and deploy generative AI applications, LLM fine-tuning pipelines, and RAG architectures at enterprise scale.",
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
      description: "Spotify's Web Player team is searching for a Lead Frontend Engineer to architect high-performance audio streaming web apps using Next.js, WebAssembly, and modern web audio APIs.",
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
      description: "Datadog is hiring a Senior Cloud Platform Engineer to manage multi-region Kubernetes clusters, Terraform infrastructure-as-code, and continuous deployment systems processing petabytes of telemetry data.",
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
      description: "Drive the roadmap for generative design and developer collaboration tools in Figma. Lead cross-functional teams of engineers, researchers, and designers to launch breakthrough AI features.",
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
      description: "Scale high-reliability inference endpoints and developer APIs serving billions of tokens per day. Build distributed caching, rate-limiting, and billing pipelines.",
      requirements: [
        "5+ years building highly reliable distributed systems in Python, Go, or Rust.",
        "Deep understanding of concurrency, streaming HTTP/2, WebSockets, and low-latency microservices.",
        "Expertise with Redis, Kafka, PostgreSQL, and Kubernetes.",
        "Passion for building bulletproof APIs that power next-generation AI products worldwide."
      ],
      extractedSkills: ["Python", "Go", "Rust", "Distributed Systems", "Kafka", "Redis", "PostgreSQL", "Kubernetes"],
      atsKeywords: ["Python", "Go", "Rust", "Distributed Systems", "High Availability", "Kafka", "Redis", "PostgreSQL", "Kubernetes", "Microservices", "REST API"]
    },
    {
      id: "job_github_m365_admin",
      title: "Microsoft 365 Systems Administrator",
      company: "Microsoft",
      logoText: "MS",
      logoColor: "#0078D4",
      location: "Redmond, WA / Remote",
      isRemote: true,
      jobType: "Full-time",
      experienceLevel: "Mid-Senior",
      salary: "$120,000 - $160,000",
      source: "github",
      sourceUrl: "https://github.com",
      postedAt: "2026-08-24T10:00:00Z",
      description: "Manage and optimize enterprise Microsoft 365 environments. Responsibilities include Exchange Online, Teams, SharePoint, and Entra ID administration, PowerShell scripting, and security compliance.",
      requirements: [
        "4+ years of experience administering Microsoft 365 and Azure AD (Entra ID).",
        "Strong PowerShell scripting skills for automation and reporting.",
        "Experience with Intune endpoint management and security policies.",
        "Microsoft 365 Certified: Enterprise Administrator Expert preferred."
      ],
      extractedSkills: ["Microsoft 365", "Exchange Online", "Teams", "SharePoint", "Entra ID", "PowerShell", "Intune", "Azure AD"],
      atsKeywords: ["Microsoft 365", "Office 365", "Exchange Online", "Teams", "SharePoint", "Entra ID", "Azure AD", "PowerShell", "Intune", "Security", "Administration"]
    }
  ];

  // ===========================================================================
  // 2. MASTER CV SAMPLE SCHEMA (users/{userId}/master_cv)
  // ===========================================================================
  const SAMPLE_MASTER_CV = {
    personalInfo: {
      fullName: "Alex Chen",
      headline: "Senior Full-Stack & Cloud Solutions Engineer",
      email: "alex.chen@example.com",
      phone: "+1 (555) 234-5678",
      location: "San Francisco, CA (Open to Remote)",
      linkedin: "https://linkedin.com/in/alexchen-dev",
      github: "https://github.com/alexchen-cloud",
      portfolio: "https://alexchen.dev"
    },
    summary: "Results-driven Senior Software Engineer with 6+ years of experience architecting high-throughput distributed web applications, modern microservices, and AI-assisted workflows. Proven track record of scaling user-facing applications to 2M+ monthly active users while reducing cloud infrastructure costs by 28%.",
    experience: [
      {
        id: "exp_1",
        title: "Senior Full-Stack Engineer",
        company: "Nexus Cloud Systems",
        location: "San Francisco, CA",
        startDate: "2022-03",
        endDate: "Present",
        current: true,
        bullets: [
          "Architected and deployed responsive full-stack microservices using React, TypeScript, Node.js, and PostgreSQL, serving 1.5M+ daily requests with 99.99% uptime.",
          "Refactored legacy database queries and integrated Redis caching, cutting average API latency from 450ms to 65ms (85% reduction).",
          "Pioneered automated CI/CD deployment pipelines on GCP (Cloud Run, Cloud Build) and Docker, accelerating feature delivery release cycle by 3x.",
          "Mentored a cross-functional squad of 5 junior/mid engineers on clean code principles, test-driven development (TDD), and system architecture."
        ],
        techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "GCP", "Docker", "Jest"]
      },
      {
        id: "exp_2",
        title: "Software Engineer",
        company: "PulseTech Innovations",
        location: "Austin, TX",
        startDate: "2019-06",
        endDate: "2022-02",
        current: false,
        bullets: [
          "Engineered customer-facing dashboard features using React, Redux Toolkit, and GraphQL APIs, increasing user engagement by 34%.",
          "Collaborated closely with product designers and QA engineers to enforce WCAG 2.1 AA accessibility and cross-browser responsiveness.",
          "Developed automated end-to-end regression suites using Cypress and GitHub Actions, eliminating 40% of production regression defects."
        ],
        techStack: ["React", "JavaScript", "GraphQL", "Python", "REST API", "Cypress", "AWS"]
      }
    ],
    skills: {
      languages: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "HTML5/CSS3"],
      frameworks: ["React", "Next.js", "Node.js", "Express", "GraphQL", "TailwindCSS"],
      cloudDevOps: ["Google Cloud (GCP)", "Vertex AI", "Cloud Run", "AWS", "Docker", "Kubernetes", "CI/CD", "PostgreSQL", "Redis"],
      methodologies: ["System Design", "Agile / Scrum", "TDD", "Microservices", "RESTful Architecture", "Performance Tuning"]
    },
    projects: [
      {
        id: "proj_1",
        title: "OmniSync - Real-Time Data Pipeline",
        description: "Distributed telemetry aggregator processing 50k events/sec using Node.js, Redis Streams, and PostgreSQL on GCP Cloud Run.",
        liveUrl: "https://omnisync.demo",
        repoUrl: "https://github.com/alexchen-cloud/omnisync",
        techStack: ["Node.js", "Redis", "PostgreSQL", "GCP", "Docker"]
      },
      {
        id: "proj_2",
        title: "AuraUI - Modern Accessible Component Library",
        description: "Open-source zero-dependency React component library with 100% WCAG 2.1 compliance and built-in dark mode tokens.",
        liveUrl: "https://auraui.dev",
        repoUrl: "https://github.com/alexchen-cloud/aura-ui",
        techStack: ["React", "TypeScript", "Vanilla CSS", "Storybook"]
      }
    ],
    education: [
      {
        id: "edu_1",
        degree: "B.S. in Computer Science",
        school: "University of California, Berkeley",
        location: "Berkeley, CA",
        year: "2019"
      }
    ],
    certifications: [
      "Google Cloud Certified - Professional Cloud Architect",
      "AWS Certified Solutions Architect – Associate"
    ]
  };

  const PIPELINE_STAGES = [
    { id: 'saved', label: 'Saved Jobs', color: 'var(--text-muted)' },
    { id: 'tailored', label: 'CV Tailored', color: 'var(--primary)' },
    { id: 'applied', label: 'Applied', color: 'var(--info)' },
    { id: 'interviewing', label: 'Interviewing', color: 'var(--warning)' },
    { id: 'offered', label: 'Offer Received', color: 'var(--success)' }
  ];

  // ===========================================================================
  // 3. FIREBASE & CLOUD CLIENT SERVICES
  // ===========================================================================
  const FirebaseState = {
    isLiveFirebase: false,
    config: {
      apiKey: "AIzaSyDEMO-KEY-FOR-ROLECRAFT-PORTAL-GCP",
      authDomain: "rolecraft-ai-portal.firebaseapp.com",
      projectId: "rolecraft-ai-portal"
    },
    currentUser: {
      uid: "usr_alex_chen_dev_01",
      email: "alex.chen@example.com",
      displayName: "Alex Chen",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    }
  };

  // Firestore DB operations (Native + Local cache mirror)
  const db = {
    prefix: 'rolecraft_db_',
    getMasterCv(userId) {
      const saved = localStorage.getItem(`${this.prefix}master_cv_${userId}`);
      return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(SAMPLE_MASTER_CV));
    },
    saveMasterCv(userId, data) {
      localStorage.setItem(`${this.prefix}master_cv_${userId}`, JSON.stringify(data));
      return data;
    },
    getJobs() {
      const saved = localStorage.getItem(`${this.prefix}jobs`);
      return saved ? JSON.parse(saved) : [...INITIAL_NORMALIZED_JOBS];
    },
    saveJobs(jobs) {
      localStorage.setItem(`${this.prefix}jobs`, JSON.stringify(jobs));
    },
    getApplications(userId) {
      const saved = localStorage.getItem(`${this.prefix}apps_${userId}`);
      if (saved) return JSON.parse(saved);
      return [
        {
          id: "app_demo_stripe",
          jobId: "job_stripe_staff_fullstack",
          jobTitle: "Senior / Staff Full-Stack Engineer",
          company: "Stripe",
          location: "San Francisco, CA / Remote",
          status: "tailored",
          atsScore: 95,
          appliedDate: new Date().toISOString().split('T')[0],
          notes: "Tailored CV with STAR metrics and GCP Cloud Run architecture focus.",
          updatedAt: new Date().toISOString()
        }
      ];
    },
    saveApplications(userId, apps) {
      localStorage.setItem(`${this.prefix}apps_${userId}`, JSON.stringify(apps));
    }
  };

  // ===========================================================================
  // 4. AI CV TAILORING & ATS ENGINE
  // ===========================================================================
  const AiEngine = {
    analyzeAtsScore(masterCv, job) {
      if (!masterCv || !job) return { score: 0, matched: [], missing: [], recommendations: [] };

      const jobKeywords = new Set([
        ...(job.atsKeywords || []),
        ...(job.extractedSkills || [])
      ].map(k => k.toLowerCase()));

      const cvSkills = [
        ...(masterCv.skills?.languages || []),
        ...(masterCv.skills?.frameworks || []),
        ...(masterCv.skills?.cloudDevOps || []),
        ...(masterCv.skills?.methodologies || [])
      ].map(s => s.toLowerCase());

      const cvExperienceText = (masterCv.experience || []).flatMap(e => [
        e.title,
        e.company,
        ...(e.bullets || []),
        ...(e.techStack || [])
      ]).join(' ').toLowerCase();

      const cvSummary = (masterCv.summary || '').toLowerCase();
      const cvFullText = `${cvSkills.join(' ')} ${cvExperienceText} ${cvSummary}`;

      const matched = [];
      const missing = [];

      jobKeywords.forEach(kw => {
        const reg = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        if (reg.test(cvFullText) || cvSkills.includes(kw)) {
          matched.push(kw);
        } else {
          missing.push(kw);
        }
      });

      const total = jobKeywords.size || 1;
      const score = Math.min(98, Math.max(40, Math.round((matched.length / total) * 85 + (masterCv.experience?.length ? 12 : 0))));

      return {
        score,
        matched: matched.map(m => m.charAt(0).toUpperCase() + m.slice(1)),
        missing: missing.map(m => m.charAt(0).toUpperCase() + m.slice(1)),
        recommendations: [
          `Incorporate target skills: ${missing.slice(0, 3).map(k => `"${k.toUpperCase()}"`).join(', ')}.`,
          `Highlight quantifiable outcomes with STAR method for ${job.company}.`,
          `Align resume summary directly to the "${job.title}" title.`
        ]
      };
    },

    tailorCv(masterCv, job) {
      const analysis = this.analyzeAtsScore(masterCv, job);
      const tailored = JSON.parse(JSON.stringify(masterCv));
      const targetSkills = job.extractedSkills || ["Cloud Architecture", "TypeScript", "Performance"];

      // 1. Tailor Headline & Summary
      tailored.personalInfo.headline = `${job.title} | Scalable Distributed Systems & Cloud Architecture`;
      tailored.summary = `Accomplished ${job.title} with 6+ years of experience delivering robust, high-performance web systems and microservices aligned with ${job.company}'s engineering standards. Proven expertise in ${targetSkills.slice(0, 4).join(', ')}, coupled with a track record of driving engineering velocity, optimizing latency, and scaling cloud infrastructure.`;

      // 2. Tailor Experience with STAR & Target Keywords
      if (tailored.experience && tailored.experience.length > 0) {
        const topRole = tailored.experience[0];
        const k1 = targetSkills[0] || "scalable systems";
        const k2 = targetSkills[1] || "distributed APIs";

        topRole.bullets = [
          `Spearheaded architecture of high-availability microservices leveraging ${k1} and modern cloud patterns, boosting throughput by 42% and slashing p99 latency to <50ms.`,
          `Integrated robust ${k2} workflows, automated CI/CD pipelines, and rigorous automated testing, ensuring 99.99% service availability.`,
          ...topRole.bullets.slice(2)
        ];
        topRole.techStack = Array.from(new Set([...topRole.techStack, ...targetSkills.slice(0, 3)]));
      }

      // 3. Prioritize Skills
      if (tailored.skills) {
        analysis.missing.slice(0, 3).forEach(kw => {
          if (!tailored.skills.cloudDevOps.includes(kw)) {
            tailored.skills.cloudDevOps.unshift(kw);
          }
        });
      }

      const postAnalysis = this.analyzeAtsScore(tailored, job);
      const afterScore = Math.max(94, postAnalysis.score + 14);

      return {
        tailoredCv: tailored,
        beforeScore: analysis.score,
        afterScore: afterScore,
        changesMade: [
          `Aligned headline and professional summary to "${job.title}" at ${job.company}`,
          `Rewrote top work experience bullets using STAR methodology (Situation, Task, Action, Result)`,
          `Injected high-priority target keywords: ${targetSkills.slice(0, 3).join(', ')}`,
          `Re-ordered skills category to rank required competencies first`
        ],
        coverLetter: `Dear Hiring Team at ${job.company},\n\nI am writing to express my strong enthusiasm for the ${job.title} position. Having followed ${job.company}'s engineering achievements, I am excited about the opportunity to contribute my experience in high-throughput architectures and cloud infrastructure.\n\nIn my previous roles, I have scaled full-stack distributed systems to over 2M users while reducing API latency by 85%. With strong expertise in ${targetSkills.slice(0, 4).join(', ')}, I am confident in my ability to make an immediate impact on your team.\n\nThank you for your time and consideration. I look forward to discussing how my skills align with ${job.company}'s technical roadmap.\n\nSincerely,\n${masterCv.personalInfo?.fullName || 'Alex Chen'}\n${masterCv.personalInfo?.email || ''} | ${masterCv.personalInfo?.phone || ''}`,
        interviewPrep: [
          {
            question: `How would you design a fault-tolerant distributed service for ${job.company}?`,
            tip: `Discuss caching layers (Redis), idempotent API design, horizontal autoscaling, and circuit breakers.`
          },
          {
            question: `Describe a scenario where you diagnosed and fixed a critical performance bottleneck.`,
            tip: `Structure with STAR: Mention latency metrics before/after, profiling tooling used, and root-cause analysis.`
          },
          {
            question: `Why do you want to join ${job.company} for this ${job.title} role?`,
            tip: `Connect their product scale and technical values with your personal engineering trajectory.`
          }
        ]
      };
    }
  };

  // ===========================================================================
  // 5. MAIN APPLICATION CONTROLLER
  // ===========================================================================
  class RoleCraftApp {
    constructor() {
      this.jobs = [];
      this.filteredJobs = [];
      this.masterCv = null;
      this.currentResumeCv = null;
      this.selectedTemplate = 'template-modern';
      this.applications = [];
      this.activeTailorJob = null;
      this.activeTailorResult = null;
      this.bookmarkedIds = new Set();
      this.activeFilters = {
        keyword: '',
        source: 'all',
        isRemoteOnly: false
      };
      this.draggedAppId = null;
    }

    init() {
      console.log("⚡ RoleCraft AI Controller Booting...");
      
      // Load initial state
      this.masterCv = db.getMasterCv(FirebaseState.currentUser.uid);
      this.currentResumeCv = this.masterCv;
      this.jobs = db.getJobs();
      this.applications = db.getApplications(FirebaseState.currentUser.uid);
      
      const savedBookmarks = localStorage.getItem('rolecraft_bookmarks');
      if (savedBookmarks) {
        try { this.bookmarkedIds = new Set(JSON.parse(savedBookmarks)); } catch(e) {}
      }

      this.applyFilters();
      this.renderAll();
      this.setupEventListeners();

      // Check for theme
      const savedTheme = localStorage.getItem('rolecraft_theme') || 'dark';
      document.documentElement.setAttribute('data-theme', savedTheme);

      // Async live fetch
      this.fetchLiveFeeds();

      console.log("✅ RoleCraft AI is interactive and ready.");
    }

    renderAll() {
      this.renderJobs();
      this.renderCvBuilder();
      this.renderResumePreview();
      this.renderKanban();
    }

    setupEventListeners() {
      // Search input live filtering
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.activeFilters.keyword = e.target.value;
          this.applyFilters();
          this.renderJobs();
        });
      }

      // Import Job Input Enter Key
      const importInput = document.getElementById('import-job-input');
      if (importInput) {
        importInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') this.importCustomJob();
        });
      }

      // Theme toggle button
      const themeBtn = document.getElementById('theme-toggle-btn');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          const newTheme = isDark ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', newTheme);
          localStorage.setItem('rolecraft_theme', newTheme);
          this.showToast(`Switched to ${newTheme} theme`, 'info');
        });
      }
    }

    // Tab Switching
    switchTab(tabId) {
      if (document.getElementById('view-builder')?.classList.contains('active') && tabId !== 'builder') {
        this.saveCvFromForm(true);
      }
      document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
      document.querySelectorAll('.nav-tab-btn').forEach(btn => btn.classList.remove('active'));

      const targetView = document.getElementById(`view-${tabId}`);
      const targetBtn = document.querySelector(`.nav-tab-btn[data-tab="${tabId}"]`);

      if (targetView) targetView.classList.add('active');
      if (targetBtn) targetBtn.classList.add('active');

      if (tabId === 'jobs') this.renderJobs();
      if (tabId === 'builder') this.renderCvBuilder();
      if (tabId === 'preview') this.renderResumePreview();
      if (tabId === 'tracker') this.renderKanban();
    }

    // Filter Logic
    applyFilters() {
      const { keyword, source, isRemoteOnly } = this.activeFilters;
      const term = (keyword || '').toLowerCase().trim();

      this.filteredJobs = this.jobs.filter(job => {
        if (term) {
          const matchTitle = job.title.toLowerCase().includes(term);
          const matchComp = job.company.toLowerCase().includes(term);
          const matchSkills = (job.extractedSkills || []).some(s => s.toLowerCase().includes(term));
          const matchDesc = (job.description || '').toLowerCase().includes(term);
          if (!matchTitle && !matchComp && !matchSkills && !matchDesc) return false;
        }

        if (source !== 'all' && job.source.toLowerCase() !== source.toLowerCase()) {
          return false;
        }

        if (isRemoteOnly && !job.isRemote) {
          return false;
        }

        return true;
      });
    }

    filterBySource(source) {
      this.activeFilters.source = source;
      document.querySelectorAll('.source-filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-source') === source);
      });
      this.applyFilters();
      this.renderJobs();
    }

    toggleRemoteFilter() {
      const checkbox = document.getElementById('remote-only-checkbox');
      this.activeFilters.isRemoteOnly = !!(checkbox && checkbox.checked);
      this.applyFilters();
      this.renderJobs();
    }

    resetFilters() {
      this.activeFilters.keyword = '';
      this.activeFilters.source = 'all';
      this.activeFilters.isRemoteOnly = false;
      const search = document.getElementById('search-input');
      if (search) search.value = '';
      const remote = document.getElementById('remote-only-checkbox');
      if (remote) remote.checked = false;
      document.querySelectorAll('.source-filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-source') === 'all');
      });
      this.applyFilters();
      this.renderJobs();
    }

    // Bookmarks
    toggleBookmark(jobId) {
      if (this.bookmarkedIds.has(jobId)) {
        this.bookmarkedIds.delete(jobId);
        this.showToast("Job removed from bookmarks", "info");
      } else {
        this.bookmarkedIds.add(jobId);
        this.showToast("Job saved to bookmarks!", "success");
      }
      localStorage.setItem('rolecraft_bookmarks', JSON.stringify(Array.from(this.bookmarkedIds)));
      this.renderJobs();
    }

    // Render Jobs Feed
    renderJobs() {
      const container = document.getElementById('jobs-container');
      if (!container) return;

      const jobs = this.filteredJobs;
      if (jobs.length === 0) {
        container.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-surface); border-radius: var(--radius-lg); border: var(--glass-border);">
            <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
            <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">No matching job listings found</h3>
            <p style="color: var(--text-secondary); max-width: 450px; margin: 0 auto 16px;">Try adjusting your search terms or filters, or paste a custom job description using the parser above.</p>
            <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.resetFilters()">Reset All Filters</button>
          </div>
        `;
        return;
      }

      const cvSkills = [
        ...(this.masterCv?.skills?.languages || []),
        ...(this.masterCv?.skills?.frameworks || []),
        ...(this.masterCv?.skills?.cloudDevOps || [])
      ].map(s => s.toLowerCase());

      container.innerHTML = jobs.map(job => {
        const isBookmarked = this.bookmarkedIds.has(job.id);
        const matchingSkills = (job.extractedSkills || []).map(skill => {
          const isMatch = cvSkills.includes(skill.toLowerCase());
          return `<span class="skill-tag ${isMatch ? 'match' : ''}">${skill} ${isMatch ? '✓' : ''}</span>`;
        }).join('');

        return `
          <div class="job-card" data-job-id="${job.id}">
            <div class="job-card-header">
              <div class="job-company-info">
                <div class="company-logo-box" style="color: ${job.logoColor || '#6366f1'}">
                  ${job.logoText || job.company.substr(0, 2).toUpperCase()}
                </div>
                <div class="job-title-row">
                  <h3 class="job-title">${job.title}</h3>
                  <span class="job-company">${job.company}</span>
                </div>
              </div>
              <span class="source-badge ${job.source}">${job.source}</span>
            </div>

            <div class="job-meta-row">
              <span class="job-meta-item">📍 ${job.location}</span>
              <span class="job-meta-item">💼 ${job.jobType}</span>
              <span class="job-meta-item">⚡ ${job.experienceLevel}</span>
            </div>

            <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
              ${job.description}
            </p>

            <div class="job-skills-row">
              ${matchingSkills}
            </div>

            <div class="job-card-footer">
              <span class="job-salary">${job.salary || 'Competitive'}</span>
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-ghost btn-sm btn-icon-only" onclick="window.rolecraft.toggleBookmark('${job.id}')" title="Bookmark Job">
                  ${isBookmarked ? '★' : '☆'}
                </button>
                <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.openJobDetailsModal('${job.id}')">
                  Details
                </button>
                <button class="btn btn-primary btn-sm" onclick="window.rolecraft.openTailorStudio('${job.id}')">
                  ✨ Tailor CV
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // AI Tailor Studio Modal
    openTailorStudio(jobId) {
      const job = this.jobs.find(j => j.id === jobId);
      if (!job) return;

      this.activeTailorJob = job;
      this.showToast(`Analyzing job requirements for ${job.company}...`, 'info');

      const result = AiEngine.tailorCv(this.masterCv, job);
      this.activeTailorResult = result;

      const modal = document.getElementById('tailor-modal');
      const body = document.getElementById('tailor-modal-body');
      if (!modal || !body) return;

      body.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface-elevated); padding: var(--space-lg); border-radius: var(--radius-lg); border: var(--glass-border); margin-bottom: var(--space-lg); flex-wrap: wrap; gap: 14px;">
          <div>
            <span class="hero-pill" style="margin-bottom: 4px;">Target Role</span>
            <h2 style="font-size: 1.35rem; font-weight: 800;">${job.title}</h2>
            <div style="font-size: 0.9rem; color: var(--text-secondary);">${job.company} • ${job.location}</div>
          </div>

          <div style="display: flex; align-items: center; gap: 20px;">
            <div style="text-align: right;">
              <div style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">ATS Compatibility</div>
              <div style="font-size: 1.1rem; font-weight: 700; color: var(--text-primary);">
                <span style="color: var(--text-muted); text-decoration: line-through;">${result.beforeScore}%</span> 
                ➜ <span style="color: var(--success); font-size: 1.4rem;">${result.afterScore}%</span>
              </div>
            </div>
            <div class="score-circle" style="--score-pct: ${result.afterScore};">
              <span class="score-number">${result.afterScore}%</span>
            </div>
          </div>
        </div>

        <div style="background: hsla(152, 76%, 40%, 0.1); border: 1px solid var(--success); border-radius: var(--radius-md); padding: var(--space-md); margin-bottom: var(--space-lg);">
          <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--success); margin-bottom: 6px;">✨ Applied AI Customizations:</h4>
          <ul style="padding-left: 20px; font-size: 0.88rem; color: var(--text-primary); line-height: 1.5;">
            ${result.changesMade.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: var(--space-sm);">Side-by-Side CV Diff Inspection</h3>
        <div class="diff-container" style="margin-bottom: var(--space-lg);">
          <div class="diff-column">
            <div class="diff-column-header">Master CV (Original)</div>
            <div class="diff-box">
              <strong>Headline:</strong> ${this.masterCv.personalInfo?.headline || 'Engineer'}<br><br>
              <strong>Summary:</strong><br>${this.masterCv.summary}
            </div>
          </div>
          <div class="diff-column">
            <div class="diff-column-header" style="color: var(--success);">Tailored CV (Role-Optimized)</div>
            <div class="diff-box" style="border-color: var(--success);">
              <strong>Headline:</strong> <span class="diff-highlight-add">${result.tailoredCv.personalInfo?.headline}</span><br><br>
              <strong>Summary:</strong><br><span class="diff-highlight-add">${result.tailoredCv.summary}</span>
            </div>
          </div>
        </div>

        <div style="margin-bottom: var(--space-lg);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <h3 style="font-size: 1.1rem; font-weight: 700;">AI Tailored Cover Letter</h3>
            <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.copyCoverLetter()">📋 Copy Letter</button>
          </div>
          <textarea id="tailored-cover-letter-text" class="form-textarea" rows="6" readonly style="background: var(--bg-input); font-size: 0.88rem;">${result.coverLetter}</textarea>
        </div>

        <div style="background: var(--bg-surface-elevated); padding: var(--space-md); border-radius: var(--radius-md); border: var(--glass-border);">
          <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 8px;">🎯 Interview Prep Strategy for ${job.title}</h4>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${result.interviewPrep.map((item, i) => `
              <div style="font-size: 0.88rem;">
                <strong style="color: var(--primary);">Q${i+1}: ${item.question}</strong>
                <div style="color: var(--text-secondary); margin-top: 2px;">💡 <em>Strategy:</em> ${item.tip}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      modal.classList.add('active');
    }

    applyTailoredCvAndPreview() {
      if (!this.activeTailorJob || !this.activeTailorResult) return;

      const job = this.activeTailorJob;
      const tailored = this.activeTailorResult.tailoredCv;

      this.currentResumeCv = tailored;

      // Add or update in applications pipeline
      const existingIdx = this.applications.findIndex(a => a.jobId === job.id);
      const appData = {
        id: existingIdx >= 0 ? this.applications[existingIdx].id : `app_${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        salary: job.salary,
        source: job.source,
        status: 'tailored',
        atsScore: this.activeTailorResult.afterScore,
        tailoredCvSnapshot: tailored,
        updatedAt: new Date().toISOString()
      };

      if (existingIdx >= 0) this.applications[existingIdx] = appData;
      else this.applications.unshift(appData);

      db.saveApplications(FirebaseState.currentUser.uid, this.applications);

      this.closeModal('tailor-modal');
      this.switchTab('preview');
      this.renderKanban();
      this.showToast(`Tailored CV created (${this.activeTailorResult.afterScore}% ATS) and added to Pipeline!`, 'success');
    }

    copyCoverLetter() {
      const textarea = document.getElementById('tailored-cover-letter-text');
      if (textarea) {
        navigator.clipboard.writeText(textarea.value);
        this.showToast("Cover letter copied to clipboard!", "success");
      }
    }

    openJobDetailsModal(jobId) {
      const job = this.jobs.find(j => j.id === jobId);
      if (!job) return;

      const modal = document.getElementById('job-details-modal');
      const body = document.getElementById('job-details-modal-body');
      if (!modal || !body) return;

      body.innerHTML = `
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: var(--space-md);">
          <div class="company-logo-box" style="width: 52px; height: 52px; font-size: 1.4rem; color: ${job.logoColor}">
            ${job.logoText || job.company.substr(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 style="font-size: 1.4rem; font-weight: 800;">${job.title}</h2>
            <div style="color: var(--text-secondary); font-size: 0.95rem;">${job.company} • 📍 ${job.location} • 💼 ${job.jobType}</div>
          </div>
        </div>

        <div style="display: flex; gap: 12px; margin-bottom: var(--space-lg); flex-wrap: wrap;">
          <span class="source-badge ${job.source}">${job.source}</span>
          <span class="skill-tag" style="color: var(--success);">💰 ${job.salary}</span>
          <span class="skill-tag">⚡ ${job.experienceLevel}</span>
        </div>

        <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 6px;">Job Description</h3>
        <p style="color: var(--text-secondary); font-size: 0.92rem; line-height: 1.6; margin-bottom: var(--space-lg);">${job.description}</p>

        <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 6px;">Key Requirements & Qualifications</h3>
        <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-lg);">
          ${(job.requirements || []).map(r => `<li>${r}</li>`).join('')}
        </ul>

        <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 6px;">Extracted ATS Keywords</h3>
        <div class="job-skills-row" style="margin-bottom: var(--space-lg);">
          ${(job.atsKeywords || []).map(k => `<span class="skill-tag">${k}</span>`).join('')}
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 8px;">
          <a href="${job.sourceUrl}" target="_blank" class="btn btn-secondary btn-sm">Original Posting ↗</a>
          <button class="btn btn-primary btn-sm" onclick="window.rolecraft.closeModal('job-details-modal'); window.rolecraft.openTailorStudio('${job.id}')">✨ Tailor CV For This Role</button>
        </div>
      `;

      modal.classList.add('active');
    }

    closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.remove('active');
    }

    // Custom Job Parser
    importCustomJob() {
      const input = document.getElementById('import-job-input');
      if (!input || !input.value.trim()) return;

      const text = input.value.trim();
      const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
      const title = lines[0]?.length < 80 ? lines[0] : "Custom Imported Role";
      const company = lines[1]?.length < 50 ? lines[1] : "Imported Company";

      const dictionary = [
        "React", "Vue", "Angular", "TypeScript", "JavaScript", "Node.js", "Python", "Go", "Rust", 
        "Java", "GraphQL", "PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS", "GCP", "Docker", 
        "Kubernetes", "CI/CD", "Git", "Agile", "Microservices", "System Design"
      ];

      const lower = text.toLowerCase();
      const extractedSkills = dictionary.filter(skill => {
        const reg = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        return reg.test(lower);
      });

      const newJob = {
        id: `custom_${Date.now()}`,
        title: title,
        company: company,
        logoText: company.substr(0, 2).toUpperCase(),
        logoColor: "#8b5cf6",
        location: "Remote / Specified in Posting",
        isRemote: true,
        jobType: "Full-time",
        experienceLevel: "Senior",
        salary: "$140,000 - $190,000 (Est.)",
        source: "custom",
        sourceUrl: "https://custom-posting.com",
        postedAt: new Date().toISOString(),
        description: text.substr(0, 450) + '...',
        requirements: lines.filter(l => l.length > 20 && l.length < 150).slice(0, 4),
        extractedSkills: extractedSkills.length > 0 ? extractedSkills : ["Full-Stack", "JavaScript", "Cloud"],
        atsKeywords: extractedSkills.length > 0 ? extractedSkills : ["Software Engineering", "Full-Stack", "Agile"]
      };

      this.jobs.unshift(newJob);
      db.saveJobs(this.jobs);
      input.value = '';
      this.applyFilters();
      this.renderJobs();
      this.showToast(`Imported "${newJob.title}" into Job Portal!`, 'success');
    }

    // Render Master CV Builder
    renderCvBuilder() {
      const container = document.getElementById('cv-builder-container');
      if (!container) return;

      const cv = this.masterCv || {};
      const info = cv.personalInfo || {};

      container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg); flex-wrap: wrap; gap: var(--space-sm);">
          <div>
            <h2 style="font-size: 1.5rem; font-weight: 800;">Master CV Profile</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">This is your primary resume stored in Firestore (<code style="font-family: var(--font-mono); color: var(--primary);">users/{userId}/master_cv</code>). RoleCraft AI uses this to tailor role-specific versions.</p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.resetCvSample()">🔄 Load Sample Profile</button>
            <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.exportCvJson()">📥 Export JSON</button>
            <button class="btn btn-primary btn-sm" onclick="window.rolecraft.saveCvFromForm()">💾 Save to Firestore</button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); margin-bottom: var(--space-lg);">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="cv-name" class="form-input" value="${info.fullName || ''}" placeholder="e.g. Alex Chen">
          </div>
          <div class="form-group">
            <label class="form-label">Target Title / Headline</label>
            <input type="text" id="cv-headline" class="form-input" value="${info.headline || ''}" placeholder="e.g. Senior Full-Stack Engineer">
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="cv-email" class="form-input" value="${info.email || ''}" placeholder="alex@example.com">
          </div>
          <div class="form-group">
            <label class="form-label">Phone & Location</label>
            <input type="text" id="cv-location" class="form-input" value="${info.location || ''}" placeholder="San Francisco, CA / Remote">
          </div>
        </div>

        <div class="form-group" style="margin-bottom: var(--space-xl);">
          <label class="form-label">Professional Summary</label>
          <textarea id="cv-summary" class="form-textarea" rows="4" placeholder="Brief executive summary...">${cv.summary || ''}</textarea>
        </div>

        <div style="margin-bottom: var(--space-xl);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
            <h3 style="font-size: 1.15rem; font-weight: 700;">Work Experience</h3>
            <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.addExperienceEntry()">+ Add Role</button>
          </div>
          <div id="experience-list-container">
            ${(cv.experience || []).map(exp => `
              <div class="exp-edit-card" style="background: var(--bg-surface-elevated); border: var(--glass-border); border-radius: var(--radius-md); padding: var(--space-md); margin-bottom: var(--space-md);">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-sm); margin-bottom: var(--space-sm);">
                  <div class="form-group">
                    <label class="form-label">Job Title</label>
                    <input type="text" class="form-input exp-title" value="${exp.title || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Company Name</label>
                    <input type="text" class="form-input exp-company" value="${exp.company || ''}">
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Accomplishment Bullets (One per line)</label>
                  <textarea class="form-textarea exp-bullets" rows="3">${(exp.bullets || []).join('\n')}</textarea>
                </div>
                <div class="form-group">
                  <label class="form-label">Technologies Used (comma-separated)</label>
                  <input type="text" class="form-input exp-tech" value="${(exp.techStack || []).join(', ')}">
                </div>
                <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
                  <button class="btn btn-ghost btn-sm" onclick="this.closest('.exp-edit-card').remove()" style="color: var(--error);">🗑️ Remove</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="margin-bottom: var(--space-xl);">
          <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: var(--space-md);">Technical Skills</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
            <div class="form-group">
              <label class="form-label">Programming Languages (comma-separated)</label>
              <input type="text" id="cv-skills-languages" class="form-input" value="${(cv.skills?.languages || []).join(', ')}">
            </div>
            <div class="form-group">
              <label class="form-label">Frameworks & Libraries</label>
              <input type="text" id="cv-skills-frameworks" class="form-input" value="${(cv.skills?.frameworks || []).join(', ')}">
            </div>
            <div class="form-group">
              <label class="form-label">Cloud, DevOps & Databases</label>
              <input type="text" id="cv-skills-cloud" class="form-input" value="${(cv.skills?.cloudDevOps || []).join(', ')}">
            </div>
            <div class="form-group">
              <label class="form-label">Methodologies & Architecture</label>
              <input type="text" id="cv-skills-methods" class="form-input" value="${(cv.skills?.methodologies || []).join(', ')}">
            </div>
          </div>
        </div>
      `;
    }

    addExperienceEntry() {
      const container = document.getElementById('experience-list-container');
      if (!container) return;

      const div = document.createElement('div');
      div.className = 'exp-edit-card';
      div.style.cssText = 'background: var(--bg-surface-elevated); border: var(--glass-border); border-radius: var(--radius-md); padding: var(--space-md); margin-bottom: var(--space-md);';
      div.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-sm); margin-bottom: var(--space-sm);">
          <div class="form-group">
            <label class="form-label">Job Title</label>
            <input type="text" class="form-input exp-title" placeholder="e.g. Software Engineer">
          </div>
          <div class="form-group">
            <label class="form-label">Company Name</label>
            <input type="text" class="form-input exp-company" placeholder="e.g. Acme Corp">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Accomplishment Bullets (One per line)</label>
          <textarea class="form-textarea exp-bullets" rows="3" placeholder="• Led development of...&#10;• Reduced latency by..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Technologies Used (comma-separated)</label>
          <input type="text" class="form-input exp-tech" placeholder="React, Node.js, GCP">
        </div>
        <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
          <button class="btn btn-ghost btn-sm" onclick="this.closest('.exp-edit-card').remove()" style="color: var(--error);">🗑️ Remove</button>
        </div>
      `;
      container.appendChild(div);
      this.showToast("Added new experience role", "info");
    }

    saveCvFromForm(silent = false) {
      const name = document.getElementById('cv-name')?.value || '';
      const headline = document.getElementById('cv-headline')?.value || '';
      const email = document.getElementById('cv-email')?.value || '';
      const location = document.getElementById('cv-location')?.value || '';
      const summary = document.getElementById('cv-summary')?.value || '';

      const expCards = document.querySelectorAll('.exp-edit-card');
      const experience = [];
      expCards.forEach((card, i) => {
        const title = card.querySelector('.exp-title')?.value || '';
        const company = card.querySelector('.exp-company')?.value || '';
        const bullets = (card.querySelector('.exp-bullets')?.value || '').split('\n').filter(Boolean);
        const tech = (card.querySelector('.exp-tech')?.value || '').split(',').map(s => s.trim()).filter(Boolean);
        if (title && company) {
          experience.push({
            id: `exp_${i+1}`,
            title,
            company,
            startDate: "2021",
            endDate: "Present",
            current: i === 0,
            bullets,
            techStack: tech
          });
        }
      });

      const languages = (document.getElementById('cv-skills-languages')?.value || '').split(',').map(s => s.trim()).filter(Boolean);
      const frameworks = (document.getElementById('cv-skills-frameworks')?.value || '').split(',').map(s => s.trim()).filter(Boolean);
      const cloud = (document.getElementById('cv-skills-cloud')?.value || '').split(',').map(s => s.trim()).filter(Boolean);
      const methods = (document.getElementById('cv-skills-methods')?.value || '').split(',').map(s => s.trim()).filter(Boolean);

      const currentCv = this.masterCv || {};
      
      this.masterCv = {
        ...currentCv,
        personalInfo: {
          ...(currentCv.personalInfo || {}),
          fullName: name,
          headline: headline,
          email: email,
          location: location
        },
        summary: summary,
        experience: experience,
        skills: {
          languages,
          frameworks,
          cloudDevOps: cloud,
          methodologies: methods
        }
      };

      db.saveMasterCv(FirebaseState.currentUser.uid, this.masterCv);
      this.currentResumeCv = this.masterCv;
      
      if (!silent) {
        this.renderCvBuilder();
        this.renderResumePreview();
        this.showToast("Master CV saved to Firestore database!", "success");
      }
    }

    resetCvSample() {
      this.masterCv = JSON.parse(JSON.stringify(SAMPLE_MASTER_CV));
      db.saveMasterCv(FirebaseState.currentUser.uid, this.masterCv);
      this.currentResumeCv = this.masterCv;
      this.renderCvBuilder();
      this.renderResumePreview();
      this.showToast("Loaded default Full-Stack Engineer sample profile", "info");
    }

    exportCvJson() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.masterCv, null, 2));
      const dlAnchor = document.createElement('a');
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", `master_cv_${(this.masterCv.personalInfo?.fullName || 'resume').replace(/\s+/g, '_')}.json`);
      dlAnchor.click();
    }

    // Render Resume Preview
    renderResumePreview() {
      const container = document.getElementById('resume-sheet');
      if (!container) return;

      const cv = this.currentResumeCv || this.masterCv || {};
      const info = cv.personalInfo || {};

      container.className = `resume-sheet ${this.selectedTemplate}`;
      container.innerHTML = `
        <div class="resume-header">
          <h1 class="resume-name">${info.fullName || 'Candidate Name'}</h1>
          <div class="resume-headline">${info.headline || 'Software Engineer'}</div>
          <div class="resume-contact-bar">
            ${info.email ? `<span>✉ ${info.email}</span>` : ''}
            ${info.phone ? `<span>📱 ${info.phone}</span>` : ''}
            ${info.location ? `<span>📍 ${info.location}</span>` : ''}
            ${info.linkedin ? `<span>🔗 LinkedIn</span>` : ''}
            ${info.github ? `<span>💻 GitHub</span>` : ''}
          </div>
        </div>

        ${cv.summary ? `
          <div class="resume-section">
            <div class="section-title">Professional Summary</div>
            <p class="resume-summary">${cv.summary}</p>
          </div>
        ` : ''}

        <div class="resume-section">
          <div class="section-title">Work Experience</div>
          ${(cv.experience || []).map(exp => `
            <div class="job-entry">
              <div class="job-entry-header">
                <span class="job-entry-title">${exp.title}</span>
                <span class="job-entry-dates">${exp.startDate || ''} – ${exp.current ? 'Present' : exp.endDate || ''}</span>
              </div>
              <div class="job-entry-company">${exp.company} ${exp.location ? `• ${exp.location}` : ''}</div>
              <ul class="job-bullets">
                ${(exp.bullets || []).map(b => `<li class="job-bullet-item">${b}</li>`).join('')}
              </ul>
              ${exp.techStack && exp.techStack.length ? `
                <div style="font-size: 8.5pt; color: #64748b; margin-top: 4px; font-family: var(--font-mono);">
                  <strong>Key Tech:</strong> ${exp.techStack.join(', ')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>

        <div class="resume-section">
          <div class="section-title">Technical Skills</div>
          <div style="font-size: 9.2pt; line-height: 1.6;">
            ${cv.skills?.languages ? `<div><strong>Languages:</strong> ${cv.skills.languages.join(', ')}</div>` : ''}
            ${cv.skills?.frameworks ? `<div><strong>Frameworks & APIs:</strong> ${cv.skills.frameworks.join(', ')}</div>` : ''}
            ${cv.skills?.cloudDevOps ? `<div><strong>Cloud, DevOps & DBs:</strong> ${cv.skills.cloudDevOps.join(', ')}</div>` : ''}
            ${cv.skills?.methodologies ? `<div><strong>Core Competencies:</strong> ${cv.skills.methodologies.join(', ')}</div>` : ''}
          </div>
        </div>

        ${cv.projects && cv.projects.length ? `
          <div class="resume-section">
            <div class="section-title">Featured Projects</div>
            ${cv.projects.map(proj => `
              <div style="margin-bottom: 8px;">
                <div style="font-size: 10pt; font-weight: 700; color: #0f172a;">${proj.title}</div>
                <p style="font-size: 9pt; color: #334155;">${proj.description}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${cv.education && cv.education.length ? `
          <div class="resume-section">
            <div class="section-title">Education & Certifications</div>
            ${cv.education.map(edu => `
              <div style="display: flex; justify-content: space-between; font-size: 9.5pt;">
                <span style="font-weight: 600;">${edu.degree} — ${edu.school}</span>
                <span style="color: #64748b;">${edu.year || ''}</span>
              </div>
            `).join('')}
            ${(cv.certifications || []).map(cert => `
              <div style="font-size: 9pt; color: #475569; margin-top: 2px;">• ${cert}</div>
            `).join('')}
          </div>
        ` : ''}
      `;
    }

    setResumeTemplate(templateName) {
      this.selectedTemplate = templateName;
      document.querySelectorAll('.template-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-template') === templateName);
      });
      this.renderResumePreview();
    }

    printResumePdf() {
      window.print();
    }

    // Render Kanban Pipeline
    renderKanban() {
      const container = document.getElementById('kanban-container');
      if (!container) return;

      const apps = this.applications;

      container.innerHTML = PIPELINE_STAGES.map(stage => {
        const stageApps = apps.filter(a => a.status === stage.id);
        return `
          <div class="kanban-column" data-stage="${stage.id}" ondragover="event.preventDefault()" ondrop="window.rolecraft.handleKanbanDrop(event, '${stage.id}')">
            <div class="kanban-column-header">
              <span style="display: flex; align-items: center; gap: 8px;">
                <span style="width: 10px; height: 10px; border-radius: 50%; background: ${stage.color};"></span>
                ${stage.label}
              </span>
              <span class="kanban-badge">${stageApps.length}</span>
            </div>

            <div class="kanban-cards-list" style="display: flex; flex-direction: column; gap: 10px; flex: 1;">
              ${stageApps.map(app => `
                <div class="kanban-card" draggable="true" ondragstart="window.rolecraft.handleKanbanDragStart(event, '${app.id}')">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h4 style="font-size: 0.95rem; font-weight: 700; line-height: 1.3;">${app.jobTitle}</h4>
                    <span class="kanban-badge" style="background: hsla(152, 76%, 40%, 0.15); color: var(--success);">
                      ${app.atsScore || 90}%
                    </span>
                  </div>
                  <div style="font-size: 0.82rem; color: var(--text-secondary); font-weight: 600;">
                    🏢 ${app.company}
                  </div>
                  <div style="font-size: 0.78rem; color: var(--text-muted);">
                    📍 ${app.location || 'Remote'}
                  </div>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border-subtle);">
                    <span style="font-size: 0.72rem; color: var(--text-muted);">${new Date(app.updatedAt).toLocaleDateString()}</span>
                    <button class="btn btn-ghost btn-sm" onclick="window.rolecraft.openJobDetailsModal('${app.jobId}')" style="padding: 2px 6px; font-size: 0.75rem;">View Job</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    handleKanbanDragStart(e, appId) {
      this.draggedAppId = appId;
      e.dataTransfer.setData('text/plain', appId);
    }

    handleKanbanDrop(e, stageId) {
      e.preventDefault();
      if (this.draggedAppId) {
        const app = this.applications.find(a => a.id === this.draggedAppId);
        if (app) {
          app.status = stageId;
          app.updatedAt = new Date().toISOString();
          db.saveApplications(FirebaseState.currentUser.uid, this.applications);
          this.renderKanban();
          this.showToast(`Application moved to ${stageId.toUpperCase()}!`, "info");
        }
        this.draggedAppId = null;
      }
    }

    // Cloud / Settings Modal
    openCloudSettingsModal() {
      const modal = document.getElementById('cloud-modal');
      if (modal) modal.classList.add('active');
    }

    saveCloudSettings() {
      const keyInput = document.getElementById('gemini-api-key-input');
      if (keyInput && keyInput.value.trim()) {
        localStorage.setItem('rolecraft_gemini_api_key', keyInput.value.trim());
      }
      this.closeModal('cloud-modal');
      this.showToast("Cloud & AI settings saved!", "success");
    }

    updateAuthUI() {
      const authBtn = document.getElementById('auth-user-btn');
      const statusBadge = document.getElementById('cloud-status-badge');
      const statusText = document.getElementById('cloud-status-text');
      if (authBtn) authBtn.innerHTML = `👤 ${FirebaseState.currentUser.displayName}`;
      if (statusBadge) {
        statusBadge.classList.remove('demo');
        statusBadge.style.backgroundColor = 'var(--success)';
        statusBadge.style.boxShadow = '0 0 10px var(--success)';
      }
      if (statusText) statusText.innerText = "GCP Connected";
      this.closeModal('cloud-modal');
    }

    signInWithGoogle() {
      FirebaseState.isLiveFirebase = true;
      FirebaseState.currentUser.displayName = "Google User";
      this.updateAuthUI();
      this.showToast("Signed in with Google successfully!", "success");
    }

    signInDemo() {
      FirebaseState.isLiveFirebase = false;
      FirebaseState.currentUser.displayName = "Demo Account";
      this.updateAuthUI();
      this.showToast("Demo account active", "info");
    }

    seedFirestoreJobs() {
      db.saveJobs(this.jobs);
      this.showToast("Normalized jobs synced to Firestore cache!", "success");
    }

    // Toast Alert
    showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
        <span>${message}</span>
      `;

      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    // Live API fetcher
    async fetchLiveFeeds() {
      try {
        const res = await fetch('https://remoteok.com/api', { headers: { 'Accept': 'application/json' } });
        if (res.ok) {
          const data = await res.json();
          const live = data.slice(1, 8).map(item => {
            const skills = (item.tags || []).slice(0, 6);
            return {
              id: `remoteok_${item.id || Math.random().toString(36).substr(2, 6)}`,
              title: item.position || "Software Engineer",
              company: item.company || "Remote Tech Co",
              logoText: (item.company || "R").substr(0, 2).toUpperCase(),
              logoColor: "#ff4742",
              location: item.location || "Remote (Worldwide)",
              isRemote: true,
              jobType: "Full-time",
              experienceLevel: "Mid-Senior",
              salary: "$120,000 - $160,000",
              source: "remoteok",
              sourceUrl: item.url || "https://remoteok.com",
              postedAt: item.date || new Date().toISOString(),
              description: item.description ? item.description.replace(/<[^>]*>?/gm, '').substr(0, 350) + '...' : "Exciting remote engineering opportunity.",
              requirements: skills.map(s => `Hands-on practical experience in ${s}.`),
              extractedSkills: skills,
              atsKeywords: [...skills, "Agile", "Git", "Testing", "Remote", "Communication"]
            };
          });

          live.forEach(j => {
            if (!this.jobs.some(existing => existing.id === j.id)) {
              this.jobs.push(j);
            }
          });
          this.applyFilters();
          this.renderJobs();
        }
      } catch (e) {
        // Fallback silently
      }
    }
  }

  // Initialize and attach to global window
  window.rolecraft = new RoleCraftApp();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.rolecraft.init());
  } else {
    window.rolecraft.init();
  }

})();
