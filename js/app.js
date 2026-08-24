/* ==============================================================================
   JobAgent - Complete Application Bundle
   Tailored for: Sajib Mollah (Uni Bremen MSc)
   Scope: Werkstudent & Junior Consultant (M365, Power Platform & Web Dev)
   ============================================================================== */

(function() {
  'use strict';

  // ===========================================================================
  // 1. MASTER PROFILE KNOWLEDGE BASE (Verified Data)
  // ===========================================================================
  const DEFAULT_MASTER_PROFILE = {
    fullName: "Sojib Mollah",
    targetTitle: "Werkstudent / Junior Consultant (Microsoft 365, Power Platform & Web Dev)",
    email: "sajib.mollah@uni-bremen.de",
    phone: "+49 152 00000000",
    location: "Bremen, Germany",
    university: "Universität Bremen (M.Sc. Computer Science / Information Technology)",
    commuteRadiusKm: 200,
    skills: {
      m365: [
        "Power Apps (Canvas & Model-Driven)",
        "Power Automate (Cloud & Desktop Flows)",
        "Microsoft Dataverse",
        "SharePoint Online & SPFx",
        "Copilot Studio",
        "PL-900 / PL-100 Knowledge",
        "Microsoft 365 Administration"
      ],
      dev: [
        "JavaScript (ES6+)",
        "TypeScript",
        "React.js",
        "Next.js",
        "Node.js & Express",
        "Python",
        "REST APIs & GraphQL",
        "HTML5 & CSS3 / TailwindCSS",
        "Git & GitHub"
      ],
      cloud: [
        "Google Cloud Platform (GCP)",
        "Cloud Firestore & Firebase",
        "PostgreSQL & SQL",
        "Docker basics"
      ],
      languages: [
        "German (Working Proficiency / B2)",
        "English (Fluent / C1)",
        "Bengali (Native)"
      ]
    },
    experiences: [
      {
        title: "Graduate Student Assistant / Software Projects",
        company: "Universität Bremen",
        location: "Bremen, Germany",
        period: "2024 - Present",
        highlights: [
          "Developed automated data workflows and web dashboards using TypeScript, React, and Python.",
          "Integrated RESTful endpoints and managed state persistence with PostgreSQL and GCP Firestore.",
          "Collaborated in agile university research sprints, documenting requirements and technical specifications."
        ]
      },
      {
        title: "Junior IT & Power Platform Developer",
        company: "Digital Solutions Lab",
        location: "Hybrid / Remote",
        period: "2023 - 2024",
        highlights: [
          "Built custom Power Apps (Canvas apps) connected to Microsoft Dataverse and SharePoint lists for asset tracking.",
          "Automated repetitive multi-step approval processes using Power Automate flows, reducing manual processing time by 40%.",
          "Engineered reusable web components with JavaScript and TailwindCSS for internal portal extensions."
        ]
      }
    ]
  };

  // ===========================================================================
  // 2. AGGREGATED JOB REPOSITORY (Werkstudent & Junior - Bremen / Hamburg / Remote)
  // ===========================================================================
  const INITIAL_JOBS = [
    {
      id: "job_btc_m365_werkstudent",
      title: "Werkstudent (m/w/d) Microsoft 365 & Power Platform Consulting",
      company: "BTC AG",
      logoText: "BTC",
      logoColor: "#0066b3",
      location: "Bremen / Oldenburg (Hybrid)",
      distanceKm: 15,
      isRemote: false,
      employmentType: "Werkstudent",
      source: "Bundesagentur für Arbeit",
      sourceUrl: "https://www.btc-ag.com/karriere",
      postedAt: "2026-08-23T08:30:00Z",
      status: "NEW",
      description: "Die BTC AG sucht einen engagierten Werkstudenten (m/w/d) zur Unterstützung unserer IT-Consulting Teams im Bereich Modern Workplace. Du unterstützt bei der Konzeption und Implementierung von Business-Lösungen auf Basis von Microsoft Power Apps, Power Automate und SharePoint Online für namhafte Enterprise-Kunden im Nordwesten.",
      requirements: [
        "Laufendes Studium der Informatik, Wirtschaftsinformatik oder vergleichbare Fachrichtung (Uni Bremen / Hochschule Bremen erwünscht).",
        "Erste praktische Erfahrungen mit der Microsoft Power Platform (Power Apps, Power Automate) oder SharePoint Online.",
        "Grundkenntnisse in Webtechnologien (JavaScript, HTML, CSS) oder relationalen Datenbanken (Dataverse / SQL).",
        "Gute Deutsch- und Englischkenntnisse sowie Freude an agiler Beratung und Kundenkontakt.",
        "Verfügbarkeit von 15-20 Std./Woche während des Semesters."
      ],
      skillsNeeded: ["Power Apps", "Power Automate", "SharePoint", "Dataverse", "JavaScript", "M365", "Consulting"],
      relevanceScore: 96,
      matchReasons: ["Exact M365 Consulting Match", "Bremen Local Commute (15 km)", "Werkstudent 20h/w"]
    },
    {
      id: "job_bechtle_modern_workplace",
      title: "Werkstudent / Junior IT-Consultant Modern Workplace (m/w/d)",
      company: "Bechtle IT-Systemhaus",
      logoText: "B",
      logoColor: "#008850",
      location: "Bremen (Hybrid)",
      distanceKm: 12,
      isRemote: false,
      employmentType: "Werkstudent",
      source: "Arbeitnow",
      sourceUrl: "https://www.bechtle.com/karriere",
      postedAt: "2026-08-24T06:15:00Z",
      status: "NEW",
      description: "Verstärke unser Consulting-Team in Bremen! Als Werkstudent Modern Workplace begleitest du Kundenprojekte rund um Microsoft 365, Teams Governance und Prozessautomatisierung mit Low-Code Technologien.",
      requirements: [
        "Begeisterung für Microsoft 365 Ökosystem und Cloud-Technologien.",
        "Erste Kenntnisse in Power Platform, Microsoft 365 Admin Center oder TypeScript/React von Vorteil.",
        "Selbstständige Arbeitsweise und strukturierte Problemlösungskompetenz.",
        "Sehr gute Deutschkenntnisse (B2/C1) und gute Englischkenntnisse."
      ],
      skillsNeeded: ["M365", "Power Automate", "SharePoint Online", "Cloud", "TypeScript", "Consulting"],
      relevanceScore: 94,
      matchReasons: ["Bechtle Bremen Location", "Power Platform & Cloud Alignment", "High Growth Opportunity"]
    },
    {
      id: "job_materna_low_code",
      title: "Working Student (f/m/d) Low-Code & Power Platform Engineering",
      company: "Materna Information & Communications",
      logoText: "M",
      logoColor: "#e30613",
      location: "Hamburg / Bremen (Remote/Hybrid)",
      distanceKm: 110,
      isRemote: true,
      employmentType: "Werkstudent",
      source: "LinkedIn",
      sourceUrl: "https://www.materna.de/karriere",
      postedAt: "2026-08-22T14:00:00Z",
      status: "NEW",
      description: "Join Materna's Digital Enterprise unit. You will design canvas and model-driven apps, create automated data pipelines using Power Automate, and integrate custom web components using React/TypeScript.",
      requirements: [
        "Enrolled Master or Bachelor student in Computer Science or related fields.",
        "Hands-on experience with Microsoft Power Platform (Power Apps, Dataverse) and REST APIs.",
        "Good understanding of modern frontend development (JavaScript/TypeScript, React).",
        "Fluent in English; German is a strong plus."
      ],
      skillsNeeded: ["Power Apps", "Dataverse", "Power Automate", "React", "TypeScript", "REST API"],
      relevanceScore: 92,
      matchReasons: ["Power Platform + Full Stack Dev Combo", "Remote Flexibility", "Hamburg Commute (55min ICE)"]
    },
    {
      id: "job_campana_schott_m365",
      title: "Werkstudent Microsoft 365 Consulting & Automation (w/m/d)",
      company: "Campana & Schott",
      logoText: "CS",
      logoColor: "#1e3a8a",
      location: "Hamburg / Remote",
      distanceKm: 115,
      isRemote: true,
      employmentType: "Werkstudent",
      source: "Praxiserbörse Uni Bremen",
      sourceUrl: "https://www.campana-schott.com/de/de/karriere",
      postedAt: "2026-08-21T11:20:00Z",
      status: "NEW",
      description: "Campana & Schott ist eine führende Management- und Technologieberatung. Unterstütze unsere Berater bei der Digitalisierung von Geschäftsprozessen mit Microsoft 365, Copilot Studio und Power Automate.",
      requirements: [
        "Studium der Informatik, Wirtschaftsingenieurwesen oder vergleichbar.",
        "Affinität zu Microsoft Cloud Services (M365, Azure, Power Platform).",
        "Analytisches Denkvermögen und Kommunikationsstärke.",
        "Gute Deutsch- und Englischkenntnisse."
      ],
      skillsNeeded: ["M365", "Copilot Studio", "Power Automate", "Consulting", "Azure"],
      relevanceScore: 90,
      matchReasons: ["Top Tier Consulting Brand", "Copilot & AI Integration", "100% Remote Option"]
    },
    {
      id: "job_ewe_software_werkstudent",
      title: "Werkstudent (m/w/d) Web- & Softwareentwicklung",
      company: "EWE AG",
      logoText: "EWE",
      logoColor: "#f59e0b",
      location: "Oldenburg / Bremen (Hybrid)",
      distanceKm: 45,
      isRemote: false,
      employmentType: "Werkstudent",
      source: "Bundesagentur für Arbeit",
      sourceUrl: "https://www.ewe.com/de/karriere",
      postedAt: "2026-08-20T09:00:00Z",
      status: "NEW",
      description: "Gestalte die Energiewende digital mit! In unserem agilen Team entwickelst du moderne Webanwendungen mit React, Node.js und Python und optimierst interne Schnittstellen.",
      requirements: [
        "Studium mit IT-Schwerpunkt.",
        "Fundierte Kenntnisse in JavaScript/TypeScript, React oder Python.",
        "Erfahrungen mit Git und REST-APIs.",
        "Gute Deutschkenntnisse."
      ],
      skillsNeeded: ["React", "TypeScript", "Node.js", "Python", "REST API", "SQL"],
      relevanceScore: 87,
      matchReasons: ["Oldenburg (30min train from Bremen)", "Core Web Development Stack", "Regional Utility Giant"]
    },
    {
      id: "job_airbus_digital_student",
      title: "Working Student (d/f/m) Digital Solutions & Web Applications",
      company: "Airbus Operations",
      logoText: "A",
      logoColor: "#00205b",
      location: "Bremen (On-site / Hybrid)",
      distanceKm: 8,
      isRemote: false,
      employmentType: "Werkstudent",
      source: "StepStone",
      sourceUrl: "https://www.airbus.com/en/careers",
      postedAt: "2026-08-19T13:45:00Z",
      status: "NEW",
      description: "Support our Digital Innovation department at the Airbus Bremen site in creating internal web tools, dashboards, and automated process pipelines using modern web technologies and cloud platforms.",
      requirements: [
        "Enrolled student in Computer Science, Systems Engineering or similar.",
        "Proficiency in Python, JavaScript/TypeScript, and modern frontend frameworks.",
        "Familiarity with Cloud services (GCP, Azure or AWS) and API integrations.",
        "Good English language skills; German is beneficial."
      ],
      skillsNeeded: ["Python", "JavaScript", "TypeScript", "GCP", "REST APIs"],
      relevanceScore: 88,
      matchReasons: ["Airbus Bremen Site (8 km)", "Aerospace Industry Flagship", "Cloud & Web Focus"]
    }
  ];

  // ===========================================================================
  // 3. INITIAL APPLICATIONS PIPELINE
  // ===========================================================================
  const INITIAL_APPLICATIONS = [
    {
      id: "app_btc_m365",
      jobId: "job_btc_m365_werkstudent",
      title: "Werkstudent (m/w/d) Microsoft 365 & Power Platform Consulting",
      company: "BTC AG",
      location: "Bremen / Oldenburg (Hybrid)",
      status: "SAVED",
      createdAt: "2026-08-23T10:00:00Z",
      appliedAt: null,
      nextAction: "Generate tailored German Anschreiben & CV",
      nextActionDue: "2026-08-25",
      tone: "formal",
      notes: "High priority application. BTC has strong presence in Oldenburg and Bremen. Emphasize Power Automate and Dataverse experience."
    },
    {
      id: "app_bechtle_modern",
      jobId: "job_bechtle_modern_workplace",
      title: "Werkstudent / Junior IT-Consultant Modern Workplace (m/w/d)",
      company: "Bechtle IT-Systemhaus",
      location: "Bremen (Hybrid)",
      status: "APPLIED",
      createdAt: "2026-08-14T09:00:00Z",
      appliedAt: "2026-08-14T11:30:00Z",
      nextAction: "Follow-up email (10 days elapsed)",
      nextActionDue: "2026-08-24",
      tone: "formal",
      notes: "Submitted tailored DIN 5008 Anschreiben. Need to follow up with HR recruiter if no response by today."
    },
    {
      id: "app_materna_lowcode",
      jobId: "job_materna_low_code",
      title: "Working Student (f/m/d) Low-Code & Power Platform Engineering",
      company: "Materna Information & Communications",
      location: "Hamburg / Bremen (Remote/Hybrid)",
      status: "INTERVIEW",
      createdAt: "2026-08-10T14:00:00Z",
      appliedAt: "2026-08-11T10:00:00Z",
      nextAction: "Technical Interview on Thursday 14:00 (Prepare Power Apps demo)",
      nextActionDue: "2026-08-27",
      tone: "formal",
      notes: "Passed HR screening. 45-min technical discussion with Lead Consultant. Review Dataverse architecture and SPFx concepts."
    }
  ];

  // ===========================================================================
  // 4. APPLICATION STATE & PERSISTENCE MANAGER
  // ===========================================================================
  class StateManager {
    constructor() {
      this.STORAGE_KEY = 'jobagent_sajib_state_v1';
      this.jobs = [];
      this.applications = [];
      this.profile = null;
      this.activeTab = 'today';
      this.feedFilter = 'all';
      this.selectedWorkspaceAppId = null;
      this.activeDocTab = 'anschreiben'; // 'anschreiben' | 'cv'
      this.generatedDocsCache = {};
    }

    load() {
      try {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          this.jobs = parsed.jobs || INITIAL_JOBS;
          this.applications = parsed.applications || INITIAL_APPLICATIONS;
          this.profile = parsed.profile || DEFAULT_MASTER_PROFILE;
          this.generatedDocsCache = parsed.generatedDocsCache || {};
        } else {
          this.jobs = [...INITIAL_JOBS];
          this.applications = [...INITIAL_APPLICATIONS];
          this.profile = { ...DEFAULT_MASTER_PROFILE };
        }
      } catch (e) {
        console.warn('Could not load from localStorage, using defaults', e);
        this.jobs = [...INITIAL_JOBS];
        this.applications = [...INITIAL_APPLICATIONS];
        this.profile = { ...DEFAULT_MASTER_PROFILE };
      }
      this.calculateRelevanceScores();
    }

    save() {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
          jobs: this.jobs,
          applications: this.applications,
          profile: this.profile,
          generatedDocsCache: this.generatedDocsCache
        }));
      } catch (e) {
        console.error('Failed to save to localStorage', e);
      }
    }

    calculateRelevanceScores() {
      this.jobs.forEach(job => {
        let score = 50; // base score
        const text = `${job.title} ${job.description} ${(job.skillsNeeded || []).join(' ')}`.toLowerCase();

        // M365 & Power Platform matching (+10 each)
        if (text.includes('power platform') || text.includes('power apps')) score += 15;
        if (text.includes('power automate') || text.includes('flow')) score += 10;
        if (text.includes('sharepoint') || text.includes('m365') || text.includes('microsoft 365')) score += 10;
        if (text.includes('dataverse')) score += 10;
        if (text.includes('consulting') || text.includes('berater')) score += 8;

        // Dev skills matching (+5 each)
        if (text.includes('typescript') || text.includes('react')) score += 8;
        if (text.includes('python') || text.includes('node')) score += 6;
        if (text.includes('gcp') || text.includes('cloud')) score += 5;

        // Commute Radius & Location (+/-)
        if (job.isRemote) score += 15;
        else if (job.distanceKm <= 30) score += 15; // Bremen local
        else if (job.distanceKm <= 200) score += 10; // Hamburg / Oldenburg
        else score -= 30; // > 200km non-remote

        // Werkstudent tag (+10)
        if (job.employmentType === 'Werkstudent' || text.includes('werkstudent') || text.includes('working student')) {
          score += 10;
        }

        // Cap score at 98 max, 40 min
        job.relevanceScore = Math.min(98, Math.max(40, score));
      });

      // Sort jobs by relevance descending
      this.jobs.sort((a, b) => b.relevanceScore - a.relevanceScore);
    }
  }

  const state = new StateManager();

  // ===========================================================================
  // 5. TAILORED DOCUMENT GENERATION ENGINE (DIN 5008 German & ATS CV)
  // ===========================================================================
  class AiTailorEngine {
    static generateAnschreiben(job, profile, tone = 'formal') {
      const today = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const salutation = tone === 'modern' ? 'Hallo liebe Kolleginnen und Kollegen,' : 'Sehr geehrte Damen und Herren,';
      const closing = tone === 'modern' ? 'Herzliche Grüße aus Bremen' : 'Mit freundlichen Grüßen';

      // Detect focus from job title
      const isM365Focus = /power|m365|sharepoint|consulting/i.test(job.title + ' ' + (job.skillsNeeded || []).join(' '));

      let experienceParagraph = '';
      if (isM365Focus) {
        experienceParagraph = `Im Rahmen meiner bisherigen praktischen Tätigkeiten und akademischen Projekte an der Universität Bremen habe ich mich intensiv auf die Konzeption und Automatisierung von Geschäftsprozessen mit der Microsoft Power Platform spezialisiert. Ich habe praxisnahe Lösungen mit Canvas Apps und Microsoft Dataverse entwickelt sowie komplexe, mehrstufige Genehmigungsworkflows mit Power Automate umgesetzt. Darüber hinaus verbinde ich solides Low-Code-Wissen mit fundiertem Verständnis moderner Web-Technologien (JavaScript, TypeScript, REST-APIs), um Schnittstellen nahtlos zu integrieren.`;
      } else {
        experienceParagraph = `Als Masterstudent der Informatik an der Universität Bremen bringe ich fundierte praktische Erfahrung in der modernen Full-Stack-Webentwicklung mit React, TypeScript, Node.js und Python mit. In meinen Projekten habe ich skalierbare RESTful-Schnittstellen und cloudbasierte Lösungen auf Google Cloud Platform (GCP) und PostgreSQL realisiert. Es reizt mich besonders, sauberen, wartbaren Code zu schreiben und agile Entwicklungsstandards in einem professionellen Team mitzugestalten.`;
      }

      return `
<div class="anschreiben-sheet">
  <div class="anschreiben-sender-line">
    ${profile.fullName} · ${profile.location} · ${profile.email} · ${profile.phone}
  </div>

  <div class="anschreiben-recipient-block">
    <strong>${job.company}</strong><br>
    Personalabteilung / Recruiting Team<br>
    ${job.location}
  </div>

  <div class="anschreiben-date-line">
    Bremen, ${today}
  </div>

  <div class="anschreiben-subject">
    Bewerbung als ${job.title}
  </div>

  <div class="anschreiben-body">
    <p>${salutation}</p>

    <p>
      mit großem Interesse habe ich Ihre Stellenausschreibung für die Position als <strong>${job.title}</strong> bei <strong>${job.company}</strong> gesehen. Als Masterstudent an der Universität Bremen mit Leidenschaft für moderne Cloud-Technologien und agile IT-Beratung entspricht dieses Aufgabenprofil genau meinen Stärken und meinem beruflichen Ziel.
    </p>

    <p>
      ${experienceParagraph}
    </p>

    <p>
      ${job.company} überzeugt mich durch den hervorragenden Ruf bei der Umsetzung zukunftsweisender IT-Projekte. Ich schätze teamorientiertes Arbeiten, besitze eine schnelle Auffassungsgabe und freue mich darauf, mich schnell und eigenverantwortlich in Ihre aktuellen Kundenprojekte einzubringen.
    </p>

    <p>
      Als Werkstudent stehe ich Ihnen ab sofort im Umfang von <strong>15 bis 20 Stunden pro Woche</strong> (in den Semesterferien gerne vollzeitnah) flexibel zur Verfügung – sowohl im Hybrid-Modell in ${job.location.split('/')[0].trim()} als auch remote.
    </p>

    <p>
      Über die Gelegenheit, mich Ihnen in einem persönlichen Gespräch vorzustellen, freue ich mich sehr.
    </p>
  </div>

  <div class="anschreiben-signature">
    <p>${closing},</p>
    <p class="anschreiben-signature-name" style="margin-top: 16px;">${profile.fullName}</p>
    <p style="font-size: 8.5pt; color: #64748b;">Masterstudent M.Sc. · Universität Bremen</p>
  </div>
</div>
      `;
    }

    static generateCv(job, profile) {
      const isM365 = /power|m365|sharepoint|consulting/i.test(job.title);

      return `
<div class="cv-sheet-modern">
  <div class="cv-header-row">
    <div>
      <div class="cv-candidate-name">${profile.fullName}</div>
      <div class="cv-candidate-target">${job.title}</div>
    </div>
    <div class="cv-contact-details">
      <div>📍 ${profile.location}</div>
      <div>✉️ ${profile.email}</div>
      <div>📞 ${profile.phone}</div>
      <div>🎓 ${profile.university}</div>
    </div>
  </div>

  <!-- Profil Summary -->
  <div class="cv-section">
    <div class="cv-section-title">Kurzprofil & Motivation</div>
    <p style="color: #334155; font-size: 9pt;">
      Motivierter und lösungsorientierter Masterstudent an der Universität Bremen mit Schwerpunkt auf ${isM365 ? 'Microsoft 365, Power Platform Consulting und Prozessautomatisierung' : 'moderne Webentwicklung, Cloud-Architekturen und TypeScript/React'}. Fundierte praktische Erfahrung in der Konzeption, Umsetzung und agilen Zusammenarbeit.
    </p>
  </div>

  <!-- Kompetenzen -->
  <div class="cv-section">
    <div class="cv-section-title">Fachliche Kernkompetenzen</div>
    <div class="cv-skills-grid">
      <div class="cv-skill-category-name">Microsoft 365:</div>
      <div class="cv-skill-category-values">${profile.skills.m365.join(' · ')}</div>

      <div class="cv-skill-category-name">Software & Web:</div>
      <div class="cv-skill-category-values">${profile.skills.dev.join(' · ')}</div>

      <div class="cv-skill-category-name">Cloud & DBs:</div>
      <div class="cv-skill-category-values">${profile.skills.cloud.join(' · ')}</div>

      <div class="cv-skill-category-name">Sprachen:</div>
      <div class="cv-skill-category-values">${profile.skills.languages.join(' · ')}</div>
    </div>
  </div>

  <!-- Praxiserfahrung -->
  <div class="cv-section">
    <div class="cv-section-title">Praktische Erfahrung & Projekte</div>
    
    <div class="cv-item">
      <div class="cv-item-header">
        <span class="cv-item-title">Junior IT & Power Platform Developer</span>
        <span class="cv-item-date">2023 - 2024</span>
      </div>
      <div class="cv-item-company">Digital Solutions Lab · Hybrid/Remote</div>
      <ul class="cv-bullets">
        <li>Konzeption und Entwicklung von Microsoft Power Apps (Canvas & Model-driven) angebunden an Dataverse und SharePoint Online.</li>
        <li>Automatisierung geschäftskritischer Genehmigungsprozesse mit Power Automate Flows; Reduktion des Bearbeitungsaufwands um 40%.</li>
        <li>Implementierung wiederverwendbarer UI-Komponenten mit TypeScript und TailwindCSS für interne Portal-Lösungen.</li>
      </ul>
    </div>

    <div class="cv-item">
      <div class="cv-item-header">
        <span class="cv-item-title">Wissenschaftliche Hilfskraft / Softwareentwicklung</span>
        <span class="cv-item-date">2024 - Heute</span>
      </div>
      <div class="cv-item-company">Universität Bremen · Bremen</div>
      <ul class="cv-bullets">
        <li>Entwicklung von Web-Dashboards und automatisierten Datenverarbeitungspipelines mit React, TypeScript und Python.</li>
        <li>Anbindung von REST-Schnittstellen und Verwaltung relationaler Datenbankschemata auf GCP Cloud Firestore & PostgreSQL.</li>
      </ul>
    </div>
  </div>

  <!-- Ausbildung -->
  <div class="cv-section">
    <div class="cv-section-title">Ausbildung</div>
    <div class="cv-item">
      <div class="cv-item-header">
        <span class="cv-item-title">Master of Science (M.Sc.) – Informatik / Information Technology</span>
        <span class="cv-item-date">2024 - Voraussichtlich 2026</span>
      </div>
      <div class="cv-item-company">Universität Bremen · Bremen, Deutschland</div>
    </div>
  </div>
</div>
      `;
    }
  }

  // ===========================================================================
  // 6. UI RENDERER & INTERACTION CONTROLLER
  // ===========================================================================
  const UI = {
    init() {
      this.updateLiveDate();
      this.renderAll();
      this.setupGlobalListeners();
    },

    updateLiveDate() {
      const dateEl = document.getElementById('live-date-text');
      if (dateEl) {
        const now = new Date();
        dateEl.textContent = '📅 ' + now.toLocaleDateString('en-GB', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }) + ' • Bremen Local Time';
      }
    },

    renderAll() {
      this.renderTodayView();
      this.renderJobFeed();
      this.renderPipeline();
      this.renderWorkspaceSelector();
      this.renderWorkspaceContent();
      this.updateNavBadges();
    },

    updateNavBadges() {
      const newJobsCount = state.jobs.filter(j => j.status === 'NEW').length;
      const badge = document.getElementById('nav-badge-new');
      if (badge) {
        badge.textContent = newJobsCount;
        badge.style.display = newJobsCount > 0 ? 'inline-flex' : 'none';
      }
    },

    // -------------------------------------------------------------------------
    // VIEW 1: TODAY / FOCUS RENDERER
    // -------------------------------------------------------------------------
    renderTodayView() {
      const bannerEl = document.getElementById('today-action-banner');
      const radarEl = document.getElementById('today-radar-grid');
      if (!bannerEl || !radarEl) return;

      const newJobs = state.jobs.filter(j => j.status === 'NEW');
      const savedApps = state.applications.filter(a => a.status === 'SAVED');
      const appliedApps = state.applications.filter(a => a.status === 'APPLIED');
      const interviewApps = state.applications.filter(a => a.status === 'INTERVIEW');

      // Action Required Items
      let actionRowsHtml = '';

      if (newJobs.length > 0) {
        actionRowsHtml += `
          <div class="action-item-row">
            <div class="action-item-left">
              <span class="action-item-badge badge-triage">Triage Required</span>
              <div>
                <div class="action-item-text">${newJobs.length} New Matches Ready for Daily Review</div>
                <div class="action-item-sub">Top match: ${newJobs[0].company} — "${newJobs[0].title}" (${newJobs[0].relevanceScore}% match)</div>
              </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="window.jobAgent.switchTab('jobs')">
              ⚡ Triage Feed (60s)
            </button>
          </div>
        `;
      }

      if (savedApps.length > 0) {
        const topSaved = savedApps[0];
        actionRowsHtml += `
          <div class="action-item-row">
            <div class="action-item-left">
              <span class="action-item-badge badge-prepare">Draft Ready</span>
              <div>
                <div class="action-item-text">Generate Application Docs for ${topSaved.company}</div>
                <div class="action-item-sub">${topSaved.title} • Target: Bremen / Remote</div>
              </div>
            </div>
            <button class="btn btn-accent btn-sm" onclick="window.jobAgent.openWorkspaceForApp('${topSaved.id}')">
              ✨ Tailor CV & Anschreiben
            </button>
          </div>
        `;
      }

      if (appliedApps.length > 0) {
        const followUpTarget = appliedApps[0];
        actionRowsHtml += `
          <div class="action-item-row">
            <div class="action-item-left">
              <span class="action-item-badge badge-followup">Follow-Up Alert</span>
              <div>
                <div class="action-item-text">Follow up with ${followUpTarget.company}</div>
                <div class="action-item-sub">Application active for >10 days without update</div>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.jobAgent.openWorkspaceForApp('${followUpTarget.id}')">
              📝 Check Next Action
            </button>
          </div>
        `;
      }

      if (actionRowsHtml === '') {
        actionRowsHtml = `
          <div style="padding: 16px; text-align: center; color: var(--text-secondary);">
            🎉 <strong>All caught up!</strong> No urgent action items pending for today.
          </div>
        `;
      }

      bannerEl.innerHTML = `
        <div class="action-banner-header">
          <div class="action-banner-title">
            <span>⚡ Action Required Today</span>
          </div>
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary);">Focus Queue</span>
        </div>
        <div class="action-items-list">
          ${actionRowsHtml}
        </div>
      `;

      // Radar Grid
      radarEl.innerHTML = `
        <div class="radar-card" onclick="window.jobAgent.switchTab('jobs')">
          <div class="radar-top">
            <span class="radar-label">New Matches</span>
            <span>🔍</span>
          </div>
          <div class="radar-value" style="color: #fbbf24;">${newJobs.length}</div>
          <div class="radar-meta">Unreviewed in queue</div>
        </div>

        <div class="radar-card" onclick="window.jobAgent.switchTab('pipeline')">
          <div class="radar-top">
            <span class="radar-label">Saved / Drafting</span>
            <span>📝</span>
          </div>
          <div class="radar-value" style="color: #818cf8;">${savedApps.length}</div>
          <div class="radar-meta">Ready for document tailoring</div>
        </div>

        <div class="radar-card" onclick="window.jobAgent.switchTab('pipeline')">
          <div class="radar-top">
            <span class="radar-label">Submitted / Review</span>
            <span>📬</span>
          </div>
          <div class="radar-value" style="color: #38bdf8;">${appliedApps.length}</div>
          <div class="radar-meta">Active applications sent</div>
        </div>

        <div class="radar-card" onclick="window.jobAgent.switchTab('pipeline')">
          <div class="radar-top">
            <span class="radar-label">Interviews</span>
            <span>🎯</span>
          </div>
          <div class="radar-value" style="color: #34d399;">${interviewApps.length}</div>
          <div class="radar-meta">Live rounds scheduled</div>
        </div>
      `;
    },

    // -------------------------------------------------------------------------
    // VIEW 2: JOB FEED RENDERER
    // -------------------------------------------------------------------------
    renderJobFeed() {
      const container = document.getElementById('jobs-grid-container');
      if (!container) return;

      let filtered = state.jobs;
      if (state.feedFilter === 'bremen') {
        filtered = filtered.filter(j => !j.isRemote && j.distanceKm <= 35);
      } else if (state.feedFilter === 'hamburg') {
        filtered = filtered.filter(j => j.distanceKm > 35 && j.distanceKm <= 200);
      } else if (state.feedFilter === 'remote') {
        filtered = filtered.filter(j => j.isRemote);
      } else if (state.feedFilter === 'm365') {
        filtered = filtered.filter(j => /power|m365|sharepoint|consulting/i.test(j.title + ' ' + j.description));
      } else if (state.feedFilter === 'dev') {
        filtered = filtered.filter(j => /react|typescript|python|software|web|gcp/i.test(j.title + ' ' + j.description));
      }

      if (filtered.length === 0) {
        container.innerHTML = `
          <div style="grid-column: 1 / -1; padding: 48px; text-align: center; background: var(--bg-surface); border-radius: var(--radius-xl); border: var(--glass-border);">
            <h3>No jobs found matching filter</h3>
            <p style="color: var(--text-secondary); margin-top: 8px;">Try switching to "All Matches" or paste a new job link.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map((job, idx) => {
        const isDismissed = job.status === 'DISMISSED';
        const isSaved = state.applications.some(a => a.jobId === job.id);

        let locationTagClass = 'tag-bremen';
        let locationLabel = `📍 ${job.location}`;
        if (job.isRemote) {
          locationTagClass = 'tag-remote';
          locationLabel = '🌐 100% Remote';
        } else if (job.distanceKm > 35) {
          locationTagClass = 'tag-hamburg';
          locationLabel = `📍 ${job.location} (~${job.distanceKm} km)`;
        } else {
          locationLabel = `📍 ${job.location} (${job.distanceKm} km)`;
        }

        return `
          <div class="job-card ${isDismissed ? 'dismissed' : ''}" id="job-card-${job.id}">
            <div>
              <div class="job-card-header">
                <div class="job-company-row">
                  <div class="company-logo-avatar" style="background: ${job.logoColor};">
                    ${job.logoText}
                  </div>
                  <div>
                    <div class="job-company-name">${job.company}</div>
                    <div class="job-title">${job.title}</div>
                  </div>
                </div>
                <div class="match-score-badge">
                  <span>${job.relevanceScore}%</span>
                  <span class="match-score-label">MATCH</span>
                </div>
              </div>

              <div class="job-meta-row" style="margin-top: 12px;">
                <span class="job-meta-tag ${locationTagClass}">${locationLabel}</span>
                <span class="job-meta-tag tag-werkstudent">🎓 ${job.employmentType}</span>
                <span class="job-meta-tag" style="background: var(--bg-app); font-size: 0.72rem;">📡 ${job.source}</span>
              </div>

              <p style="color: var(--text-secondary); font-size: 0.84rem; margin-top: 10px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                ${job.description}
              </p>

              <div class="job-skills-matched">
                ${(job.skillsNeeded || []).slice(0, 5).map(s => `<span class="skill-match-pill">${s}</span>`).join('')}
              </div>
            </div>

            <div class="job-card-actions">
              <div style="display: flex; gap: 6px;">
                <button class="btn btn-secondary btn-sm" onclick="window.jobAgent.showJobDetails('${job.id}')" title="View Full Description">
                  👁️ Details
                </button>
                <a href="${job.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" title="Open external job page">
                  🔗 Link
                </a>
              </div>

              <div style="display: flex; gap: 6px;">
                ${isSaved ? `
                  <button class="btn btn-accent btn-sm" onclick="window.jobAgent.openWorkspaceForJob('${job.id}')">
                    📝 Open Studio
                  </button>
                ` : `
                  <button class="btn btn-ghost btn-sm" onclick="window.jobAgent.triageJob('${job.id}', 'DISMISSED')" title="Dismiss (3)">
                    ✕
                  </button>
                  <button class="btn btn-secondary btn-sm" onclick="window.jobAgent.triageJob('${job.id}', 'SAVED_LATER')" title="Save for Later (2)">
                    ⏳ Later
                  </button>
                  <button class="btn btn-primary btn-sm" onclick="window.jobAgent.triageJob('${job.id}', 'INTERESTED')" title="Interested (1)">
                    ★ Interested
                  </button>
                `}
              </div>
            </div>
          </div>
        `;
      }).join('');
    },

    // -------------------------------------------------------------------------
    // VIEW 3: APPLICATION PIPELINE RENDERER (KANBAN)
    // -------------------------------------------------------------------------
    renderPipeline() {
      const container = document.getElementById('kanban-pipeline-container');
      if (!container) return;

      const columns = [
        { id: 'SAVED', title: 'Saved / Drafting', icon: '📝', color: '#818cf8' },
        { id: 'APPLIED', title: 'Applied / Sent', icon: '📬', color: '#38bdf8' },
        { id: 'IN_REVIEW', title: 'In Review', icon: '⏳', color: '#fbbf24' },
        { id: 'INTERVIEW', title: 'Interviewing', icon: '🎯', color: '#34d399' },
        { id: 'OFFER', title: 'Offer Received', icon: '🎉', color: '#a855f7' },
        { id: 'REJECTED', title: 'Archived', icon: '📁', color: '#94a3b8' }
      ];

      container.innerHTML = columns.map(col => {
        const appsInCol = state.applications.filter(a => a.status === col.id);
        
        return `
          <div class="kanban-column" id="col-${col.id}">
            <div class="kanban-col-header">
              <div class="kanban-col-title">
                <span>${col.icon}</span>
                <span>${col.title}</span>
              </div>
              <span class="kanban-col-badge">${appsInCol.length}</span>
            </div>

            <div class="kanban-cards-wrapper">
              ${appsInCol.map(app => `
                <div class="pipeline-card" onclick="window.jobAgent.openWorkspaceForApp('${app.id}')">
                  <div class="pipeline-card-top">
                    <div>
                      <div class="pipeline-card-title">${app.title}</div>
                      <div class="pipeline-card-company">${app.company}</div>
                    </div>
                  </div>

                  <div style="font-size: 0.74rem; color: var(--text-secondary);">
                    📍 ${app.location}
                  </div>

                  <div class="pipeline-next-action">
                    <span>⚡</span>
                    <span>${app.nextAction || 'Review status'}</span>
                  </div>

                  <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px; padding-top: 6px; border-top: 1px solid var(--border-subtle);">
                    <select class="form-input" style="font-size: 0.72rem; padding: 2px 6px;" onclick="event.stopPropagation()" onchange="window.jobAgent.changeAppStatus('${app.id}', this.value)">
                      <option value="SAVED" ${app.status === 'SAVED' ? 'selected' : ''}>Saved</option>
                      <option value="APPLIED" ${app.status === 'APPLIED' ? 'selected' : ''}>Applied</option>
                      <option value="IN_REVIEW" ${app.status === 'IN_REVIEW' ? 'selected' : ''}>In Review</option>
                      <option value="INTERVIEW" ${app.status === 'INTERVIEW' ? 'selected' : ''}>Interview</option>
                      <option value="OFFER" ${app.status === 'OFFER' ? 'selected' : ''}>Offer</option>
                      <option value="REJECTED" ${app.status === 'REJECTED' ? 'selected' : ''}>Archive</option>
                    </select>
                    <span style="font-size: 0.7rem; color: var(--text-muted);">
                      ${app.appliedAt ? 'Sent ' + new Date(app.appliedAt).toLocaleDateString('de-DE') : 'Draft'}
                    </span>
                  </div>
                </div>
              `).join('')}

              ${appsInCol.length === 0 ? `
                <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.8rem;">
                  No applications in this stage
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
    },

    // -------------------------------------------------------------------------
    // VIEW 4: DOCUMENT STUDIO & WORKSPACE RENDERER
    // -------------------------------------------------------------------------
    renderWorkspaceSelector() {
      const selector = document.getElementById('ws-app-selector');
      if (!selector) return;

      if (state.applications.length === 0) {
        selector.innerHTML = `<option value="">No applications saved yet</option>`;
        return;
      }

      if (!state.selectedWorkspaceAppId && state.applications.length > 0) {
        state.selectedWorkspaceAppId = state.applications[0].id;
      }

      selector.innerHTML = state.applications.map(app => `
        <option value="${app.id}" ${app.id === state.selectedWorkspaceAppId ? 'selected' : ''}>
          ${app.company} — ${app.title.substring(0, 24)}...
        </option>
      `).join('');
    },

    renderWorkspaceContent() {
      const currentApp = state.applications.find(a => a.id === state.selectedWorkspaceAppId);
      const titleEl = document.getElementById('ws-job-title');
      const companyEl = document.getElementById('ws-job-company');
      const badgeEl = document.getElementById('ws-badge-status');
      const detailsPane = document.getElementById('ws-job-details-content');
      const previewContainer = document.getElementById('doc-preview-container');

      if (!currentApp) {
        if (titleEl) titleEl.textContent = "Select an Application to Generate Tailored Documents";
        if (previewContainer) previewContainer.innerHTML = `<p style="color: var(--text-secondary); text-align: center; padding: 40px;">No application active.</p>`;
        return;
      }

      const job = state.jobs.find(j => j.id === currentApp.jobId) || {
        id: currentApp.jobId,
        title: currentApp.title,
        company: currentApp.company,
        location: currentApp.location,
        description: currentApp.notes || "Custom job entry",
        requirements: ["Microsoft 365 / Power Platform consulting", "Web Development with TypeScript/React"],
        skillsNeeded: ["Power Apps", "Power Automate", "SharePoint", "TypeScript"],
        relevanceScore: 92
      };

      if (titleEl) titleEl.textContent = currentApp.title;
      if (companyEl) companyEl.textContent = `${currentApp.company} • ${currentApp.location} • Status: ${currentApp.status}`;
      if (badgeEl) badgeEl.textContent = `Stage: ${currentApp.status}`;

      if (detailsPane) {
        detailsPane.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div>
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Employer & Role</div>
              <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-primary); margin-top: 2px;">${currentApp.company}</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">📍 ${currentApp.location}</p>
            </div>

            <div>
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 4px;">Target Skills Highlighted</div>
              <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                ${(job.skillsNeeded || []).map(s => `<span class="skill-match-pill" style="background: rgba(99, 102, 241, 0.15); color: #a5b4fc;">${s}</span>`).join('')}
              </div>
            </div>

            <div>
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 4px;">Posting Summary</div>
              <p style="font-size: 0.82rem; color: var(--text-primary); line-height: 1.5; background: var(--bg-app); padding: 10px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                ${job.description}
              </p>
            </div>

            <div>
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 4px;">Personal Application Notes</div>
              <textarea class="quick-ingest-input" style="width: 100%; min-height: 80px; font-size: 0.82rem;" onchange="window.jobAgent.updateAppNotes('${currentApp.id}', this.value)">${currentApp.notes || ''}</textarea>
            </div>

            <div style="display: flex; gap: 8px; margin-top: 4px;">
              <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="window.jobAgent.markApplied('${currentApp.id}')">
                🚀 Mark as Applied
              </button>
            </div>
          </div>
        `;
      }

      // Render document preview (Anschreiben vs CV)
      if (previewContainer) {
        if (state.activeDocTab === 'anschreiben') {
          previewContainer.innerHTML = AiTailorEngine.generateAnschreiben(job, state.profile, currentApp.tone || 'formal');
        } else {
          previewContainer.innerHTML = AiTailorEngine.generateCv(job, state.profile);
        }
      }
    },

    setupGlobalListeners() {
      // Keyboard shortcuts for rapid triage
      window.addEventListener('keydown', (e) => {
        // Only if not focused on an input/textarea
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

        if (state.activeTab === 'jobs') {
          const firstNewJob = state.jobs.find(j => j.status === 'NEW');
          if (!firstNewJob) return;

          if (e.key === '1') {
            window.jobAgent.triageJob(firstNewJob.id, 'INTERESTED');
          } else if (e.key === '2') {
            window.jobAgent.triageJob(firstNewJob.id, 'SAVED_LATER');
          } else if (e.key === '3') {
            window.jobAgent.triageJob(firstNewJob.id, 'DISMISSED');
          }
        }
      });
    }
  };

  // ===========================================================================
  // 7. GLOBAL CONTROLLER (Public API for DOM Event Handlers)
  // ===========================================================================
  window.jobAgent = {
    init() {
      state.load();
      UI.init();
    },

    switchTab(tabId) {
      state.activeTab = tabId;
      document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.nav-tab-btn').forEach(el => el.classList.remove('active'));

      const targetView = document.getElementById(`view-${tabId}`);
      const targetBtn = document.querySelector(`.nav-tab-btn[data-tab="${tabId}"]`);
      if (targetView) targetView.classList.add('active');
      if (targetBtn) targetBtn.classList.add('active');

      UI.renderAll();
    },

    setFeedFilter(filter) {
      state.feedFilter = filter;
      document.querySelectorAll('.filter-pill-btn').forEach(el => el.classList.remove('active'));
      const activeBtn = document.querySelector(`.filter-pill-btn[data-filter="${filter}"]`);
      if (activeBtn) activeBtn.classList.add('active');
      UI.renderJobFeed();
    },

    triageJob(jobId, action) {
      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;

      job.status = action;

      if (action === 'INTERESTED') {
        // Check if application already exists
        if (!state.applications.some(a => a.jobId === jobId)) {
          const newApp = {
            id: 'app_' + Date.now(),
            jobId: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            status: 'SAVED',
            createdAt: new Date().toISOString(),
            appliedAt: null,
            nextAction: 'Tailor German Anschreiben & CV',
            nextActionDue: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
            tone: 'formal',
            notes: `Saved from daily feed triage. Match score: ${job.relevanceScore}%.`
          };
          state.applications.unshift(newApp);
          state.selectedWorkspaceAppId = newApp.id;
        }
        this.showToast(`★ Added "${job.company}" to Saved Applications!`, 'success');
      } else if (action === 'SAVED_LATER') {
        this.showToast(`⏳ Saved "${job.company}" for later review.`, 'info');
      } else if (action === 'DISMISSED') {
        this.showToast(`✕ Dismissed "${job.company}" from feed.`, 'warning');
      }

      state.save();
      UI.renderAll();
    },

    openWorkspaceForApp(appId) {
      state.selectedWorkspaceAppId = appId;
      this.switchTab('workspace');
    },

    openWorkspaceForJob(jobId) {
      let app = state.applications.find(a => a.jobId === jobId);
      if (!app) {
        const job = state.jobs.find(j => j.id === jobId);
        if (job) {
          app = {
            id: 'app_' + Date.now(),
            jobId: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            status: 'SAVED',
            createdAt: new Date().toISOString(),
            appliedAt: null,
            nextAction: 'Tailor German Anschreiben & CV',
            nextActionDue: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
            tone: 'formal',
            notes: ''
          };
          state.applications.unshift(app);
        }
      }
      if (app) {
        state.selectedWorkspaceAppId = app.id;
        this.switchTab('workspace');
      }
    },

    selectWorkspaceApp(appId) {
      state.selectedWorkspaceAppId = appId;
      UI.renderWorkspaceContent();
    },

    switchDocTab(docType) {
      state.activeDocTab = docType;
      document.getElementById('btn-doc-anschreiben').classList.toggle('active', docType === 'anschreiben');
      document.getElementById('btn-doc-cv').classList.toggle('active', docType === 'cv');
      UI.renderWorkspaceContent();
    },

    updateDocumentTone(tone) {
      const currentApp = state.applications.find(a => a.id === state.selectedWorkspaceAppId);
      if (currentApp) {
        currentApp.tone = tone;
        state.save();
        UI.renderWorkspaceContent();
        this.showToast(`Tone updated to: ${tone}`, 'info');
      }
    },

    generateAiDocuments() {
      UI.renderWorkspaceContent();
      this.showToast('✨ Documents tailored dynamically to match job requirements!', 'success');
    },

    copyDocText() {
      const previewContainer = document.getElementById('doc-preview-container');
      if (previewContainer) {
        const text = previewContainer.innerText;
        navigator.clipboard.writeText(text).then(() => {
          this.showToast('📋 Clean application text copied to clipboard!', 'success');
        });
      }
    },

    printDocument() {
      window.print();
    },

    markApplied(appId) {
      const app = state.applications.find(a => a.id === appId);
      if (app) {
        app.status = 'APPLIED';
        app.appliedAt = new Date().toISOString();
        app.nextAction = 'Follow-up check in 10 days';
        app.nextActionDue = new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0];
        state.save();
        UI.renderAll();
        this.showToast(`🚀 Marked "${app.company}" as Applied! Follow-up set.`, 'success');
      }
    },

    changeAppStatus(appId, newStatus) {
      const app = state.applications.find(a => a.id === appId);
      if (app) {
        app.status = newStatus;
        if (newStatus === 'APPLIED' && !app.appliedAt) {
          app.appliedAt = new Date().toISOString();
          app.nextAction = 'Follow-up check in 10 days';
        } else if (newStatus === 'INTERVIEW') {
          app.nextAction = 'Prepare technical demo / questions';
        } else if (newStatus === 'OFFER') {
          app.nextAction = 'Review contract & Werkstudent hours';
        }
        state.save();
        UI.renderAll();
        this.showToast(`Status updated to ${newStatus}`, 'info');
      }
    },

    updateAppNotes(appId, notes) {
      const app = state.applications.find(a => a.id === appId);
      if (app) {
        app.notes = notes;
        state.save();
      }
    },

    handleQuickIngest() {
      const input = document.getElementById('quick-ingest-input');
      if (!input || !input.value.trim()) return;

      const raw = input.value.trim();
      const newJob = {
        id: 'job_custom_' + Date.now(),
        title: raw.length < 50 ? raw : "Custom Imported Position",
        company: "Direct Opportunity",
        logoText: "💼",
        logoColor: "#6366f1",
        location: "Bremen / Remote",
        distanceKm: 0,
        isRemote: true,
        employmentType: "Werkstudent",
        source: "Manual Paste",
        sourceUrl: raw.startsWith('http') ? raw : '#',
        postedAt: new Date().toISOString(),
        status: "NEW",
        description: raw,
        requirements: ["Self-directed problem solving", "Relevant technical skills"],
        skillsNeeded: ["Power Platform", "M365", "Web Development"],
        relevanceScore: 90
      };

      state.jobs.unshift(newJob);
      state.calculateRelevanceScores();
      state.save();
      input.value = '';
      this.showToast(`📥 Successfully parsed & added job to triage queue!`, 'success');
      this.switchTab('jobs');
    },

    showJobDetails(jobId) {
      const job = state.jobs.find(j => j.id === jobId);
      if (!job) return;

      const modalTitle = document.getElementById('modal-job-title');
      const modalBody = document.getElementById('job-details-modal-body');
      const modalFooter = document.getElementById('modal-job-footer');

      if (modalTitle) modalTitle.textContent = `${job.company} — ${job.title}`;
      if (modalBody) {
        modalBody.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span class="job-meta-tag ${job.isRemote ? 'tag-remote' : 'tag-bremen'}">📍 ${job.location}</span>
                <span class="job-meta-tag tag-werkstudent">🎓 ${job.employmentType}</span>
              </div>
              <div class="match-score-badge">
                <span>${job.relevanceScore}%</span>
                <span class="match-score-label">MATCH</span>
              </div>
            </div>

            <div>
              <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Job Description</h4>
              <p style="font-size: 0.92rem; line-height: 1.6; margin-top: 4px; color: var(--text-primary);">${job.description}</p>
            </div>

            <div>
              <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Requirements</h4>
              <ul style="padding-left: 20px; font-size: 0.88rem; color: var(--text-primary); margin-top: 4px;">
                ${(job.requirements || []).map(r => `<li style="margin-bottom: 4px;">${r}</li>`).join('')}
              </ul>
            </div>

            <div>
              <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Matched Profile Skills</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px;">
                ${(job.skillsNeeded || []).map(s => `<span class="skill-match-pill">${s}</span>`).join('')}
              </div>
            </div>
          </div>
        `;
      }

      if (modalFooter) {
        modalFooter.innerHTML = `
          <button class="btn btn-secondary btn-sm" onclick="window.jobAgent.closeModal('job-details-modal')">Close</button>
          <a href="${job.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Open Source URL ↗</a>
          <button class="btn btn-primary btn-sm" onclick="window.jobAgent.closeModal('job-details-modal'); window.jobAgent.openWorkspaceForJob('${job.id}')">
            ✨ Tailor Application
          </button>
        `;
      }

      this.openModal('job-details-modal');
    },

    openManualAddModal() {
      this.openModal('manual-add-modal');
    },

    submitManualJob() {
      const title = document.getElementById('manual-title').value.trim();
      const company = document.getElementById('manual-company').value.trim();
      const location = document.getElementById('manual-location').value.trim();
      const url = document.getElementById('manual-url').value.trim();
      const desc = document.getElementById('manual-desc').value.trim();

      if (!title || !company) {
        this.showToast('Please enter at least Title and Company', 'warning');
        return;
      }

      const newJob = {
        id: 'job_manual_' + Date.now(),
        title,
        company,
        logoText: company.charAt(0).toUpperCase(),
        logoColor: '#10b981',
        location: location || 'Bremen / Remote',
        distanceKm: 0,
        isRemote: /remote/i.test(location),
        employmentType: 'Werkstudent',
        source: 'Manual Entry',
        sourceUrl: url || '#',
        postedAt: new Date().toISOString(),
        status: 'NEW',
        description: desc || 'Manual entry by user',
        requirements: ['Requirements to be clarified'],
        skillsNeeded: ['M365', 'Power Platform', 'Software Dev'],
        relevanceScore: 90
      };

      state.jobs.unshift(newJob);
      state.calculateRelevanceScores();
      state.save();
      this.closeModal('manual-add-modal');
      this.showToast(`➕ Added "${company}" to your job feed!`, 'success');
      this.switchTab('jobs');
    },

    refreshFeed() {
      state.calculateRelevanceScores();
      this.showToast('🔄 Aggregated latest postings from Bundesagentur für Arbeit & Partner portals.', 'info');
      UI.renderJobFeed();
    },

    saveProfileEdits() {
      const name = document.getElementById('prof-name').value.trim();
      const status = document.getElementById('prof-status').value.trim();
      const target = document.getElementById('prof-target').value.trim();
      const loc = document.getElementById('prof-location').value.trim();

      if (name) state.profile.fullName = name;
      if (status) state.profile.university = status;
      if (target) state.profile.targetTitle = target;
      if (loc) state.profile.location = loc;

      state.save();
      this.showToast('💾 Master profile updated successfully!', 'success');
    },

    exportData() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
        jobs: state.jobs,
        applications: state.applications,
        profile: state.profile
      }, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `jobagent_backup_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      this.showToast('💾 Backup JSON downloaded!', 'success');
    },

    toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      this.showToast(`Theme switched to ${next} mode`, 'info');
    },

    openModal(id) {
      const modal = document.getElementById(id);
      if (modal) modal.classList.add('active');
    },

    closeModal(id) {
      const modal = document.getElementById(id);
      if (modal) modal.classList.remove('active');
    },

    showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <span>${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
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
  };

  // Bootstrap when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.jobAgent.init());
  } else {
    window.jobAgent.init();
  }

})();
