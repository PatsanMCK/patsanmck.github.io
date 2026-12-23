(function initBioSite() {
  const DATA = window.BIO_DATA;
  if (!DATA) return;

  const STORAGE_LANG = "patsanmck-bio-lang";
  const STORAGE_THEME = "patsanmck-bio-theme";
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    lang: readSaved(STORAGE_LANG, ["ru", "en"], "ru"),
    theme: readSaved(STORAGE_THEME, ["dark", "light"], "dark"),
    category: "all",
    query: "",
    bsscSceneIdx: 0,
    bsscTransition: "shutter", // "shutter" | "stinger"
    scoresaber: DATA.bakedScoreSaber,
    topScores: DATA.bakedTopScores,
    syncMode: "baked", // "baked" | "loading" | "synced" | "error"
    openProjectId: null,
    lastFocusedElement: null,
    cmdQuery: "",
    cmdActiveIdx: 0,
    cmdLastFocus: null
  };

  let luminaController = null;
  let bsscWipeTimer = null;
  let bsscSwapTimer = null;

  const els = {
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    themeToggleText: document.getElementById("theme-toggle-text"),
    cmdOpenBtn: document.getElementById("cmd-open-btn"),
    mobileCmdOpenBtn: document.getElementById("mobile-cmd-open-btn"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuLabel: document.getElementById("mobile-menu-label"),
    mobileNavPanel: document.getElementById("mobile-nav-panel"),
    heroAvatar: document.getElementById("hero-avatar"),
    heroGlobalRank: document.getElementById("hero-global-rank"),
    heroCountryRank: document.getElementById("hero-country-rank"),
    heroPp: document.getElementById("hero-pp"),
    swingBody: document.getElementById("swing-benchmark-body"),
    bsscStageContent: document.getElementById("bssc-stage-content"),
    bsscWipeLayer: document.getElementById("bssc-wipe-layer"),
    bsscSceneTabs: document.getElementById("bssc-scene-tabs"),
    bsscTrShutter: document.getElementById("bssc-tr-shutter"),
    bsscTrStinger: document.getElementById("bssc-tr-stinger"),
    luminaCanvas: document.getElementById("lumina-canvas"),
    luminaFallback: document.getElementById("lumina-fallback"),
    luminaStatus: document.getElementById("lumina-status"),
    luminaScene0: document.getElementById("lumina-scene-0"),
    luminaScene1: document.getElementById("lumina-scene-1"),
    luminaPlayToggle: document.getElementById("lumina-play-toggle"),
    luminaResetCam: document.getElementById("lumina-reset-cam"),
    categoryTabs: document.getElementById("category-tabs"),
    searchInput: document.getElementById("project-search"),
    archiveCount: document.getElementById("archive-count"),
    projectDirectory: document.getElementById("project-directory"),
    archiveEmpty: document.getElementById("archive-empty"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    refreshScoresaberBtn: document.getElementById("refresh-scoresaber-btn"),
    scoresaberStatus: document.getElementById("scoresaber-status"),
    scoresaberStatusText: document.getElementById("scoresaber-status-text"),
    scoresaberRetryBtn: document.getElementById("scoresaber-retry-btn"),
    scoresaberMetrics: document.getElementById("scoresaber-metrics"),
    scoresaberTopList: document.getElementById("scoresaber-top-list"),
    stackLedger: document.getElementById("stack-ledger"),
    thanksAvatar: document.getElementById("thanks-avatar"),
    dialog: document.getElementById("project-dialog"),
    dialogDomain: document.getElementById("dialog-domain"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogSummary: document.getElementById("dialog-summary"),
    dialogHighlights: document.getElementById("dialog-highlights"),
    dialogStack: document.getElementById("dialog-stack"),
    dialogSourcePath: document.getElementById("dialog-source-path"),
    dialogRepoLink: document.getElementById("dialog-repo-link"),
    dialogCloseBtn: document.getElementById("dialog-close-btn"),
    cmdDialog: document.getElementById("cmd-dialog"),
    cmdCloseBtn: document.getElementById("cmd-close-btn"),
    cmdInput: document.getElementById("cmd-input"),
    cmdList: document.getElementById("cmd-list"),
    cmdEmpty: document.getElementById("cmd-empty")
  };

  function readSaved(key, allowed, fallback) {
    try {
      const value = localStorage.getItem(key);
      return allowed.includes(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function writeSaved(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore restricted storage
    }
  }

  function getText(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function formatNumber(value, decimals = 0) {
    const locale = state.lang === "ru" ? "ru-RU" : "en-US";
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }

  function formatDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    const locale = state.lang === "ru" ? "ru-RU" : "en-US";
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(date);
  }

  function formatDifficulty(raw) {
    if (!raw) return "";
    if (raw.includes("ExpertPlus")) return "Expert+";
    if (raw.includes("Expert")) return "Expert";
    if (raw.includes("Hard")) return "Hard";
    if (raw.includes("Normal")) return "Normal";
    return "Easy";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const t = DATA.i18n[state.lang];
    const isLight = state.theme === "light";
    els.themeToggle.setAttribute("aria-pressed", String(isLight));
    els.themeToggle.setAttribute(
      "aria-label",
      isLight ? t.controls.themeToDark : t.controls.themeToLight
    );
    els.themeToggleText.textContent = isLight
      ? (state.lang === "ru" ? "Тёмная" : "Dark")
      : (state.lang === "ru" ? "Светлая" : "Light");
  }

  function applyStaticCopy() {
    const t = DATA.i18n[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const text = getText(t, key);
      if (typeof text === "string") {
        node.textContent = text;
      }
    });

    els.heroAvatar.alt = t.hero.avatarAlt;
    if (els.thanksAvatar && t.thanks) {
      els.thanksAvatar.alt = t.thanks.avatarAlt;
    }
    els.searchInput.placeholder = t.archive.searchPlaceholder;
    els.cmdInput.placeholder = t.cmd.placeholder;
    els.langToggle.textContent = state.lang === "ru" ? "EN" : "RU";
    els.langToggle.setAttribute("aria-label", t.controls.langSwitchLabel);
    els.cmdOpenBtn.setAttribute("aria-label", t.controls.cmdOpenAria);

    const menuExpanded = els.mobileMenuToggle.getAttribute("aria-expanded") === "true";
    els.mobileMenuLabel.textContent = menuExpanded ? t.controls.menuClose : t.controls.menuOpen;

    applyTheme();
  }

  /* ========================================================================
     SwingID Table
     ======================================================================== */
  function renderSwingBenchmarks() {
    els.swingBody.innerHTML = "";
    DATA.swingBenchmarks.forEach((row) => {
      const tr = document.createElement("tr");
      if (row.best) tr.className = "row-best";
      [row.model, row.found, row.fpr, row.prAuc, row.eer].forEach((cellValue) => {
        const td = document.createElement("td");
        td.textContent = cellValue;
        tr.appendChild(td);
      });
      els.swingBody.appendChild(tr);
    });
  }

  /* ========================================================================
     Interactive BSSC Broadcast Preview
     ======================================================================== */
  function triggerBsscWipe(onMidpoint) {
    clearTimeout(bsscWipeTimer);
    clearTimeout(bsscSwapTimer);
    if (prefersReducedMotion || !els.bsscWipeLayer) {
      if (typeof onMidpoint === "function") onMidpoint();
      return;
    }
    const isStinger = state.bsscTransition === "stinger";
    const totalMs = isStinger ? 840 : 740;
    const swapMs = isStinger ? 370 : 340;
    els.bsscWipeLayer.classList.remove("run-shutter", "run-stinger");
    void els.bsscWipeLayer.offsetWidth;
    els.bsscWipeLayer.classList.add(isStinger ? "run-stinger" : "run-shutter");
    if (typeof onMidpoint === "function") {
      bsscSwapTimer = setTimeout(onMidpoint, swapMs);
    }
    bsscWipeTimer = setTimeout(() => {
      els.bsscWipeLayer.classList.remove("run-shutter", "run-stinger");
    }, totalMs);
  }

  function renderBsscStage() {
    const scenes = DATA.i18n[state.lang].flagships.bssc.scenes;
    const active = scenes[state.bsscSceneIdx] || scenes[0];

    els.bsscStageContent.innerHTML = "";

    const top = document.createElement("div");
    top.className = "bssc-stage-top";
    const badge = document.createElement("span");
    badge.textContent = active.previewBadge;
    const keyTag = document.createElement("span");
    keyTag.textContent = `/overlay?scene=${active.key}`;
    top.append(badge, keyTag);

    const main = document.createElement("div");
    main.className = "bssc-stage-main";
    const title = document.createElement("p");
    title.className = "bssc-stage-title";
    title.textContent = active.previewTitle;
    const meta = document.createElement("p");
    meta.className = "bssc-stage-meta";
    meta.textContent = active.previewMeta;
    main.append(title, meta);

    const items = document.createElement("ul");
    items.className = "bssc-stage-items";
    active.previewItems.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      items.appendChild(li);
    });

    els.bsscStageContent.append(top, main, items);
  }

  function renderBsscControls() {
    const scenes = DATA.i18n[state.lang].flagships.bssc.scenes;
    els.bsscTrShutter.setAttribute("aria-pressed", String(state.bsscTransition === "shutter"));
    els.bsscTrStinger.setAttribute("aria-pressed", String(state.bsscTransition === "stinger"));

    els.bsscSceneTabs.innerHTML = "";
    scenes.forEach((scene, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bssc-scene-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.bsscSceneIdx === idx));
      btn.dataset.sceneIdx = String(idx);

      const keySpan = document.createElement("span");
      keySpan.className = "bssc-scene-btn-key";
      keySpan.textContent = scene.key;

      const labelSpan = document.createElement("span");
      labelSpan.className = "bssc-scene-btn-label";
      labelSpan.textContent = scene.label;

      btn.append(keySpan, labelSpan);

      btn.addEventListener("click", () => {
        if (state.bsscSceneIdx !== idx) {
          state.bsscSceneIdx = idx;
          renderBsscControls();
          triggerBsscWipe(renderBsscStage);
        } else {
          triggerBsscWipe();
        }
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const nextIdx = event.key === "ArrowRight"
          ? (idx + 1) % scenes.length
          : (idx - 1 + scenes.length) % scenes.length;
        state.bsscSceneIdx = nextIdx;
        renderBsscControls();
        triggerBsscWipe(renderBsscStage);
        const target = els.bsscSceneTabs.querySelector(`[data-scene-idx="${nextIdx}"]`);
        if (target) target.focus();
      });

      els.bsscSceneTabs.appendChild(btn);
    });
  }

  /* ========================================================================
     Lumina WebGL2 Preview
     ======================================================================== */
  function updateLuminaUI() {
    const t = DATA.i18n[state.lang].lumina;
    if (!luminaController || !luminaController.supported) {
      els.luminaCanvas.hidden = true;
      els.luminaFallback.hidden = false;
      els.luminaStatus.textContent = t.statusUnsupported;
      els.luminaScene0.disabled = true;
      els.luminaScene1.disabled = true;
      els.luminaPlayToggle.disabled = true;
      els.luminaResetCam.disabled = true;
      return;
    }

    const playing = luminaController.isPlaying();
    const scene = luminaController.getScene();

    els.luminaScene0.className = scene === 0 ? "btn btn-primary" : "btn btn-secondary";
    els.luminaScene1.className = scene === 1 ? "btn btn-primary" : "btn btn-secondary";
    els.luminaScene0.setAttribute("aria-pressed", String(scene === 0));
    els.luminaScene1.setAttribute("aria-pressed", String(scene === 1));

    els.luminaPlayToggle.setAttribute("aria-pressed", String(playing));
    els.luminaPlayToggle.textContent = playing ? t.pause : t.play;
    const modeTag = luminaController.mode === "canvas2d" ? "Canvas2D" : "WebGL2";
    els.luminaStatus.textContent = playing
      ? `${t.statusRunning} (${modeTag})`
      : `${t.statusPaused} (${modeTag})`;
  }

  function initLumina() {
    if (typeof window.createLuminaPreview === "function" && els.luminaCanvas) {
      luminaController = window.createLuminaPreview(els.luminaCanvas, updateLuminaUI);
    }
    updateLuminaUI();
  }

  /* ========================================================================
     Project Archive Filter & Search
     ======================================================================== */
  function renderCategoryTabs() {
    const categories = DATA.i18n[state.lang].archive.categories;
    const keys = Object.keys(categories);
    els.categoryTabs.innerHTML = "";

    keys.forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === key));
      btn.dataset.category = key;
      btn.textContent = categories[key];

      btn.addEventListener("click", () => {
        state.category = key;
        renderCategoryTabs();
        renderProjectDirectory();
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const idx = keys.indexOf(key);
        const nextIdx = event.key === "ArrowRight"
          ? (idx + 1) % keys.length
          : (idx - 1 + keys.length) % keys.length;
        state.category = keys[nextIdx];
        renderCategoryTabs();
        renderProjectDirectory();
        const target = els.categoryTabs.querySelector(`[data-category="${state.category}"]`);
        if (target) target.focus();
      });

      els.categoryTabs.appendChild(btn);
    });
  }

  function matchesProject(project) {
    if (state.category !== "all" && project.category !== state.category) {
      return false;
    }
    const q = state.query.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      project.title.ru,
      project.title.en,
      project.domain.ru,
      project.domain.en,
      project.summary.ru,
      project.summary.en,
      project.stack.join(" "),
      project.sourcePath
    ].join(" ").toLowerCase();

    return haystack.includes(q);
  }

  function renderProjectDirectory() {
    const t = DATA.i18n[state.lang].archive;
    const matched = DATA.projects.filter(matchesProject);

    els.archiveCount.textContent = t.countTemplate
      .replace("{shown}", String(matched.length))
      .replace("{total}", String(DATA.projects.length));

    els.projectDirectory.innerHTML = "";

    if (matched.length === 0) {
      els.projectDirectory.hidden = true;
      els.archiveEmpty.hidden = false;
      return;
    }

    els.projectDirectory.hidden = false;
    els.archiveEmpty.hidden = true;

    matched.forEach((project) => {
      const li = document.createElement("li");
      li.className = "project-row";

      const head = document.createElement("div");
      head.className = "project-row-head";

      const title = document.createElement("h3");
      title.className = "project-row-title";
      title.textContent = project.title[state.lang];

      const domain = document.createElement("span");
      domain.className = "project-row-domain";
      domain.textContent = project.domain[state.lang];
      head.append(title, domain);

      const body = document.createElement("div");
      body.className = "project-row-body";

      const summary = document.createElement("p");
      summary.className = "project-row-summary";
      summary.textContent = project.summary[state.lang];

      const tags = document.createElement("ul");
      tags.className = "tag-list";
      project.stack.forEach((tech) => {
        const tag = document.createElement("li");
        tag.className = "tag-item";
        tag.textContent = tech;
        tags.appendChild(tag);
      });
      body.append(summary, tags);

      const actions = document.createElement("div");
      actions.className = "project-row-actions";

      const specBtn = document.createElement("button");
      specBtn.type = "button";
      specBtn.className = "btn btn-secondary";
      specBtn.textContent = t.openSpecs;
      specBtn.addEventListener("click", () => openProjectDialog(project.id, specBtn));
      actions.appendChild(specBtn);

      if (project.repo) {
        const repoLink = document.createElement("a");
        repoLink.className = "btn btn-secondary";
        repoLink.href = project.repo;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.textContent = t.openRepo;
        actions.appendChild(repoLink);
      }

      li.append(head, body, actions);
      els.projectDirectory.appendChild(li);
    });
  }

  /* ========================================================================
     ScoreSaber Metrics + Top 5 Plays
     ======================================================================== */
  function renderTopScores() {
    const t = DATA.i18n[state.lang].beatsaber;
    els.scoresaberTopList.innerHTML = "";

    state.topScores.slice(0, 5).forEach((entry) => {
      const score = entry.score || {};
      const lb = entry.leaderboard || {};
      const acc = lb.maxScore ? (score.baseScore / lb.maxScore) * 100 : 0;
      const diff = formatDifficulty(lb.difficulty && lb.difficulty.difficultyRaw);
      const stars = typeof lb.stars === "number" ? `${lb.stars.toFixed(2)}★` : "";

      const li = document.createElement("li");
      li.className = "score-row";

      const cover = document.createElement("img");
      cover.className = "score-cover";
      cover.width = 56;
      cover.height = 56;
      cover.loading = "lazy";
      cover.decoding = "async";
      cover.src = lb.coverImage || "assets/avatar.jpg";
      cover.alt = `${lb.songName || "Beat Saber map"} cover`;
      cover.addEventListener("error", () => {
        if (!cover.dataset.fallbackUsed) {
          cover.dataset.fallbackUsed = "1";
          cover.src = "assets/avatar.jpg";
        }
      });

      const info = document.createElement("div");
      info.className = "score-info";
      const song = document.createElement("p");
      song.className = "score-song";
      song.textContent = lb.songName || "Unknown map";
      const artist = document.createElement("p");
      artist.className = "score-artist";
      artist.textContent = [lb.songAuthorName, diff, stars].filter(Boolean).join(", ");
      info.append(song, artist);

      const stats = document.createElement("div");
      stats.className = "score-stats";

      const ppEl = document.createElement("span");
      ppEl.className = "score-pp";
      ppEl.textContent = `${formatNumber(score.pp || 0, 2)} pp`;

      const accEl = document.createElement("span");
      accEl.textContent = `${formatNumber(acc, 2)}%`;

      const missEl = document.createElement("span");
      if (score.fullCombo || ((score.missedNotes || 0) === 0 && (score.badCuts || 0) === 0)) {
        missEl.textContent = t.topFc;
      } else {
        const m = score.missedNotes || 0;
        const missWord = m === 1 ? t.topMissSingular : t.topMissPlural;
        const bc = score.badCuts || 0;
        missEl.textContent = bc > 0 ? `${m} ${missWord}, ${bc} ${t.topBadCuts}` : `${m} ${missWord}`;
      }

      const rankEl = document.createElement("span");
      rankEl.textContent = `#${formatNumber(score.rank || 0)}`;

      stats.append(ppEl, accEl, missEl, rankEl);

      const link = document.createElement("a");
      link.className = "score-link";
      link.href = `https://scoresaber.com/leaderboard/${lb.id}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = t.topOpenLeaderboard;

      li.append(cover, info, stats, link);
      els.scoresaberTopList.appendChild(li);
    });
  }

  function renderScoreSaber() {
    const t = DATA.i18n[state.lang].beatsaber;
    const ss = state.scoresaber;
    const stats = ss.scoreStats || {};

    els.heroGlobalRank.textContent = `#${formatNumber(ss.rank)}`;
    els.heroCountryRank.textContent = `#${formatNumber(ss.countryRank)}`;
    els.heroPp.textContent = `${formatNumber(Math.round(ss.pp))} pp`;

    const snapshotLabel = DATA.profile.snapshotDate[state.lang];
    els.scoresaberStatus.classList.toggle("is-error", state.syncMode === "error");
    els.scoresaberRetryBtn.hidden = state.syncMode !== "error";
    els.refreshScoresaberBtn.disabled = state.syncMode === "loading";

    if (state.syncMode === "loading") {
      els.scoresaberStatusText.textContent = t.refreshing;
    } else if (state.syncMode === "synced") {
      els.scoresaberStatusText.textContent = `${t.statusSynced} (${snapshotLabel}).`;
    } else if (state.syncMode === "error") {
      els.scoresaberStatusText.textContent = t.statusError;
    } else {
      els.scoresaberStatusText.textContent = `${t.statusBaked} (${snapshotLabel}).`;
    }

    const metricItems = [
      { label: t.metrics.global, value: `#${formatNumber(ss.rank)}` },
      { label: t.metrics.country, value: `#${formatNumber(ss.countryRank)}` },
      { label: t.metrics.pp, value: `${formatNumber(ss.pp, 2)} pp` },
      {
        label: t.metrics.acc,
        value: typeof stats.averageRankedAccuracy === "number"
          ? `${formatNumber(stats.averageRankedAccuracy, 2)}%`
          : "N/A"
      },
      {
        label: t.metrics.plays,
        value: `${formatNumber(stats.rankedPlayCount || 0)} / ${formatNumber(stats.totalPlayCount || 0)}`
      },
      { label: t.metrics.since, value: formatDate(ss.firstSeen) }
    ];

    els.scoresaberMetrics.innerHTML = "";
    metricItems.forEach((item) => {
      const wrap = document.createElement("div");
      wrap.className = "metric-item";
      const dt = document.createElement("dt");
      dt.textContent = item.label;
      const dd = document.createElement("dd");
      dd.textContent = item.value;
      wrap.append(dt, dd);
      els.scoresaberMetrics.appendChild(wrap);
    });

    renderTopScores();
  }

  async function syncScoreSaberFiles() {
    state.syncMode = "loading";
    renderScoreSaber();

    try {
      const ts = Date.now();
      const [profileRes, topRes] = await Promise.all([
        fetch(`./scoresaber.json?t=${ts}`, { cache: "no-store" }),
        fetch(`./scoresaber-top.json?t=${ts}`, { cache: "no-store" })
      ]);
      if (!profileRes.ok) throw new Error(`HTTP ${profileRes.status}`);
      const profileData = await profileRes.json();
      if (!profileData || typeof profileData.rank !== "number") {
        throw new Error("Invalid scoresaber.json");
      }
      state.scoresaber = profileData;

      if (topRes.ok) {
        const topData = await topRes.json();
        if (topData && Array.isArray(topData.playerScores) && topData.playerScores.length > 0) {
          state.topScores = topData.playerScores;
        }
      }
      state.syncMode = "synced";
    } catch {
      state.syncMode = "error";
    }
    renderScoreSaber();
  }

  /* ========================================================================
     Stack Ledger
     ======================================================================== */
  function renderStackLedger() {
    const groups = DATA.i18n[state.lang].stack.groups;
    els.stackLedger.innerHTML = "";
    groups.forEach((group) => {
      const col = document.createElement("div");
      col.className = "stack-group";

      const title = document.createElement("h3");
      title.className = "stack-group-title";
      title.textContent = group.title;

      const ul = document.createElement("ul");
      group.items.forEach((entry) => {
        const li = document.createElement("li");
        li.textContent = entry;
        ul.appendChild(li);
      });

      col.append(title, ul);
      els.stackLedger.appendChild(col);
    });
  }

  /* ========================================================================
     Project Details Dialog
     ======================================================================== */
  function populateProjectDialog(project) {
    els.dialogDomain.textContent = project.domain[state.lang];
    els.dialogTitle.textContent = project.title[state.lang];
    els.dialogSummary.textContent = project.summary[state.lang];
    els.dialogSourcePath.textContent = project.sourcePath;

    els.dialogHighlights.innerHTML = "";
    project.highlights[state.lang].forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      els.dialogHighlights.appendChild(li);
    });

    els.dialogStack.innerHTML = "";
    project.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.className = "tag-item";
      li.textContent = tech;
      els.dialogStack.appendChild(li);
    });

    if (project.repo) {
      els.dialogRepoLink.href = project.repo;
      els.dialogRepoLink.hidden = false;
    } else {
      els.dialogRepoLink.hidden = true;
    }
  }

  function openProjectDialog(projectId, triggerEl) {
    const project = DATA.projects.find((item) => item.id === projectId);
    if (!project) return;
    state.openProjectId = projectId;
    state.lastFocusedElement = triggerEl || document.activeElement;
    populateProjectDialog(project);
    if (typeof els.dialog.showModal === "function") {
      els.dialog.showModal();
    } else {
      els.dialog.setAttribute("open", "");
    }
    els.dialogCloseBtn.focus();
  }

  function closeProjectDialog() {
    if (els.dialog.open) {
      els.dialog.close();
    }
    state.openProjectId = null;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  /* ========================================================================
     Command Palette (Ctrl+K / /)
     ======================================================================== */
  function buildCommands() {
    const t = DATA.i18n[state.lang];
    const items = [
      {
        id: "act-lumina-bulb",
        label: t.cmd.actLuminaBulb,
        group: t.cmd.groupActions,
        keywords: "lumina mandelbulb shader webgl 3d sdf",
        run: () => {
          document.getElementById("lumina-live").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          if (luminaController && luminaController.supported) {
            luminaController.setScene(1);
            luminaController.setPlaying(true);
          }
        }
      },
      {
        id: "act-bssc-stinger",
        label: t.cmd.actBsscStinger,
        group: t.cmd.groupActions,
        keywords: "bssc stinger overlay saba transition scene",
        run: () => {
          document.getElementById("bssc-showcase").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          state.bsscTransition = "stinger";
          state.bsscSceneIdx = (state.bsscSceneIdx + 1) % DATA.i18n[state.lang].flagships.bssc.scenes.length;
          renderBsscControls();
          triggerBsscWipe(renderBsscStage);
        }
      },
      {
        id: "act-scoresaber",
        label: t.cmd.actScoreRefresh,
        group: t.cmd.groupActions,
        keywords: "scoresaber beat saber rank pp top refresh",
        run: () => {
          document.getElementById("beatsaber").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          syncScoreSaberFiles();
        }
      },
      {
        id: "act-theme",
        label: t.cmd.actTheme,
        group: t.cmd.groupActions,
        keywords: "theme dark light тема светлая темная тёмная",
        run: () => {
          state.theme = state.theme === "dark" ? "light" : "dark";
          writeSaved(STORAGE_THEME, state.theme);
          applyTheme();
        }
      },
      {
        id: "act-lang",
        label: t.cmd.actLang,
        group: t.cmd.groupActions,
        keywords: "lang language ru en язык русский английский",
        run: () => {
          state.lang = state.lang === "ru" ? "en" : "ru";
          writeSaved(STORAGE_LANG, state.lang);
          renderAll();
        }
      }
    ];

    const navTargets = [
      { id: "flagships", label: t.nav.flagships },
      { id: "lumina-live", label: t.nav.lumina },
      { id: "archive", label: t.nav.archive },
      { id: "beatsaber", label: t.nav.beatsaber },
      { id: "stack", label: t.nav.stack },
      { id: "contacts", label: t.nav.contacts }
    ];
    navTargets.forEach((nav) => {
      items.push({
        id: `nav-${nav.id}`,
        label: nav.label,
        group: t.cmd.groupNav,
        keywords: `${nav.id} ${nav.label}`,
        run: () => {
          const el = document.getElementById(nav.id);
          if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });
    });

    DATA.projects.forEach((project) => {
      items.push({
        id: `proj-${project.id}`,
        label: project.title[state.lang],
        group: t.cmd.groupProjects,
        keywords: `${project.title.ru} ${project.title.en} ${project.stack.join(" ")} ${project.domain.ru} ${project.domain.en}`,
        run: () => openProjectDialog(project.id, state.cmdLastFocus)
      });
    });

    return items;
  }

  function getFilteredCommands() {
    const q = state.cmdQuery.trim().toLowerCase();
    const all = buildCommands();
    if (!q) return all;
    return all.filter((cmd) =>
      `${cmd.label} ${cmd.group} ${cmd.keywords}`.toLowerCase().includes(q)
    );
  }

  function renderCmdList() {
    const matched = getFilteredCommands();
    els.cmdList.innerHTML = "";

    if (matched.length === 0) {
      els.cmdList.hidden = true;
      els.cmdEmpty.hidden = false;
      state.cmdActiveIdx = 0;
      return;
    }

    els.cmdList.hidden = false;
    els.cmdEmpty.hidden = true;
    if (state.cmdActiveIdx >= matched.length) state.cmdActiveIdx = 0;

    matched.forEach((cmd, idx) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(idx === state.cmdActiveIdx));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item-btn${idx === state.cmdActiveIdx ? " is-active" : ""}`;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = cmd.label;

      const groupSpan = document.createElement("span");
      groupSpan.className = "cmd-item-group";
      groupSpan.textContent = cmd.group;

      btn.append(labelSpan, groupSpan);
      btn.addEventListener("click", () => executeCommand(cmd));
      li.appendChild(btn);
      els.cmdList.appendChild(li);
    });
  }

  function openCmdPalette(triggerEl) {
    setMobileMenuOpen(false);
    state.cmdLastFocus = triggerEl || document.activeElement;
    state.cmdQuery = "";
    state.cmdActiveIdx = 0;
    els.cmdInput.value = "";
    renderCmdList();
    if (typeof els.cmdDialog.showModal === "function") {
      els.cmdDialog.showModal();
    } else {
      els.cmdDialog.setAttribute("open", "");
    }
    els.cmdInput.focus();
  }

  function closeCmdPalette(restoreFocus = true) {
    if (els.cmdDialog.open) {
      els.cmdDialog.close();
    }
    if (restoreFocus && state.cmdLastFocus && typeof state.cmdLastFocus.focus === "function") {
      state.cmdLastFocus.focus();
    }
  }

  function executeCommand(cmd) {
    const opensProject = cmd.id.startsWith("proj-");
    closeCmdPalette(!opensProject);
    cmd.run();
  }

  /* ========================================================================
     Mobile Menu & Global Render
     ======================================================================== */
  function setMobileMenuOpen(open) {
    const t = DATA.i18n[state.lang];
    els.mobileMenuToggle.setAttribute("aria-expanded", String(open));
    els.mobileNavPanel.hidden = !open;
    els.mobileMenuLabel.textContent = open ? t.controls.menuClose : t.controls.menuOpen;
  }

  function renderAll() {
    applyStaticCopy();
    renderSwingBenchmarks();
    renderBsscControls();
    renderBsscStage();
    updateLuminaUI();
    renderCategoryTabs();
    renderProjectDirectory();
    renderScoreSaber();
    renderStackLedger();
    if (state.openProjectId) {
      const activeProject = DATA.projects.find((item) => item.id === state.openProjectId);
      if (activeProject) populateProjectDialog(activeProject);
    }
    if (els.cmdDialog.open) {
      renderCmdList();
    }
  }

  /* ========================================================================
     Event Wiring
     ======================================================================== */
  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ru" ? "en" : "ru";
    writeSaved(STORAGE_LANG, state.lang);
    renderAll();
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    writeSaved(STORAGE_THEME, state.theme);
    applyTheme();
  });

  els.cmdOpenBtn.addEventListener("click", () => openCmdPalette(els.cmdOpenBtn));
  els.mobileCmdOpenBtn.addEventListener("click", () => openCmdPalette(els.mobileMenuToggle));

  els.mobileMenuToggle.addEventListener("click", () => {
    const isOpen = els.mobileMenuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isOpen);
  });

  els.mobileNavPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    const isCmdK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (isCmdK) {
      event.preventDefault();
      if (els.cmdDialog.open) {
        closeCmdPalette(true);
      } else {
        openCmdPalette(document.activeElement);
      }
      return;
    }

    const activeTag = document.activeElement && document.activeElement.tagName;
    const typingInField = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
    if (event.key === "/" && !typingInField && !els.cmdDialog.open && !els.dialog.open) {
      event.preventDefault();
      openCmdPalette(document.activeElement);
      return;
    }

    if (event.key === "Escape") {
      if (els.cmdDialog.open) {
        event.preventDefault();
        closeCmdPalette(true);
        return;
      }
      if (els.dialog.open) {
        event.preventDefault();
        closeProjectDialog();
        return;
      }
      const menuOpen = els.mobileMenuToggle.getAttribute("aria-expanded") === "true";
      if (menuOpen) {
        setMobileMenuOpen(false);
        els.mobileMenuToggle.focus();
      }
    }
  });

  els.bsscTrShutter.addEventListener("click", () => {
    state.bsscTransition = "shutter";
    renderBsscControls();
    triggerBsscWipe();
  });

  els.bsscTrStinger.addEventListener("click", () => {
    state.bsscTransition = "stinger";
    renderBsscControls();
    triggerBsscWipe();
  });

  els.luminaScene0.addEventListener("click", () => {
    if (luminaController && luminaController.supported) luminaController.setScene(0);
  });

  els.luminaScene1.addEventListener("click", () => {
    if (luminaController && luminaController.supported) luminaController.setScene(1);
  });

  els.luminaPlayToggle.addEventListener("click", () => {
    if (luminaController && luminaController.supported) {
      luminaController.setPlaying(!luminaController.isPlaying());
    }
  });

  els.luminaResetCam.addEventListener("click", () => {
    if (luminaController && luminaController.supported) luminaController.resetCamera();
  });

  els.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderProjectDirectory();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.query = "";
    els.searchInput.value = "";
    renderCategoryTabs();
    renderProjectDirectory();
    els.searchInput.focus();
  });

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectDialog(btn.getAttribute("data-open-project"), btn);
    });
  });

  els.dialogCloseBtn.addEventListener("click", closeProjectDialog);
  els.dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeProjectDialog();
  });
  els.dialog.addEventListener("click", (event) => {
    if (event.target === els.dialog) closeProjectDialog();
  });

  els.cmdCloseBtn.addEventListener("click", () => closeCmdPalette(true));
  els.cmdDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeCmdPalette(true);
  });
  els.cmdDialog.addEventListener("click", (event) => {
    if (event.target === els.cmdDialog) closeCmdPalette(true);
  });
  els.cmdInput.addEventListener("input", (event) => {
    state.cmdQuery = event.target.value;
    state.cmdActiveIdx = 0;
    renderCmdList();
  });
  els.cmdInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeCmdPalette(true);
      return;
    }
    const matched = getFilteredCommands();
    if (!matched.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      state.cmdActiveIdx = (state.cmdActiveIdx + 1) % matched.length;
      renderCmdList();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.cmdActiveIdx = (state.cmdActiveIdx - 1 + matched.length) % matched.length;
      renderCmdList();
    } else if (event.key === "Enter") {
      event.preventDefault();
      executeCommand(matched[state.cmdActiveIdx]);
    }
  });

  els.refreshScoresaberBtn.addEventListener("click", syncScoreSaberFiles);
  els.scoresaberRetryBtn.addEventListener("click", syncScoreSaberFiles);

  initLumina();
  renderAll();
  if (location.protocol.startsWith("http")) {
    syncScoreSaberFiles();
  }
})();
