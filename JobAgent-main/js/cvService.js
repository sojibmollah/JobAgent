/* ==============================================================================
   RoleCraft AI - Master CV & Profile Service (Phase 1)
   Firestore Schema: users/{userId}/master_cv
   ============================================================================== */

import { firestoreService } from './firestoreService.js';
import { authService } from './authService.js';

export const DEFAULT_MASTER_CV = {
  personalInfo: {
    fullName: "Md Safiqul Islam Mollah",
    headline: "IT Administrator | Windows Server & Active Directory | Microsoft 365 Specialist",
    email: "sojibmollah@gmail.com",
    phone: "+49 1776033193",
    location: "Bremen, Germany",
    linkedin: "",
    github: "",
    portfolio: ""
  },
  summary: "IT professional with 10+ years of experience administering Windows Server environments (2012\u20132022), Active Directory, and Microsoft 365 (Exchange, Teams, SharePoint, OneDrive) for organizations of 400+ users. Skilled in client and server administration, system monitoring, security/compliance, and IT team leadership. Exposure to VMware and Hyper-V virtualization, with hands-on experience in backup, networking, and infrastructure operations. Currently based in Bremen and pursuing an MSc in Digital Media Informatics at the University of Bremen.",
  experience: [
    {
      id: "exp_1",
      title: "Manager, IT",
      company: "Vision Group",
      location: "Dhaka, Bangladesh",
      startDate: "2014-08",
      endDate: "2025-04",
      current: false,
      bullets: [
        "Administered Windows Server infrastructure and Active Directory (user accounts, security/distribution groups, Group Policy) supporting 400+ Windows and macOS users.",
        "Managed Microsoft 365 services end-to-end \u2014 Exchange Online, Teams, SharePoint Online, and OneDrive \u2014 including mailbox maintenance, transport rules, and enterprise policy guidance.",
        "Handled litigation requests: email searches, archive restoration, litigation hold, and MFA implementation.",
        "Configured email filtering and security using Exchange Online Protection (EOP) and external firewalls.",
        "Managed devices and security policies for laptops, tablets, and mobiles via Microsoft Intune; monitored compliance and resolved endpoint issues.",
        "Performed daily monitoring, audits, and compliance checks across servers, Microsoft 365 services, security alerts, and backups \u2014 responding to alerts and escalations in a ticket-driven support environment.",
        "Led and mentored an IT support team of 14, coordinating Level 1/2 support and daily operations."
      ],
      techStack: ["Windows Server", "Active Directory", "Exchange Online", "Microsoft 365", "Intune", "Group Policy", "EOP"]
    },
    {
      id: "exp_2",
      title: "ICT & Cloud Engineer (Freelance Contract)",
      company: "Wouessi Inc.",
      location: "Toronto, Canada",
      startDate: "2023-05",
      endDate: "2025-04",
      current: false,
      bullets: [
        "Managed Microsoft Partner Center accounts for clients across Canada and Rwanda, and coordinated with Microsoft Indirect Providers on licensing and services procurement.",
        "Led onboarding and migration of client environments to Microsoft 365 from G Suite, GoDaddy, HostGator, Zoho, and Namecheap.",
        "Administered NameHero hosting infrastructure, including WHM, cPanel, domain management, and WordPress operations."
      ],
      techStack: ["Microsoft 365", "Partner Center", "WHM", "cPanel", "WordPress"]
    }
  ],
  skills: {
    languages: [],
    frameworks: [],
    cloudDevOps: ["Microsoft 365", "Exchange Online", "Azure AD Sync / SSO", "Intune", "Purview", "Defender", "Veeam Backup for Microsoft 365"],
    methodologies: ["Windows Server 2012\u20132022 Administration", "Active Directory & Group Policy", "Hyper-V / VMware Exposure", "Mikrotik, VPN, DHCP Networking", "Level 1/2 IT Support", "Litigation Support & Compliance"]
  },
  projects: [],
  education: [
    {
      id: "edu_1",
      degree: "Master of Science in Digital Media Informatics",
      school: "University of Bremen",
      location: "Bremen, Germany",
      year: "2024 \u2013 Present"
    },
    {
      id: "edu_2",
      degree: "Bachelor of Science in Computer Science & Engineering",
      school: "Bangladesh University of Business and Technology (BUBT)",
      location: "Dhaka, Bangladesh",
      year: "2009 \u2013 2014"
    }
  ],
  certifications: [
    "Microsoft Certified: Microsoft 365 Administrator (MS-102) \u2014 expires April 2026"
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
      this.masterCv = saved || { ...DEFAULT_MASTER_CV };
    } else {
      this.masterCv = { ...DEFAULT_MASTER_CV };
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
    return this.saveMasterCv(JSON.parse(JSON.stringify(DEFAULT_MASTER_CV)));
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
