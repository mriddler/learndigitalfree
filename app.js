/* ==========================================================================
   LEARN DIGITAL FREE — SHARED APPLICATION ENGINE (app.js)
   ==========================================================================
   Powers:
   1. Consistent Header/Navbar & Footer injection across all HTML pages
   2. Dark / Light Theme Toggle persisted in localStorage
   3. Student Lesson Completion tracking persisted in localStorage
   4. Page-specific controllers for Home, Catalog, Classroom, and About
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE = {
    THEME: "ldf_theme_v2",
    PROGRESS: "ldf_progress_v2",
    LAST_WATCHED: "ldf_last_watched_v2"
  };

  /* ------------------------------------------------------------------------
     1. THEME MANAGEMENT
  ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE.THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE.THEME, next);
    updateThemeIcons();
  }

  function updateThemeIcons() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-icon]").forEach((el) => {
      el.innerHTML = isDark
        ? `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
        : `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
    });
  }

  /* ------------------------------------------------------------------------
     2. PROGRESS TRACKING (localStorage)
  ------------------------------------------------------------------------ */
  function getProgressMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE.PROGRESS) || "{}");
    } catch {
      return {};
    }
  }

  function saveProgressMap(map) {
    localStorage.setItem(STORAGE.PROGRESS, JSON.stringify(map));
  }

  function isLessonCompleted(courseId, lessonId) {
    const map = getProgressMap();
    return Boolean(map[`${courseId}::${lessonId}`]);
  }

  function toggleLessonCompletion(courseId, lessonId) {
    const map = getProgressMap();
    const key = `${courseId}::${lessonId}`;
    if (map[key]) {
      delete map[key];
    } else {
      map[key] = true;
    }
    saveProgressMap(map);
    return Boolean(map[key]);
  }

  function getCourseStats(course) {
    const total = course.lessons.length;
    let completed = 0;
    course.lessons.forEach((lesson) => {
      if (isLessonCompleted(course.id, lesson.id)) completed++;
    });
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }

  function getOverallStats() {
    let totalLessons = 0;
    let completedLessons = 0;
    COURSES.forEach((course) => {
      const stats = getCourseStats(course);
      totalLessons += stats.total;
      completedLessons += stats.completed;
    });
    const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    return { totalLessons, completedLessons, percent };
  }

  function setLastWatched(courseId, lessonId) {
    localStorage.setItem(STORAGE.LAST_WATCHED, JSON.stringify({ courseId, lessonId }));
  }

  function getLastWatched() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE.LAST_WATCHED) || "null");
    } catch {
      return null;
    }
  }

  /* ------------------------------------------------------------------------
     3. UTILITIES
  ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function estimateCourseDuration(course) {
    let totalSeconds = 0;
    course.lessons.forEach((l) => {
      const parts = (l.duration || "0:00").split(":").map(Number);
      if (parts.length === 2) totalSeconds += parts[0] * 60 + parts[1];
    });
    const mins = Math.round(totalSeconds / 60);
    return mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} mins`;
  }

  function renderCourseCard(course) {
    const stats = getCourseStats(course);
    const durationText = estimateCourseDuration(course);
    const ctaLabel = stats.completed > 0 && stats.completed < stats.total
      ? "Continue Course"
      : stats.completed === stats.total
      ? "Review Course"
      : "Start Course";

    return `
      <article class="course-card">
        <div>
          <div class="course-card-top">
            <div class="course-icon" aria-hidden="true">${course.icon}</div>
            <div style="display:flex; gap:0.4rem; align-items:center;">
              <span class="badge badge-indigo">${escapeHtml(course.trackCode)}</span>
              <span class="badge badge-neutral">${escapeHtml(course.level)}</span>
            </div>
          </div>
          <h3 class="course-title">
            <a href="lesson.html?course=${encodeURIComponent(course.id)}&lesson=1">${escapeHtml(course.title)}</a>
          </h3>
          <p class="course-summary">${escapeHtml(course.summary)}</p>
        </div>

        <div>
          <div class="course-meta">
            <span>
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              ${stats.total} Lessons
            </span>
            <span>
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${durationText}
            </span>
          </div>

          <div style="margin-bottom: 1rem;">
            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--text-muted); margin-bottom:0.35rem;">
              <span>${stats.completed} of ${stats.total} completed</span>
              <span>${stats.percent}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${stats.percent}%"></div>
            </div>
          </div>

          <a href="lesson.html?course=${encodeURIComponent(course.id)}&lesson=1" class="btn btn-primary" style="width:100%;">
            ${ctaLabel}
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     4. SHARED HEADER & FOOTER INJECTION
  ------------------------------------------------------------------------ */
  function injectChrome() {
    const page = document.body.dataset.page || "home";
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");

    if (headerEl) {
      headerEl.className = "site-header";
      headerEl.innerHTML = `
        <div class="container header-inner">
          <a href="index.html" class="brand-logo">
            <span class="brand-mark" aria-hidden="true">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <span class="brand-text">Learn Digital <span>Free</span></span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="index.html" class="nav-link ${page === "home" ? "active" : ""}">Home</a>
            <a href="courses.html" class="nav-link ${page === "courses" ? "active" : ""}">All Courses</a>
            <a href="lesson.html?course=digital-101&lesson=1" class="nav-link ${page === "lesson" ? "active" : ""}">Classroom</a>
            <a href="about.html" class="nav-link ${page === "about" ? "active" : ""}">About & FAQ</a>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle dark or light theme" title="Switch theme">
              <span data-theme-icon></span>
            </button>
            <a href="courses.html" class="btn btn-primary" style="padding:0.5rem 0.95rem; font-size:0.875rem;">
              Browse Tracks
            </a>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu" aria-expanded="false">
              <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="mobile-drawer" id="mobileDrawer">
          <a href="index.html" class="nav-link ${page === "home" ? "active" : ""}">Home</a>
          <a href="courses.html" class="nav-link ${page === "courses" ? "active" : ""}">All Courses</a>
          <a href="lesson.html?course=digital-101&lesson=1" class="nav-link ${page === "lesson" ? "active" : ""}">Classroom</a>
          <a href="about.html" class="nav-link ${page === "about" ? "active" : ""}">About & FAQ</a>
        </div>
      `;

      document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
      const mobileBtn = document.getElementById("mobileMenuBtn");
      const mobileDrawer = document.getElementById("mobileDrawer");
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (footerEl) {
      footerEl.className = "site-footer";
      footerEl.innerHTML = `
        <div class="container footer-inner">
          <div>
            <strong style="color:var(--text-primary);">Learn Digital Free</strong> (learndigitalfree.com) &copy; ${new Date().getFullYear()} — Open, distraction-free digital education.
          </div>
          <div class="footer-links">
            <a href="index.html">Home</a>
            <a href="courses.html">Courses</a>
            <a href="lesson.html?course=digital-101&lesson=1">Digital 101</a>
            <a href="about.html">Mission & FAQ</a>
            <a href="about.html#contact">Contact</a>
          </div>
        </div>
      `;
    }

    updateThemeIcons();
  }

  /* ------------------------------------------------------------------------
     5. HOME PAGE CONTROLLER (index.html)
  ------------------------------------------------------------------------ */
  function initHomePage() {
    const overall = getOverallStats();

    // Update hero stats
    const totalCoursesEl = document.getElementById("heroTotalCourses");
    const totalLessonsEl = document.getElementById("heroTotalLessons");
    if (totalCoursesEl) totalCoursesEl.textContent = `${COURSES.length} Tracks`;
    if (totalLessonsEl) totalLessonsEl.textContent = `${overall.totalLessons} Video Lessons`;

    // Student Progress Summary Banner
    const bannerEl = document.getElementById("studentProgressBanner");
    if (bannerEl) {
      const last = getLastWatched();
      const resumeCourse = last ? COURSES.find((c) => c.id === last.courseId) : COURSES[0];
      const resumeLessonNum = last ? last.lessonId : 1;
      const resumeHref = `lesson.html?course=${encodeURIComponent(resumeCourse.id)}&lesson=${encodeURIComponent(resumeLessonNum)}`;

      bannerEl.innerHTML = `
        <div class="progress-banner-info">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
            <strong style="font-size:0.95rem;">Your Learning Progress</strong>
            <span class="badge badge-emerald">${overall.completedLessons} / ${overall.totalLessons} Lessons Completed (${overall.percent}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${overall.percent}%"></div>
          </div>
        </div>
        <a href="${resumeHref}" class="btn btn-primary">
          ${overall.completedLessons > 0 ? "Resume Learning" : "Start Lesson 1"}
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </a>
      `;
    }

    // Hero Quick-Jump List
    const heroListEl = document.getElementById("heroTrackPreview");
    if (heroListEl) {
      heroListEl.innerHTML = COURSES.slice(0, 4).map((c) => `
        <a href="lesson.html?course=${encodeURIComponent(c.id)}&lesson=1" class="hero-mini-row">
          <div style="display:flex; align-items:center; gap:0.65rem; min-width:0;">
            <span style="font-size:1.2rem;">${c.icon}</span>
            <div style="min-width:0;">
              <div style="font-weight:600; font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(c.title)}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">${c.lessons.length} lessons • ${escapeHtml(c.category)}</div>
            </div>
          </div>
          <span class="badge badge-neutral">${escapeHtml(c.trackCode)}</span>
        </a>
      `).join("");
    }

    // Featured Tracks Grid
    const featuredGrid = document.getElementById("featuredCoursesGrid");
    if (featuredGrid) {
      const featured = COURSES.filter((c) => c.featured);
      featuredGrid.innerHTML = featured.map(renderCourseCard).join("");
    }
  }

  /* ------------------------------------------------------------------------
     6. CATALOG PAGE CONTROLLER (courses.html)
  ------------------------------------------------------------------------ */
  function initCoursesPage() {
    const gridEl = document.getElementById("catalogGrid");
    const pillsEl = document.getElementById("categoryPills");
    const searchEl = document.getElementById("catalogSearch");
    const countEl = document.getElementById("catalogResultCount");
    if (!gridEl || !pillsEl) return;

    let activeCategory = "All";
    let searchQuery = "";

    const categories = ["All", ...new Set(COURSES.map((c) => c.category))];

    function renderPills() {
      pillsEl.innerHTML = categories.map((cat) => `
        <button type="button" class="pill-btn ${cat === activeCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `).join("");
    }

    function renderGrid() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = COURSES.filter((course) => {
        const matchesCat = activeCategory === "All" || course.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;

        const haystack = [
          course.title,
          course.summary,
          course.category,
          course.trackCode,
          ...course.lessons.map((l) => l.title)
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${COURSES.length} learning tracks`;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:3rem 1rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md);">
            <h3 style="margin-bottom:0.5rem;">No matching courses found</h3>
            <p style="color:var(--text-secondary); margin-bottom:1rem;">Try searching for a different keyword or reset your category filter.</p>
            <button type="button" class="btn btn-secondary" id="resetCatalogFilters">Reset Filters</button>
          </div>
        `;
        document.getElementById("resetCatalogFilters").addEventListener("click", () => {
          activeCategory = "All";
          searchQuery = "";
          if (searchEl) searchEl.value = "";
          renderPills();
          renderGrid();
        });
        return;
      }

      gridEl.innerHTML = filtered.map(renderCourseCard).join("");
    }

    pillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      renderPills();
      renderGrid();
    });

    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
    }

    renderPills();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     7. VIDEO CLASSROOM PAGE CONTROLLER (lesson.html)
  ------------------------------------------------------------------------ */
  function initLessonPage() {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("course") || COURSES[0].id;
    const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

    let lessonNum = Number(params.get("lesson")) || 1;
    let lessonIndex = course.lessons.findIndex((l) => l.id === lessonNum);
    if (lessonIndex === -1) {
      lessonIndex = 0;
      lessonNum = course.lessons[0].id;
    }

    const lesson = course.lessons[lessonIndex];
    setLastWatched(course.id, lesson.id);
    document.title = `${lesson.title} — ${course.title} | Learn Digital Free`;

    // Breadcrumb
    const breadcrumbEl = document.getElementById("classroomBreadcrumb");
    if (breadcrumbEl) {
      breadcrumbEl.innerHTML = `
        <a href="courses.html">Courses</a>
        <span>/</span>
        <span>${escapeHtml(course.title)}</span>
        <span>/</span>
        <strong style="color:var(--text-primary);">Lesson ${lessonIndex + 1}</strong>
      `;
    }

    // Video Embed (youtube-nocookie.com)
    const videoStageEl = document.getElementById("videoStage");
    if (videoStageEl) {
      videoStageEl.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(lesson.youtubeId)}?rel=0&modestbranding=1"
          title="${escapeHtml(lesson.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>
      `;
    }

    // Lesson Metadata
    const metaEl = document.getElementById("lessonMetaBadges");
    if (metaEl) {
      metaEl.innerHTML = `
        <span class="badge badge-emerald">${escapeHtml(course.trackCode)} • ${escapeHtml(course.category)}</span>
        <span class="badge badge-neutral">Lesson ${lessonIndex + 1} of ${course.lessons.length}</span>
        <span class="badge badge-neutral">Duration: ${escapeHtml(lesson.duration)}</span>
      `;
    }

    const titleEl = document.getElementById("lessonTitle");
    const summaryEl = document.getElementById("lessonSummary");
    const takeawaysEl = document.getElementById("lessonTakeaways");

    if (titleEl) titleEl.textContent = lesson.title;
    if (summaryEl) summaryEl.textContent = lesson.summary;
    if (takeawaysEl) {
      takeawaysEl.innerHTML = (lesson.takeaways || [])
        .map((t) => `<li>${escapeHtml(t)}</li>`)
        .join("");
    }

    // Mark as Completed Toggle Button
    const completeBtn = document.getElementById("markCompleteBtn");
    function renderCompleteBtn() {
      if (!completeBtn) return;
      const done = isLessonCompleted(course.id, lesson.id);
      completeBtn.className = `btn btn-complete ${done ? "completed" : ""}`;
      completeBtn.innerHTML = done
        ? `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> Completed`
        : `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg> Mark as Completed`;
    }

    if (completeBtn) {
      renderCompleteBtn();
      completeBtn.addEventListener("click", () => {
        toggleLessonCompletion(course.id, lesson.id);
        renderCompleteBtn();
        renderSyllabusSidebar();
      });
    }

    // Previous / Next Lesson Links
    const prevBtn = document.getElementById("prevLessonLink");
    const nextBtn = document.getElementById("nextLessonLink");

    if (prevBtn) {
      if (lessonIndex > 0) {
        const prevLesson = course.lessons[lessonIndex - 1];
        prevBtn.href = `lesson.html?course=${encodeURIComponent(course.id)}&lesson=${prevLesson.id}`;
        prevBtn.removeAttribute("aria-disabled");
      } else {
        prevBtn.href = "#";
        prevBtn.style.opacity = "0.4";
        prevBtn.style.pointerEvents = "none";
      }
    }

    if (nextBtn) {
      if (lessonIndex < course.lessons.length - 1) {
        const nextLesson = course.lessons[lessonIndex + 1];
        nextBtn.href = `lesson.html?course=${encodeURIComponent(course.id)}&lesson=${nextLesson.id}`;
        nextBtn.textContent = "Next Lesson →";
      } else {
        nextBtn.href = "courses.html";
        nextBtn.textContent = "Finish & Browse All Courses →";
      }
    }

    // Right Syllabus Sidebar
    function renderSyllabusSidebar() {
      const stats = getCourseStats(course);
      const sidebarTitleEl = document.getElementById("sidebarCourseTitle");
      const sidebarStatsEl = document.getElementById("sidebarProgressText");
      const sidebarBarEl = document.getElementById("sidebarProgressBar");
      const listEl = document.getElementById("syllabusList");

      if (sidebarTitleEl) sidebarTitleEl.textContent = course.title;
      if (sidebarStatsEl) sidebarStatsEl.textContent = `${stats.completed} of ${stats.total} completed (${stats.percent}%)`;
      if (sidebarBarEl) sidebarBarEl.style.width = `${stats.percent}%`;

      if (listEl) {
        listEl.innerHTML = course.lessons.map((item, idx) => {
          const isCurrent = item.id === lesson.id;
          const isDone = isLessonCompleted(course.id, item.id);
          return `
            <a href="lesson.html?course=${encodeURIComponent(course.id)}&lesson=${item.id}"
               class="syllabus-item ${isCurrent ? "active" : ""} ${isDone ? "completed" : ""}">
              <span class="lesson-status-dot">
                ${isDone ? "✓" : idx + 1}
              </span>
              <div style="flex:1; min-width:0;">
                <div style="font-size:0.88rem; font-weight:${isCurrent ? "700" : "500"}; line-height:1.35;">
                  ${escapeHtml(item.title)}
                </div>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">
                  ${escapeHtml(item.duration)} ${isCurrent ? "• Now Playing" : ""}
                </div>
              </div>
            </a>
          `;
        }).join("");
      }
    }

    renderSyllabusSidebar();

    // Collapsible Sidebar Toggle
    const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
    const classroomLayout = document.getElementById("classroomLayout");
    if (toggleSidebarBtn && classroomLayout) {
      toggleSidebarBtn.addEventListener("click", () => {
        const collapsed = classroomLayout.classList.toggle("sidebar-collapsed");
        toggleSidebarBtn.textContent = collapsed ? "Show Syllabus" : "Hide Syllabus";
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. ABOUT PAGE CONTROLLER (about.html)
  ------------------------------------------------------------------------ */
  function initAboutPage() {
    // FAQ Accordion
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // Static GitHub Pages Feedback Form Handler
    const form = document.getElementById("feedbackForm");
    const status = document.getElementById("feedbackStatus");
    if (form && status) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        status.style.display = "block";
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP
  ------------------------------------------------------------------------ */
  initTheme();
  document.addEventListener("DOMContentLoaded", () => {
    injectChrome();
    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "courses") initCoursesPage();
    if (page === "lesson") initLessonPage();
    if (page === "about") initAboutPage();
  });
})();