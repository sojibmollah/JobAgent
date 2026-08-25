/* ==============================================================================
   RoleCraft AI - Firestore Database Service (Phase 1)
   Collections:
     - users/{userId}/master_cv (Document ID: "profile")
     - jobs/{jobId} (Normalized job listings)
     - users/{userId}/applications/{appId} (Application Pipeline)
   ============================================================================== */

import { firebaseManager } from './firebase-config.js';

class FirestoreService {
  constructor() {
    this.localStoragePrefix = 'rolecraft_db_';
  }

  // ===========================================================================
  // 1. MASTER CV COLLECTION: users/{userId}/master_cv
  // ===========================================================================

  /**
   * Save or Update Master CV document for a user
   * @param {string} userId - Target user UID
   * @param {object} cvData - Master CV document payload
   */
  async saveMasterCv(userId, cvData) {
    if (!userId) throw new Error("UserId is required to save Master CV");

    const payload = {
      ...cvData,
      updatedAt: new Date().toISOString(),
      schemaVersion: "1.0.0"
    };

    // Live Cloud Firestore
    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        await firebaseManager.db
          .collection('users')
          .doc(userId)
          .collection('master_cv')
          .doc('profile')
          .set(payload, { merge: true });
        console.log(`🔥 [Firestore] Master CV saved for user: ${userId}`);
      } catch (err) {
        console.error("Firestore saveMasterCv error:", err);
      }
    }

    // Always mirror to LocalStorage for instant hydration
    localStorage.setItem(`${this.localStoragePrefix}master_cv_${userId}`, JSON.stringify(payload));
    return payload;
  }

  /**
   * Fetch Master CV document for a user
   * @param {string} userId - Target user UID
   */
  async getMasterCv(userId) {
    if (!userId) return null;

    // Check Live Firestore first
    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        const doc = await firebaseManager.db
          .collection('users')
          .doc(userId)
          .collection('master_cv')
          .doc('profile')
          .get();
        if (doc.exists) {
          const data = doc.data();
          localStorage.setItem(`${this.localStoragePrefix}master_cv_${userId}`, JSON.stringify(data));
          return data;
        }
      } catch (err) {
        console.warn("Firestore getMasterCv fetch error, checking local store:", err);
      }
    }

    // Fallback to LocalStorage
    const local = localStorage.getItem(`${this.localStoragePrefix}master_cv_${userId}`);
    return local ? JSON.parse(local) : null;
  }

  // ===========================================================================
  // 2. NORMALIZED JOBS COLLECTION: jobs/{jobId}
  // ===========================================================================

  /**
   * Save a single normalized job listing to Firestore
   * @param {object} job - Normalized Job Object
   */
  async saveNormalizedJob(job) {
    if (!job || !job.id) throw new Error("Job must have a valid ID");

    const payload = {
      ...job,
      createdAt: job.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Live Cloud Firestore
    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        await firebaseManager.db
          .collection('jobs')
          .doc(job.id)
          .set(payload, { merge: true });
      } catch (err) {
        console.error("Firestore saveNormalizedJob error:", err);
      }
    }

    // Save to local cache
    const existing = this.getLocalJobs();
    const index = existing.findIndex(j => j.id === job.id);
    if (index >= 0) {
      existing[index] = payload;
    } else {
      existing.unshift(payload);
    }
    localStorage.setItem(`${this.localStoragePrefix}jobs`, JSON.stringify(existing));
    return payload;
  }

  /**
   * Bulk Seed / Save multiple normalized jobs into Firestore
   * @param {Array} jobsList - List of normalized jobs
   */
  async seedNormalizedJobs(jobsList) {
    if (!jobsList || !Array.isArray(jobsList)) return [];

    if (firebaseManager.isLiveFirebase && firebaseManager.db && window.firebase) {
      try {
        const batch = firebaseManager.db.batch();
        jobsList.forEach(job => {
          const docRef = firebaseManager.db.collection('jobs').doc(job.id);
          batch.set(docRef, { ...job, createdAt: job.createdAt || new Date().toISOString() }, { merge: true });
        });
        await batch.commit();
        console.log(`🔥 [Firestore] Seeded ${jobsList.length} normalized jobs to jobs/{jobId}`);
      } catch (err) {
        console.error("Batch seed error to Firestore:", err);
      }
    }

    // Save locally
    localStorage.setItem(`${this.localStoragePrefix}jobs`, JSON.stringify(jobsList));
    return jobsList;
  }

  /**
   * Get all normalized jobs from Firestore
   */
  async getNormalizedJobs() {
    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        const snapshot = await firebaseManager.db
          .collection('jobs')
          .orderBy('postedAt', 'desc')
          .limit(100)
          .get();
        if (!snapshot.empty) {
          const jobs = [];
          snapshot.forEach(doc => jobs.push({ id: doc.id, ...doc.data() }));
          localStorage.setItem(`${this.localStoragePrefix}jobs`, JSON.stringify(jobs));
          return jobs;
        }
      } catch (err) {
        console.warn("Firestore getNormalizedJobs error:", err);
      }
    }

    return this.getLocalJobs();
  }

  getLocalJobs() {
    const raw = localStorage.getItem(`${this.localStoragePrefix}jobs`);
    return raw ? JSON.parse(raw) : [];
  }

  // ===========================================================================
  // 3. USER APPLICATIONS: users/{userId}/applications/{appId}
  // ===========================================================================

  async saveApplication(userId, appData) {
    if (!userId || !appData || !appData.id) return null;

    const payload = {
      ...appData,
      updatedAt: new Date().toISOString()
    };

    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        await firebaseManager.db
          .collection('users')
          .doc(userId)
          .collection('applications')
          .doc(appData.id)
          .set(payload, { merge: true });
      } catch (e) {
        console.error("Error saving app to Firestore:", e);
      }
    }

    const apps = this.getLocalApplications(userId);
    const idx = apps.findIndex(a => a.id === appData.id);
    if (idx >= 0) apps[idx] = payload;
    else apps.unshift(payload);
    localStorage.setItem(`${this.localStoragePrefix}apps_${userId}`, JSON.stringify(apps));
    return payload;
  }

  async getApplications(userId) {
    if (!userId) return [];

    if (firebaseManager.isLiveFirebase && firebaseManager.db) {
      try {
        const snapshot = await firebaseManager.db
          .collection('users')
          .doc(userId)
          .collection('applications')
          .orderBy('updatedAt', 'desc')
          .get();
        if (!snapshot.empty) {
          const apps = [];
          snapshot.forEach(doc => apps.push({ id: doc.id, ...doc.data() }));
          localStorage.setItem(`${this.localStoragePrefix}apps_${userId}`, JSON.stringify(apps));
          return apps;
        }
      } catch (e) {
        console.warn("Error fetching apps from Firestore:", e);
      }
    }

    return this.getLocalApplications(userId);
  }

  getLocalApplications(userId) {
    const raw = localStorage.getItem(`${this.localStoragePrefix}apps_${userId}`);
    return raw ? JSON.parse(raw) : [];
  }
}

export const firestoreService = new FirestoreService();
