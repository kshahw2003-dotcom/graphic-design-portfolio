/* =========================================================
   PORTFOLIO INTERACTIVITY & CASE STUDY RENDERING
   ========================================================= */

(function () {
  const state = {
    activeFilter: "all",
    activeProjectId: null
  };

  const els = {
    navName: document.getElementById("nav-name"),
    navTag: document.getElementById("nav-tag"),
    printName: document.getElementById("print-name"),
    printContact: document.getElementById("print-contact"),
    heroAvailability: document.getElementById("hero-availability"),
    heroLocation: document.getElementById("hero-location"),
    heroSubheadline: document.getElementById("hero-subheadline"),
    footerName: document.getElementById("footer-name"),
    contactEmailLink: document.getElementById("contact-email-link"),
    socialLinks: document.getElementById("social-links"),
    disciplineStrip: document.getElementById("discipline-strip"),
    filterBar: document.getElementById("filter-bar"),
    projectGrid: document.getElementById("project-grid"),
    capabilitiesGrid: document.getElementById("capabilities-grid"),
    modal: document.getElementById("case-modal"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    printPdfBtn: document.getElementById("print-pdf-btn"),
    heroPdfBtn: document.getElementById("hero-pdf-btn"),
    toast: document.getElementById("toast")
  };

  function getDisciplineMeta(id) {
    return DISCIPLINES.find((d) => d.id === id) || { accent: "#141413", badge: "GD", name: id };
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  function hydrateConfig() {
    els.navName.textContent = PORTFOLIO_CONFIG.designerName;
    els.navTag.textContent = PORTFOLIO_CONFIG.studioTag;
    els.printName.textContent = PORTFOLIO_CONFIG.designerName;
    els.printContact.textContent = `${PORTFOLIO_CONFIG.email} · ${PORTFOLIO_CONFIG.location}`;
    els.heroAvailability.textContent = PORTFOLIO_CONFIG.availability;
    els.heroLocation.textContent = PORTFOLIO_CONFIG.location;
    els.heroSubheadline.textContent = PORTFOLIO_CONFIG.subheadline;
    els.footerName.textContent = PORTFOLIO_CONFIG.designerName;
    els.contactEmailLink.textContent = PORTFOLIO_CONFIG.email;
    els.contactEmailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;

    els.socialLinks.innerHTML = PORTFOLIO_CONFIG.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} &nearr;</a>`
      )
      .join("");
  }

  function renderDisciplineStrip() {
    els.disciplineStrip.innerHTML = DISCIPLINES.map(
      (d) => `
        <button type="button" class="strip-item" data-jump-filter="${d.id}">
          <span class="strip-name">${d.name}</span>
          <span class="strip-badge" style="background:${d.accent}">${d.badge}</span>
        </button>
      `
    ).join("");
  }

  function renderFilterBar() {
    const counts = PROJECTS.reduce((acc, p) => {
      acc[p.discipline] = (acc[p.discipline] || 0) + 1;
      return acc;
    }, {});

    const filters = [
      { id: "all", label: `All Work (${PROJECTS.length})` },
      ...DISCIPLINES.map((d) => ({
        id: d.id,
        label: `${d.name} (${counts[d.id] || 0})`
      }))
    ];

    els.filterBar.innerHTML = filters
      .map(
        (f) => `
          <button
            type="button"
            role="tab"
            aria-selected="${state.activeFilter === f.id}"
            class="filter-pill ${state.activeFilter === f.id ? "is-active" : ""}"
            data-filter="${f.id}"
          >
            ${f.label}
          </button>
        `
      )
      .join("");
  }

  function renderProjects() {
    const visibleProjects =
      state.activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.discipline === state.activeFilter);

    els.projectGrid.innerHTML = visibleProjects
      .map((project) => {
        const meta = getDisciplineMeta(project.discipline);
        return `
          <article class="project-card" data-project-id="${project.id}">
            <div class="project-media">
              <img src="${project.image}" alt="${project.title} — ${project.disciplineLabel} showcase" loading="lazy" />
              <span class="discipline-tag">
                <span class="discipline-dot" style="background:${meta.accent}"></span>
                ${project.disciplineLabel}
              </span>
            </div>

            <div class="project-body">
              <div>
                <div class="project-top-meta">
                  <span>${project.client}</span>
                  <span>${project.year}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-subtitle">${project.subtitle}</p>
                <p class="project-overview">${project.overview}</p>
                <div class="deliverable-list">
                  ${project.deliverables
                    .map((item) => `<span class="deliverable-chip">${item}</span>`)
                    .join("")}
                </div>
              </div>

              <div class="project-footer no-print">
                <span class="mono-meta">${project.role}</span>
                <button type="button" class="btn btn-outline" data-open-modal="${project.id}">
                  View Case Study &rarr;
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCapabilities() {
    els.capabilitiesGrid.innerHTML = DISCIPLINES.map(
      (d) => `
        <div class="cap-card">
          <div class="cap-header">
            <span class="strip-badge" style="background:${d.accent}">${d.badge}</span>
            <h3>${d.name}</h3>
          </div>
          <p>${d.summary}</p>
          <ul class="cap-skills">
            ${d.skills.map((skill) => `<li>${skill}</li>`).join("")}
          </ul>
        </div>
      `
    ).join("");
  }

  function renderInteractiveWidget(project) {
    if (project.interactiveType === "beforeAfter") {
      return `
        <div class="modal-interactive">
          <h4>Photoshop Grade Inspector (Raw Plate vs. Final Composite)</h4>
          <div class="grade-toggle-wrap">
            <img id="grade-preview-img" class="grade-preview" src="${project.image}" alt="${project.title} color grade preview" />
            <div>
              <button type="button" class="btn btn-outline" id="toggle-grade-btn">
                Switch to Un-graded Plate Preview
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (project.interactiveType === "palette" && project.palette) {
      return `
        <div class="modal-interactive">
          <h4>Illustrator Swatch System (Click any swatch to copy hex)</h4>
          <div class="swatch-row">
            ${project.palette
              .map(
                (swatch) => `
                  <button type="button" class="swatch-btn" data-copy-hex="${swatch.hex}">
                    <div class="swatch-color" style="background:${swatch.hex}"></div>
                    <span>${swatch.name}</span>
                    <small>${swatch.hex}</small>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (project.interactiveType === "dieline") {
      return `
        <div class="modal-interactive">
          <h4>Structural Dieline Schematic (Cut · Crease · 3mm Bleed)</h4>
          <svg viewBox="0 0 640 240" width="100%" role="img" aria-label="Packaging tuck box structural dieline diagram">
            <rect x="20" y="20" width="600" height="200" fill="#ffffff" stroke="#d5cfc3" rx="8" />
            <!-- Bleed outline -->
            <rect x="70" y="55" width="500" height="130" fill="none" stroke="#c85a17" stroke-width="1.2" stroke-dasharray="4 4" />
            <!-- Main panels (Cut lines) -->
            <rect x="80" y="65" width="120" height="110" fill="#f6f4ef" stroke="#141413" stroke-width="1.8" />
            <rect x="200" y="65" width="120" height="110" fill="#ede9e0" stroke="#141413" stroke-width="1.8" />
            <rect x="320" y="65" width="120" height="110" fill="#f6f4ef" stroke="#141413" stroke-width="1.8" />
            <rect x="440" y="65" width="120" height="110" fill="#ede9e0" stroke="#141413" stroke-width="1.8" />
            <!-- Tuck flap -->
            <path d="M200 65 L215 35 L305 35 L320 65" fill="#e5dfd3" stroke="#141413" stroke-width="1.8" />
            <!-- Crease lines -->
            <line x1="200" y1="65" x2="200" y2="175" stroke="#2d6a4f" stroke-width="1.5" stroke-dasharray="6 3" />
            <line x1="320" y1="65" x2="320" y2="175" stroke="#2d6a4f" stroke-width="1.5" stroke-dasharray="6 3" />
            <line x1="440" y1="65" x2="440" y2="175" stroke="#2d6a4f" stroke-width="1.5" stroke-dasharray="6 3" />
            <text x="140" y="124" text-anchor="middle" font-size="11" font-family="monospace" fill="#141413">FRONT</text>
            <text x="260" y="124" text-anchor="middle" font-size="11" font-family="monospace" fill="#141413">SIDE</text>
            <text x="380" y="124" text-anchor="middle" font-size="11" font-family="monospace" fill="#141413">BACK</text>
            <text x="500" y="124" text-anchor="middle" font-size="11" font-family="monospace" fill="#141413">SIDE</text>
            <text x="320" y="206" text-anchor="middle" font-size="10" font-family="monospace" fill="#5a5751">
              Solid: Die Cut &nbsp;|&nbsp; Green Dash: Fold Crease &nbsp;|&nbsp; Orange Dash: 3mm Bleed
            </text>
          </svg>
        </div>
      `;
    }

    if (project.interactiveType === "timeline") {
      return `
        <div class="modal-interactive">
          <h4>Premiere Pro Sequence Architecture (23.976 fps)</h4>
          <div class="timeline-tracks">
            <div class="track-row">
              <span>V3 · Grade</span>
              <div class="track-bar" style="background:#6D3B9E;">Adjustment Layer: Lumetri S-Log3 &rarr; Rec.709 Teal/Amber</div>
            </div>
            <div class="track-row">
              <span>V2 · Title</span>
              <div class="track-bar" style="background:#1E6091; width:68%;">MOGRT Kinetic Lower-Thirds &amp; 2.39:1 Matte</div>
            </div>
            <div class="track-row">
              <span>V1 · A/B Roll</span>
              <div class="track-bar" style="background:#141413;">Sony FX3 4K Optical Flow Speed Ramps &amp; Match Cuts</div>
            </div>
            <div class="track-row">
              <span>A1 · Mix</span>
              <div class="track-bar" style="background:#2D6A4F;">Synth Percussion + Street Foley Stems (-14 LUFS)</div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.interactiveType === "canvaGrid") {
      return `
        <div class="modal-interactive">
          <h4>Canva Multi-Format Master Kit</h4>
          <div class="canva-formats">
            <div class="canva-frame" style="aspect-ratio:1/1;">
              <strong>1:1 Feed Post</strong><br />1080 &times; 1080 px<br />12 Templates
            </div>
            <div class="canva-frame" style="aspect-ratio:9/11;">
              <strong>9:16 Story / Reel</strong><br />1080 &times; 1920 px<br />10 Templates
            </div>
            <div class="canva-frame" style="aspect-ratio:16/10;">
              <strong>16:9 Client Deck</strong><br />1920 &times; 1080 px<br />24 Master Slides
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const meta = getDisciplineMeta(project.discipline);
    state.activeProjectId = projectId;

    els.modalBody.innerHTML = `
      <div class="project-top-meta">
        <span style="color:${meta.accent}; font-weight:600;">${project.disciplineLabel}</span>
        <span>${project.client} &middot; ${project.year}</span>
      </div>
      <h2 id="modal-title" class="project-title" style="font-size:2.3rem; margin-top:0.4rem;">
        ${project.title}
      </h2>
      <p class="project-subtitle">${project.subtitle}</p>

      <img class="modal-hero-img" src="${project.image}" alt="${project.title}" />

      <div class="modal-specs-grid">
        ${project.specs
          .map(
            (spec) => `
              <div class="spec-box">
                <small>${spec.label}</small>
                <strong>${spec.value}</strong>
              </div>
            `
          )
          .join("")}
      </div>

      <p><strong>Project Overview:</strong> ${project.overview}</p>
      <p style="color:var(--ink-muted);"><strong>Execution &amp; Workflow:</strong> ${project.processNotes}</p>

      ${renderInteractiveWidget(project)}
    `;

    els.modal.hidden = false;
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.modal.hidden = true;
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.activeProjectId = null;
  }

  function bindEvents() {
    els.filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.activeFilter = btn.getAttribute("data-filter");
      renderFilterBar();
      renderProjects();
    });

    els.disciplineStrip.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-filter]");
      if (!btn) return;
      state.activeFilter = btn.getAttribute("data-jump-filter");
      renderFilterBar();
      renderProjects();
      document.getElementById("work").scrollIntoView({ behavior: "smooth" });
    });

    els.projectGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) {
        openModal(btn.getAttribute("data-open-modal"));
      }
    });

    els.modalBody.addEventListener("click", (e) => {
      const swatch = e.target.closest("[data-copy-hex]");
      if (swatch) {
        const hex = swatch.getAttribute("data-copy-hex");
        navigator.clipboard?.writeText(hex);
        showToast(`Copied color ${hex}`);
        return;
      }

      if (e.target.id === "toggle-grade-btn") {
        const img = document.getElementById("grade-preview-img");
        const isRaw = img.classList.toggle("is-raw");
        e.target.textContent = isRaw
          ? "Switch to Final Graded Composite"
          : "Switch to Un-graded Plate Preview";
      }
    });

    els.modalClose.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.modal.hidden) closeModal();
    });

    els.copyEmailBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(PORTFOLIO_CONFIG.email);
      showToast(`Copied ${PORTFOLIO_CONFIG.email}`);
    });

    const triggerPrint = () => {
      if (!els.modal.hidden) closeModal();
      // Ensure all 5 projects are visible when printing to PDF
      if (state.activeFilter !== "all") {
        state.activeFilter = "all";
        renderFilterBar();
        renderProjects();
      }
      window.print();
    };

    els.printPdfBtn.addEventListener("click", triggerPrint);
    els.heroPdfBtn.addEventListener("click", triggerPrint);
  }

  function init() {
    hydrateConfig();
    renderDisciplineStrip();
    renderFilterBar();
    renderProjects();
    renderCapabilities();
    bindEvents();
  }

  init();
})();
