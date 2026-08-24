/* ==============================================================================
   RoleCraft AI - Job Aggregator Service
   ============================================================================== */

import { firestoreService } from './firestoreService.js';
import { INITIAL_NORMALIZED_JOBS } from './mockJobsData.js';

class JobService {
  constructor() {
    this.jobs = [];
    this.filteredJobs = [];
    this.activeFilters = {
      keyword: '',
      source: 'all',
      isRemoteOnly: false,
      experienceLevel: 'all'
    };
    this.bookmarkedJobIds = new Set(this.loadBookmarks());
  }

  async init() {
    // 1. Load from Firestore / Local cache
    const stored = await firestoreService.getNormalizedJobs();
    if (stored && stored.length > 0) {
      this.jobs = stored;
    } else {
      // Seed initial normalized jobs
      this.jobs = await firestoreService.seedNormalizedJobs(INITIAL_NORMALIZED_JOBS);
    }

    // 2. Asynchronously try to fetch live feeds from public APIs
    this.fetchRemoteOkJobs().catch(e => console.log("RemoteOK feed notice:", e.message));
    this.fetchArbeitNowJobs().catch(e => console.log("ArbeitNow feed notice:", e.message));

    this.applyFilters();
    return this.jobs;
  }

  loadBookmarks() {
    try {
      const saved = localStorage.getItem('rolecraft_bookmarked_jobs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  toggleBookmark(jobId) {
    if (this.bookmarkedJobIds.has(jobId)) {
      this.bookmarkedJobIds.delete(jobId);
    } else {
      this.bookmarkedJobIds.add(jobId);
    }
    localStorage.setItem('rolecraft_bookmarked_jobs', JSON.stringify(Array.from(this.bookmarkedJobIds)));
    return this.bookmarkedJobIds.has(jobId);
  }

  isBookmarked(jobId) {
    return this.bookmarkedJobIds.has(jobId);
  }

  // Live Public API Connector: RemoteOK
  async fetchRemoteOkJobs() {
    try {
      const res = await fetch('https://remoteok.com/api', { headers: { 'Accept': 'application/json' } });
      if (!res.ok) return;
      const data = await res.json();
      
      const liveJobs = data.slice(1, 10).map(item => {
        const skills = (item.tags || []).slice(0, 7);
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
          salary: item.salary_min ? `$${item.salary_min.toLocaleString()} - $${(item.salary_max || item.salary_min * 1.3).toLocaleString()}` : "$120,000 - $160,000",
          source: "remoteok",
          sourceUrl: item.url || "https://remoteok.com",
          postedAt: item.date || new Date().toISOString(),
          description: item.description ? item.description.replace(/<[^>]*>?/gm, '').substr(0, 400) + '...' : "Exciting remote engineering opportunity.",
          requirements: skills.map(s => `Hands-on practical experience in ${s} and related modern tooling.`),
          extractedSkills: skills,
          atsKeywords: [...skills, "Agile", "Git", "Testing", "Remote", "Communication"]
        };
      });

      // Merge and save to firestore cache
      liveJobs.forEach(job => {
        if (!this.jobs.some(j => j.id === job.id)) {
          this.jobs.push(job);
          firestoreService.saveNormalizedJob(job);
        }
      });
      this.applyFilters();
    } catch (e) {
      console.log("Could not pull live RemoteOK feed (network/CORS):", e.message);
    }
  }

  // Live Public API Connector: ArbeitNow (European / Global Tech Jobs)
  async fetchArbeitNowJobs() {
    try {
      const res = await fetch('https://www.arbeitnow.com/api/job-board-api');
      if (!res.ok) return;
      const json = await res.json();
      if (!json.data) return;

      const liveJobs = json.data.slice(0, 8).map(item => {
        const skills = (item.tags || []).slice(0, 6);
        return {
          id: `arbeitnow_${item.slug || Math.random().toString(36).substr(2, 6)}`,
          title: item.title,
          company: item.company_name,
          logoText: item.company_name.substr(0, 2).toUpperCase(),
          logoColor: "#6366f1",
          location: item.location || "Remote / EU",
          isRemote: item.remote || false,
          jobType: (item.job_types && item.job_types[0]) || "Full-time",
          experienceLevel: "Senior",
          salary: "€80,000 - €120,000",
          source: "arbeitnow",
          sourceUrl: item.url,
          postedAt: new Date(item.created_at * 1000).toISOString(),
          description: item.description ? item.description.replace(/<[^>]*>?/gm, '').substr(0, 350) + '...' : "Join our engineering team.",
          requirements: skills.map(s => `Strong foundation and working proficiency in ${s}.`),
          extractedSkills: skills,
          atsKeywords: [...skills, "CI/CD", "Docker", "Agile", "TypeScript", "Problem Solving"]
        };
      });

      liveJobs.forEach(job => {
        if (!this.jobs.some(j => j.id === job.id)) {
          this.jobs.push(job);
          firestoreService.saveNormalizedJob(job);
        }
      });
      this.applyFilters();
    } catch (e) {
      console.log("Could not pull ArbeitNow live feed:", e.message);
    }
  }

  // Smart Custom Job Parser (Pastes URL or Text from LinkedIn, Indeed, etc.)
  parseAndAddCustomJob(inputText, sourceUrl = "") {
    if (!inputText || inputText.trim().length < 15) {
      throw new Error("Please provide a detailed job description or URL content.");
    }

    const lines = inputText.split('\n').map(l => l.trim()).filter(Boolean);
    const title = lines[0]?.length < 80 ? lines[0] : "Custom Software Engineer";
    const company = lines[1]?.length < 50 ? lines[1] : "Imported Company";

    // Extract potential tech skills & keywords using heuristic dictionary
    const dictionary = [
      "React", "Vue", "Angular", "TypeScript", "JavaScript", "Node.js", "Python", "Go", "Golang", "Rust", 
      "Java", "C#", ".NET", "C++", "Ruby", "PHP", "Kotlin", "Swift", "Flutter", "GraphQL", "REST", 
      "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "AWS", "GCP", "Azure", "Docker", 
      "Kubernetes", "Terraform", "CI/CD", "Git", "Agile", "Scrum", "TDD", "Jest", "Cypress", "Kafka", 
      "PyTorch", "TensorFlow", "LangChain", "RAG", "LLM", "Microservices", "System Design"
    ];

    const lower = inputText.toLowerCase();
    const extractedSkills = dictionary.filter(skill => {
      const reg = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return reg.test(lower);
    });

    const isRemote = /remote|work from home|wfh|anywhere/i.test(inputText);

    const newJob = {
      id: `custom_job_${Date.now()}`,
      title: title,
      company: company,
      logoText: company.substr(0, 2).toUpperCase(),
      logoColor: "#8b5cf6",
      location: isRemote ? "Remote / Worldwide" : "Location Specified in Posting",
      isRemote: isRemote,
      jobType: "Full-time",
      experienceLevel: /senior|lead|staff/i.test(inputText) ? "Senior" : "Mid-Level",
      salary: "$130,000 - $180,000 (Estimated)",
      source: "custom",
      sourceUrl: sourceUrl || "https://custom-job-link.com",
      postedAt: new Date().toISOString(),
      description: inputText.substr(0, 500) + '...',
      requirements: lines.filter(l => l.length > 20 && l.length < 150).slice(0, 5),
      extractedSkills: extractedSkills.length > 0 ? extractedSkills : ["Full-Stack", "JavaScript", "Problem Solving", "APIs"],
      atsKeywords: extractedSkills.length > 0 ? extractedSkills : ["Software Engineering", "Full-Stack", "System Design", "Agile", "Git"]
    };

    this.jobs.unshift(newJob);
    firestoreService.saveNormalizedJob(newJob);
    this.applyFilters();
    return newJob;
  }

  setFilters(filters) {
    this.activeFilters = { ...this.activeFilters, ...filters };
    this.applyFilters();
  }

  applyFilters() {
    const { keyword, source, isRemoteOnly, experienceLevel } = this.activeFilters;
    const term = (keyword || '').toLowerCase().trim();

    this.filteredJobs = this.jobs.filter(job => {
      // Keyword match (title, company, description, skills)
      if (term) {
        const matchesTitle = job.title.toLowerCase().includes(term);
        const matchesCompany = job.company.toLowerCase().includes(term);
        const matchesSkills = (job.extractedSkills || []).some(s => s.toLowerCase().includes(term));
        const matchesDesc = (job.description || '').toLowerCase().includes(term);
        if (!matchesTitle && !matchesCompany && !matchesSkills && !matchesDesc) {
          return false;
        }
      }

      // Source filter
      if (source !== 'all' && job.source.toLowerCase() !== source.toLowerCase()) {
        return false;
      }

      // Remote filter
      if (isRemoteOnly && !job.isRemote) {
        return false;
      }

      // Experience Level
      if (experienceLevel !== 'all' && job.experienceLevel.toLowerCase() !== experienceLevel.toLowerCase()) {
        return false;
      }

      return true;
    });

    return this.filteredJobs;
  }

  getJobById(id) {
    return this.jobs.find(j => j.id === id);
  }
}

export const jobService = new JobService();
