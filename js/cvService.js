/* ==============================================================================
   RoleCraft AI - Master CV & Profile Service (Phase 1)
   Firestore Schema: users/{userId}/master_cv
   ============================================================================== */

import { firestoreService } from './firestoreService.js';
import { authService } from './authService.js';

export const SAMPLE_MASTER_CV = {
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

class CvService {
  constructor() {
    this.masterCv = null;
    this.tailoredCvs = {}; // Keyed by jobId
    this.listeners = [];
  }

  async init() {
    const user = authService.currentUser;
    if (user) {
      const saved = await firestoreService.getMasterCv(user.uid);
      this.masterCv = saved || { ...SAMPLE_MASTER_CV };
    } else {
      this.masterCv = { ...SAMPLE_MASTER_CV };
    }
    this.notifyListeners();
    return this.masterCv;
  }

  onChange(callback) {
    this.listeners.push(callback);
    callback(this.masterCv);
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.masterCv));
  }

  async saveMasterCv(updatedCv) {
    this.masterCv = { ...updatedCv };
    const user = authService.currentUser;
    if (user) {
      await firestoreService.saveMasterCv(user.uid, this.masterCv);
    }
    this.notifyListeners();
    return this.masterCv;
  }

  resetToDefaultSample() {
    return this.saveMasterCv(JSON.parse(JSON.stringify(SAMPLE_MASTER_CV)));
  }

  exportAsJson() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.masterCv, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `master_cv_${(this.masterCv.personalInfo?.fullName || 'resume').replace(/\s+/g, '_')}.json`);
    dlAnchor.click();
  }

  importFromJson(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.personalInfo && parsed.experience) {
        return this.saveMasterCv(parsed);
      } else {
        throw new Error("Invalid CV JSON format. Must contain personalInfo and experience.");
      }
    } catch (e) {
      throw new Error("Failed to parse JSON file: " + e.message);
    }
  }

  setTailoredCv(jobId, tailoredCv) {
    this.tailoredCvs[jobId] = tailoredCv;
    localStorage.setItem(`rolecraft_tailored_${jobId}`, JSON.stringify(tailoredCv));
  }

  getTailoredCv(jobId) {
    if (this.tailoredCvs[jobId]) return this.tailoredCvs[jobId];
    const saved = localStorage.getItem(`rolecraft_tailored_${jobId}`);
    return saved ? JSON.parse(saved) : null;
  }
}

export const cvService = new CvService();
