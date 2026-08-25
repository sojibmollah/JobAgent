/* ==============================================================================
   RoleCraft AI - Authentication Service (Firebase Auth & Demo Mode)
   ============================================================================== */

import { firebaseManager } from './firebase-config.js';

class AuthService {
  constructor() {
    this.currentUser = null;
    this.listeners = [];
    this.init();
  }

  init() {
    // Check saved session in localStorage
    const savedUser = localStorage.getItem('rolecraft_current_user');
    if (savedUser) {
      try {
        this.currentUser = JSON.parse(savedUser);
      } catch (e) {
        this.currentUser = null;
      }
    } else {
      // Default Demo User for Instant Out-of-the-Box Experience
      this.currentUser = {
        uid: "usr_safiqul_mollah_01",
        email: "sojibmollah@gmail.com",
        displayName: "Md Safiqul Islam Mollah",
        photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent("Md Safiqul Islam Mollah")}&background=1F3864&color=fff`,
        isAnonymous: false,
        provider: "demo"
      };
      this.persistUser();
    }
  }

  onAuthStateChanged(callback) {
    this.listeners.push(callback);
    callback(this.currentUser);

    // If live Firebase auth is ready, listen to native state changes
    if (firebaseManager.auth) {
      firebaseManager.auth.onAuthStateChanged((firebaseUser) => {
        if (firebaseUser) {
          this.currentUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            photoURL: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.email)}&background=6366f1&color=fff`,
            provider: firebaseUser.providerData[0]?.providerId || "firebase"
          };
        }
        this.persistUser();
        this.notifyListeners();
      });
    }
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.currentUser));
  }

  persistUser() {
    if (this.currentUser) {
      localStorage.setItem('rolecraft_current_user', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('rolecraft_current_user');
    }
  }

  // 1. Google Sign-In
  async signInWithGoogle() {
    if (firebaseManager.isLiveFirebase && firebaseManager.auth && window.firebase) {
      try {
        const provider = new window.firebase.auth.GoogleAuthProvider();
        const result = await firebaseManager.auth.signInWithPopup(provider);
        this.currentUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
          provider: "google.com"
        };
        this.persistUser();
        this.notifyListeners();
        return { success: true, user: this.currentUser };
      } catch (err) {
        console.error("Firebase Google Auth error:", err);
        throw new Error(err.message);
      }
    } else {
      // Demo Google Sign-In Simulation
      this.currentUser = {
        uid: "g_" + Math.random().toString(36).substr(2, 9),
        email: "google.user@gmail.com",
        displayName: "Google Verified Candidate",
        photoURL: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        provider: "google.com"
      };
      this.persistUser();
      this.notifyListeners();
      return { success: true, user: this.currentUser };
    }
  }

  // 2. Email / Password Sign In
  async signInWithEmail(email, password) {
    if (firebaseManager.isLiveFirebase && firebaseManager.auth) {
      try {
        const result = await firebaseManager.auth.signInWithEmailAndPassword(email, password);
        this.currentUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName || email.split('@')[0],
          photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=6366f1&color=fff`,
          provider: "password"
        };
        this.persistUser();
        this.notifyListeners();
        return { success: true, user: this.currentUser };
      } catch (err) {
        throw new Error(err.message);
      }
    } else {
      // Demo Email Sign In
      this.currentUser = {
        uid: "usr_" + btoa(email).substr(0, 10),
        email: email,
        displayName: email.split('@')[0],
        photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=6366f1&color=fff`,
        provider: "password"
      };
      this.persistUser();
      this.notifyListeners();
      return { success: true, user: this.currentUser };
    }
  }

  // 3. Email / Password Sign Up
  async signUpWithEmail(name, email, password) {
    if (firebaseManager.isLiveFirebase && firebaseManager.auth) {
      try {
        const result = await firebaseManager.auth.createUserWithEmailAndPassword(email, password);
        await result.user.updateProfile({ displayName: name });
        this.currentUser = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: name,
          photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
          provider: "password"
        };
        this.persistUser();
        this.notifyListeners();
        return { success: true, user: this.currentUser };
      } catch (err) {
        throw new Error(err.message);
      }
    } else {
      this.currentUser = {
        uid: "usr_" + btoa(email).substr(0, 10),
        email: email,
        displayName: name,
        photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
        provider: "password"
      };
      this.persistUser();
      this.notifyListeners();
      return { success: true, user: this.currentUser };
    }
  }

  // 4. Sign Out
  async signOut() {
    if (firebaseManager.isLiveFirebase && firebaseManager.auth) {
      await firebaseManager.auth.signOut();
    }
    this.currentUser = null;
    this.persistUser();
    this.notifyListeners();
  }
}

export const authService = new AuthService();
