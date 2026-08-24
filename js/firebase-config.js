/* ==============================================================================
   RoleCraft AI - Firebase & GCP Client Configuration
   ============================================================================== */

// Default Firebase Configuration (can be updated dynamically via UI)
export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDEMO-KEY-FOR-ROLECRAFT-PORTAL-GCP",
  authDomain: "rolecraft-ai-portal.firebaseapp.com",
  projectId: "rolecraft-ai-portal",
  storageBucket: "rolecraft-ai-portal.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

class FirebaseManager {
  constructor() {
    this.app = null;
    this.auth = null;
    this.db = null;
    this.isInitialized = false;
    this.isLiveFirebase = false;
    this.config = this.loadConfig();
  }

  loadConfig() {
    try {
      const saved = localStorage.getItem('rolecraft_firebase_config');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load saved Firebase config:", e);
    }
    return { ...DEFAULT_FIREBASE_CONFIG };
  }

  saveConfig(newConfig) {
    try {
      this.config = { ...this.config, ...newConfig };
      localStorage.setItem('rolecraft_firebase_config', JSON.stringify(this.config));
      return true;
    } catch (e) {
      console.error("Error saving Firebase config:", e);
      return false;
    }
  }

  async initialize() {
    // Check if Firebase JS SDK is loaded in window
    if (window.firebase) {
      try {
        if (!window.firebase.apps || window.firebase.apps.length === 0) {
          this.app = window.firebase.initializeApp(this.config);
        } else {
          this.app = window.firebase.app();
        }
        this.auth = window.firebase.auth();
        this.db = window.firebase.firestore();
        this.isInitialized = true;
        this.isLiveFirebase = !this.config.apiKey.includes("DEMO-KEY");
        console.log("🔥 Firebase initialized successfully. Live mode:", this.isLiveFirebase);
      } catch (err) {
        console.warn("Firebase live initialization warning (falling back to local Firestore simulation):", err.message);
        this.isInitialized = true;
        this.isLiveFirebase = false;
      }
    } else {
      console.log("ℹ️ Firebase CDN SDK not yet loaded, using resilient offline/demo cloud layer.");
      this.isInitialized = true;
      this.isLiveFirebase = false;
    }
    return this.isInitialized;
  }
}

export const firebaseManager = new FirebaseManager();
