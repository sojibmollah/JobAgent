/* ==============================================================================
   RoleCraft AI - UI Renderer Engine
   ============================================================================== */

import { jobService } from './jobService.js';
import { cvService } from './cvService.js';
import { trackerService, PIPELINE_STAGES } from './trackerService.js';
import { aiTailorEngine } from './aiTailorEngine.js';
import { authService } from './authService.js';
import { firebaseManager } from './firebase-config.js';

export const ui = {
  // 1. RENDER JOBS GRID
  renderJobsList(containerId = 'jobs-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const jobs = jobService.filteredJobs;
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

    const masterCv = cvService.masterCv;
    const cvSkills = [
      ...(masterCv?.skills?.languages || []),
      ...(masterCv?.skills?.frameworks || []),
      ...(masterCv?.skills?.cloudDevOps || [])
    ].map(s => s.toLowerCase());

    container.innerHTML = jobs.map(job => {
      const isBookmarked = jobService.isBookmarked(job.id);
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
  },

  // 2. RENDER MASTER CV BUILDER FORM
  renderCvBuilder(containerId = 'cv-builder-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const cv = cvService.masterCv || {};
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

      <!-- Experience Section -->
      <div style="margin-bottom: var(--space-xl);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
          <h3 style="font-size: 1.15rem; font-weight: 700;">Work Experience</h3>
          <button class="btn btn-secondary btn-sm" onclick="window.rolecraft.addExperienceEntry()">+ Add Role</button>
        </div>
        <div id="experience-list-container">
          ${(cv.experience || []).map((exp, index) => `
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
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Skills Section -->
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
  },

  // 3. RENDER LIVE RESUME PREVIEW
  renderResumePreview(cvToRender = null, templateClass = 'template-modern', containerId = 'resume-sheet') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const cv = cvToRender || cvService.masterCv || {};
    const info = cv.personalInfo || {};

    container.className = `resume-sheet ${templateClass}`;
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

      <!-- Summary -->
      ${cv.summary ? `
        <div class="resume-section">
          <div class="section-title">Professional Summary</div>
          <p class="resume-summary">${cv.summary}</p>
        </div>
      ` : ''}

      <!-- Work Experience -->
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

      <!-- Skills -->
      <div class="resume-section">
        <div class="section-title">Technical Skills</div>
        <div style="font-size: 9.2pt; line-height: 1.6;">
          ${cv.skills?.languages ? `<div><strong>Languages:</strong> ${cv.skills.languages.join(', ')}</div>` : ''}
          ${cv.skills?.frameworks ? `<div><strong>Frameworks & APIs:</strong> ${cv.skills.frameworks.join(', ')}</div>` : ''}
          ${cv.skills?.cloudDevOps ? `<div><strong>Cloud, DevOps & DBs:</strong> ${cv.skills.cloudDevOps.join(', ')}</div>` : ''}
          ${cv.skills?.methodologies ? `<div><strong>Core Competencies:</strong> ${cv.skills.methodologies.join(', ')}</div>` : ''}
        </div>
      </div>

      <!-- Projects -->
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

      <!-- Education & Certifications -->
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
  },

  // 4. RENDER KANBAN PIPELINE BOARD
  renderKanbanBoard(containerId = 'kanban-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const apps = trackerService.applications || [];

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
                  <button class="btn btn-ghost btn-sm" onclick="window.rolecraft.viewApplicationDetails('${app.id}')" style="padding: 2px 6px; font-size: 0.75rem;">View</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }
};
