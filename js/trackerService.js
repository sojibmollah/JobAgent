/* ==============================================================================
   RoleCraft AI - Job Application Pipeline & Kanban Tracker
   Firestore Schema: users/{userId}/applications/{appId}
   ============================================================================== */

import { firestoreService } from './firestoreService.js';
import { authService } from './authService.js';

export const PIPELINE_STAGES = [
  { id: 'saved', label: 'Saved Jobs', color: 'var(--text-muted)' },
  { id: 'tailored', label: 'CV Tailored', color: 'var(--primary)' },
  { id: 'applied', label: 'Applied', color: 'var(--info)' },
  { id: 'interviewing', label: 'Interviewing', color: 'var(--warning)' },
  { id: 'offered', label: 'Offer Received', color: 'var(--success)' }
];

class TrackerService {
  constructor() {
    this.applications = [];
    this.listeners = [];
  }

  async init() {
    const user = authService.currentUser;
    if (user) {
      this.applications = await firestoreService.getApplications(user.uid);
    }
    if (!this.applications || this.applications.length === 0) {
      // Seed default demo application
      this.applications = [
        {
          id: "app_demo_stripe",
          jobId: "job_stripe_staff_fullstack",
          jobTitle: "Senior / Staff Full-Stack Engineer",
          company: "Stripe",
          location: "San Francisco, CA / Remote",
          status: "tailored",
          atsScore: 94,
          appliedDate: new Date().toISOString().split('T')[0],
          notes: "Tailored CV with STAR impact metrics and GCP / distributed systems focus.",
          updatedAt: new Date().toISOString()
        }
      ];
    }
    this.notifyListeners();
    return this.applications;
  }

  onChange(callback) {
    this.listeners.push(callback);
    callback(this.applications);
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.applications));
  }

  async addOrUpdateApplication(job, status = 'saved', tailoredCv = null, atsScore = 85) {
    const user = authService.currentUser;
    const existingIndex = this.applications.findIndex(a => a.jobId === job.id);
    
    const appData = {
      id: existingIndex >= 0 ? this.applications[existingIndex].id : `app_${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      source: job.source,
      status: status,
      atsScore: atsScore,
      tailoredCvSnapshot: tailoredCv,
      notes: existingIndex >= 0 ? this.applications[existingIndex].notes : "Tracked via RoleCraft AI",
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      this.applications[existingIndex] = appData;
    } else {
      this.applications.unshift(appData);
    }

    if (user) {
      await firestoreService.saveApplication(user.uid, appData);
    }

    this.notifyListeners();
    return appData;
  }

  async updateStage(appId, newStage) {
    const app = this.applications.find(a => a.id === appId);
    if (!app) return;

    app.status = newStage;
    app.updatedAt = new Date().toISOString();

    const user = authService.currentUser;
    if (user) {
      await firestoreService.saveApplication(user.uid, app);
    }
    this.notifyListeners();
  }

  async deleteApplication(appId) {
    this.applications = this.applications.filter(a => a.id !== appId);
    const user = authService.currentUser;
    if (user) {
      localStorage.setItem(`rolecraft_db_apps_${user.uid}`, JSON.stringify(this.applications));
    }
    this.notifyListeners();
  }
}

export const trackerService = new TrackerService();
