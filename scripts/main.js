(function () {
  const data = window.ICPC_DATA;
  if (!data) return;

  // Theme management
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("icpc-blog-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("icpc-blog-theme", next);
  }

  themeToggle?.addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (event) => {
    const tag = event.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key.toLowerCase() === "t") {
      toggleTheme();
    }
  });

  // Reading progress bar
  const progressBar = document.getElementById("progressBar");
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Active TOC highlighting
  const tocLinks = Array.from(document.querySelectorAll("[data-toc-link]"));
  const sections = tocLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          tocLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Problem grid
  const problemGrid = document.getElementById("problemGrid");
  const detailBadge = document.getElementById("detailBadge");
  const detailHeading = document.getElementById("detailHeading");
  const detailStatus = document.getElementById("detailStatus");
  const detailBody = document.getElementById("detailBody");

  function selectProblem(problemId) {
    const problem = data.problems.find((p) => p.id === problemId);
    if (!problem) return;

    problemGrid?.querySelectorAll(".problem-btn").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.problem === problem.id);
    });

    const isUnsolved = problem.status !== "ac";
    if (detailBadge) {
      detailBadge.textContent = problem.id;
      detailBadge.classList.toggle("is-unsolved", isUnsolved);
    }
    if (detailHeading) {
      detailHeading.textContent = `Problem ${problem.id}`;
    }
    if (detailStatus) {
      detailStatus.textContent = isUnsolved ? "UNSOLVED · FREEZE" : "AC · 0 WA";
      detailStatus.classList.toggle("is-unsolved", isUnsolved);
    }
    if (detailBody) {
      detailBody.textContent = problem.note;
    }
  }

  if (problemGrid) {
    problemGrid.innerHTML = data.problems
      .map((problem) => {
        const cls = problem.status === "ac" ? "is-ac" : "is-unsolved";
        const tag = problem.status === "ac" ? "AC" : "MISS";
        return `
          <button class="problem-btn ${cls}" type="button" data-problem="${problem.id}" role="listitem" aria-label="Problem ${problem.id} ${tag}">
            <span class="problem-letter">${problem.id}</span>
            <span class="problem-tag">${tag}</span>
          </button>
        `;
      })
      .join("");

    problemGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".problem-btn");
      if (btn) selectProblem(btn.dataset.problem);
    });

    selectProblem("A");
  }

  // Interactive 5-hour timeline
  const timelineList = document.getElementById("timelineList");
  const phaseFilters = document.getElementById("phaseFilters");
  const expandAllBtn = document.getElementById("expandAllBtn");
  const collapseAllBtn = document.getElementById("collapseAllBtn");

  function renderTimeline(filter = "all") {
    if (!timelineList) return;
    const items =
      filter === "all"
        ? data.timeline
        : data.timeline.filter((item) => item.phase === filter);

    timelineList.innerHTML = items
      .map((item, idx) => {
        const isOpen = idx === 0 || filter !== "all";
        const toneClass =
          item.tone === "amber" ? "is-amber" : item.tone === "blue" ? "is-blue" : "";
        const tagsHtml = item.tags
          .map((tag) => `<span class="mini-tag">${tag}</span>`)
          .join("");

        return `
          <div class="timeline-item ${isOpen ? "is-open" : ""}">
            <button class="timeline-trigger" type="button" aria-expanded="${isOpen}">
              <span class="timeline-time ${toneClass}">${item.time}</span>
              <span>
                <span class="timeline-heading">${item.title}</span>
                <span class="timeline-summary">${item.summary}</span>
              </span>
              <span class="timeline-chevron" aria-hidden="true">▾</span>
            </button>
            <div class="timeline-panel">
              <p>${item.body}</p>
              <div class="timeline-tags">${tagsHtml}</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  timelineList?.addEventListener("click", (event) => {
    const trigger = event.target.closest(".timeline-trigger");
    if (!trigger) return;
    const item = trigger.closest(".timeline-item");
    const nextOpen = !item.classList.contains("is-open");
    item.classList.toggle("is-open", nextOpen);
    trigger.setAttribute("aria-expanded", String(nextOpen));
  });

  phaseFilters?.addEventListener("click", (event) => {
    const pill = event.target.closest(".pill");
    if (!pill) return;
    phaseFilters.querySelectorAll(".pill").forEach((el) => {
      el.classList.toggle("is-active", el === pill);
    });
    renderTimeline(pill.dataset.filter || "all");
  });

  expandAllBtn?.addEventListener("click", () => {
    timelineList?.querySelectorAll(".timeline-item").forEach((item) => {
      item.classList.add("is-open");
      item.querySelector(".timeline-trigger")?.setAttribute("aria-expanded", "true");
    });
  });

  collapseAllBtn?.addEventListener("click", () => {
    timelineList?.querySelectorAll(".timeline-item").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".timeline-trigger")?.setAttribute("aria-expanded", "false");
    });
  });

  renderTimeline("all");

  // Scoreboard view switcher
  const scoreboardBody = document.getElementById("scoreboardBody");
  const boardNote = document.getElementById("boardNote");
  const modeButtons = Array.from(document.querySelectorAll("[data-board-mode]"));

  function renderScoreboard(mode) {
    if (!scoreboardBody) return;
    const rows = data.scoreboard[mode] || data.scoreboard.final;
    scoreboardBody.innerHTML = rows
      .map((row) => {
        const ourTag = row.isOurs ? `<span class="our-tag">US</span>` : "";
        return `
          <tr class="${row.isOurs ? "is-ours" : ""}">
            <td><span class="rank-pill">${row.rank}</span></td>
            <td>
              ${row.team}${ourTag}
            </td>
            <td>
              <span class="team-cell-sub">${row.institute}</span>
            </td>
            <td class="num">${row.solved}</td>
            <td class="num">${row.time}</td>
            <td class="num">${row.note}</td>
          </tr>
        `;
      })
      .join("");

    if (boardNote) {
      boardNote.textContent =
        mode === "freeze"
          ? "BTech in CP led the visible board before freeze. Other top-4 teams' exact pre-freeze counts are left blank."
          : "Showing official final standings.";
    }
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.boardMode || "final";
      modeButtons.forEach((el) => el.classList.toggle("is-active", el === btn));
      renderScoreboard(mode);
    });
  });

  renderScoreboard("final");

  // Gallery local image preview dropzones
  const dropzones = Array.from(document.querySelectorAll(".dropzone"));
  dropzones.forEach((zone) => {
    const input = zone.querySelector('input[type="file"]');
    const img = zone.querySelector(".dropzone-preview");
    const empty = zone.querySelector(".dropzone-empty");
    const clearBtn = zone.querySelector(".dropzone-clear");
    let currentUrl = null;

    function showFile(file) {
      if (!file || !file.type.startsWith("image/")) return;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = URL.createObjectURL(file);
      img.src = currentUrl;
      img.hidden = false;
      empty.hidden = true;
      clearBtn.hidden = false;
    }

    function clearPreview(event) {
      event.preventDefault();
      event.stopPropagation();
      if (currentUrl) {
        URL.revokeObjectURL(currentUrl);
        currentUrl = null;
      }
      img.removeAttribute("src");
      img.hidden = true;
      empty.hidden = false;
      clearBtn.hidden = true;
      if (input) input.value = "";
    }

    input?.addEventListener("change", () => {
      const file = input.files?.[0];
      if (file) showFile(file);
    });

    clearBtn?.addEventListener("click", clearPreview);

    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("is-dragover");
    });

    zone.addEventListener("dragleave", () => {
      zone.classList.remove("is-dragover");
    });

    zone.addEventListener("drop", (event) => {
      event.preventDefault();
      zone.classList.remove("is-dragover");
      const file = event.dataTransfer?.files?.[0];
      if (file) showFile(file);
    });
  });
})();
