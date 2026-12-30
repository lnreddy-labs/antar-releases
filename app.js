(() => {
  "use strict";

  const REPO = "lnreddy-labs/antar-releases";
  const RELEASES_API = `https://api.github.com/repos/${REPO}/releases/latest`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const ISSUES_URL = `https://github.com/${REPO}/issues`;

  const SHOTS = {
    file: {
      src: "assets/screenshots/file_diff.png",
      alt: "ANTAR side-by-side C# file comparison with syntax highlighting, intraline diff spans, hunk copy controls, and overview minimap",
      title: "Side-by-Side Syntax-Aware File Diff",
      desc: "Pixel-locked virtualized scrolling, intraline word & character highlights, hunk copy arrows anchored to the first changed line, overflow cues, and editable merged output.",
      keys: [["F7", "F8"], "Next / Prev Diff"],
    },
    folder: {
      src: "assets/screenshots/folder_compare.png",
      alt: "ANTAR recursive folder comparison with SHA-256 strategy, filter profiles, content search bar, and safe sync preview",
      title: "Recursive Folder Compare & Safe Sync",
      desc: "Size, Metadata, SHA-256 Hash, and Content comparison strategies with filter profiles, regex content search, dry-run sync previews, backups, and one-click rollback.",
      keys: [["Ctrl+K"], "Run Sync Preview"],
    },
    merge: {
      src: "assets/screenshots/three_way_merge.png",
      alt: "ANTAR three-way diff3 merge view with Base, Local, and Remote conflict cards and mergetool Save & Exit controls",
      title: "Three-Way Merge & Git Mergetool",
      desc: "Auto-merges disjoint and identical edits while highlighting every conflict region. Accept local, remote, both, or base, edit manually, and exit cleanly with git exit codes.",
      keys: [["Ctrl+S"], "Save Merged Output"],
    },
    data: {
      src: "assets/screenshots/data_json.png",
      alt: "ANTAR structural JSON comparison showing JSONPath differences, added and modified properties, and ignored key ordering",
      title: "Structural Data Comparison",
      desc: "Deep structural diffs for JSON, XML, YAML, TOML, keyed CSV, and SQL DDL objects — with path tracking, ordering toggles, and graceful text-diff fallback on malformed inputs.",
      keys: [["Ctrl+3"], "Data Compare View"],
    },
    git: {
      src: "assets/screenshots/git_compare.png",
      alt: "ANTAR native Git comparison showing branch status, dirty files, numstat counts, and unified diff preview",
      title: "First-Class Git Comparison",
      desc: "Inspect working tree, staged, unstaged, untracked, branch, and commit diffs directly via native git, and open real :1:/:2:/:3: merge conflicts in the 3-way editor.",
      keys: [["Ctrl+5"], "Git Compare View"],
    },
    binary: {
      src: "assets/screenshots/binary_hex.png",
      alt: "ANTAR side-by-side hexadecimal and ASCII viewer highlighting individual differing bytes",
      title: "Large Binary & Hex Inspector",
      desc: "Single-pass pooled comparison built for >1 GB files with coalesced difference ranges, SHA-256 hashes, and memory-mapped hex + ASCII paging with exact per-byte highlights.",
      keys: [["F7", "F8"], "Jump Diff Range"],
    },
    palette: {
      src: "assets/screenshots/command_palette.png",
      alt: "ANTAR Ctrl+K Command Palette overlay for keyboard-first navigation",
      title: "Keyboard-First Command Palette",
      desc: "Switch views, open comparisons, jump differences, run sync previews, toggle ignore modes, inspect encoding/checksums, and export reports without leaving the keyboard.",
      keys: [["Ctrl+K"], "Open Palette"],
    },
  };

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const units = ["B", "KiB", "MiB", "GiB"];
    let value = bytes;
    let idx = 0;
    while (value >= 1024 && idx < units.length - 1) {
      value /= 1024;
      idx++;
    }
    return `${value.toFixed(value >= 10 || idx === 0 ? 1 : 2)} ${units[idx]}`;
  }

  function detectOS() {
    const uaData = navigator.userAgentData;
    const platform = (uaData?.platform || navigator.platform || "").toLowerCase();
    const ua = (navigator.userAgent || "").toLowerCase();
    if (platform.includes("win") || ua.includes("windows")) return "windows";
    if (platform.includes("mac") || ua.includes("mac os")) return "macos";
    if (platform.includes("linux") || ua.includes("linux") || ua.includes("x11")) return "linux";
    return null;
  }

  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initShowcase() {
    const tabs = Array.from(document.querySelectorAll(".showcase-tab"));
    const img = document.getElementById("showcase-image");
    const panel = document.getElementById("panel-showcase");
    const titleEl = document.getElementById("showcase-title");
    const descEl = document.getElementById("showcase-desc");
    const keysEl = document.getElementById("showcase-keys");
    if (!tabs.length || !img || !titleEl || !descEl || !keysEl) return;

    let currentKey = "file";

    const selectShot = (key) => {
      const item = SHOTS[key];
      if (!item || key === currentKey) return;
      currentKey = key;

      tabs.forEach((tab) => {
        const active = tab.dataset.shot === key;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        if (active && panel) panel.setAttribute("aria-labelledby", tab.id);
      });

      img.classList.add("is-fading");
      const loader = new Image();
      loader.onload = () => {
        if (currentKey !== key) return;
        img.src = item.src;
        img.alt = item.alt;
        img.classList.remove("is-fading");
      };
      loader.onerror = () => {
        img.classList.remove("is-fading");
      };
      loader.src = item.src;

      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      keysEl.replaceChildren();
      item.keys[0].forEach((k) => {
        const kbd = document.createElement("kbd");
        kbd.textContent = k;
        keysEl.appendChild(kbd);
      });
      const label = document.createElement("span");
      label.textContent = item.keys[1];
      keysEl.appendChild(label);
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectShot(tab.dataset.shot));
    });

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const zoomTrigger = document.getElementById("zoom-trigger");

    const openLightbox = () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      const item = SHOTS[currentKey];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxCaption.textContent = `${item.title} — ${item.desc}`;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose?.focus();
    };

    const closeLightbox = () => {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    img.addEventListener("click", openLightbox);
    zoomTrigger?.addEventListener("click", openLightbox);
    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (ev) => {
      if (ev.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeLightbox();
    });
  }

  function initBenchmarkTabs() {
    const buttons = Array.from(document.querySelectorAll(".seg-btn"));
    const stressPanel = document.getElementById("bench-stress");
    const bdnPanel = document.getElementById("bench-bdn");
    if (!buttons.length || !stressPanel || !bdnPanel) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.bench;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        stressPanel.classList.toggle("is-hidden", mode !== "stress");
        bdnPanel.classList.toggle("is-hidden", mode !== "bdn");
      });
    });
  }

  function initCodeTabs() {
    const tabs = Array.from(document.querySelectorAll(".code-tab"));
    const copyBtn = document.getElementById("copy-code-btn");
    const panels = {
      git: document.getElementById("code-git"),
      cli: document.getElementById("code-cli"),
      verify: document.getElementById("code-verify"),
    };
    let activeKey = "git";

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeKey = tab.dataset.code || "git";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        Object.entries(panels).forEach(([key, el]) => {
          el?.classList.toggle("is-hidden", key !== activeKey);
        });
        if (copyBtn) {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("is-copied");
        }
      });
    });

    copyBtn?.addEventListener("click", async () => {
      const code = panels[activeKey]?.textContent?.trim();
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        copyBtn.textContent = "Copied";
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("is-copied");
        }, 1800);
      } catch {
        copyBtn.textContent = "Select & Copy";
      }
    });
  }

  function highlightDetectedOS(os) {
    if (!os) return;
    const card = document.getElementById(`dl-card-${os}`);
    const badge = document.getElementById(`badge-${os}`);
    const heroLabel = document.getElementById("hero-download-label");
    card?.classList.add("is-detected");
    badge?.classList.remove("is-hidden");

    const names = { linux: "Linux", windows: "Windows", macos: "macOS" };
    if (heroLabel && names[os]) {
      heroLabel.textContent = `Download for ${names[os]}`;
    }
  }

  function makeDownloadLink(href, text, primary) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    a.className = `btn ${primary ? "btn-primary" : "btn-secondary"} btn-block`;
    a.rel = "noopener noreferrer";
    return a;
  }

  async function hydrateLatestRelease() {
    const versionLabel = document.getElementById("release-version-label");
    const statusText = document.getElementById("release-status-text");
    const notice = document.getElementById("download-notice");
    const allReleasesLink = document.getElementById("all-releases-link");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const resp = await fetch(RELEASES_API, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!resp.ok) {
        if (resp.status === 404 && notice) {
          notice.innerHTML =
            `Initial release <strong>v0.1.0</strong> binaries are being published. ` +
            `Check <a href="${RELEASES_URL}" target="_blank" rel="noopener noreferrer">GitHub Releases</a> soon or follow updates in ` +
            `<a href="${ISSUES_URL}" target="_blank" rel="noopener noreferrer">Issues</a>.`;
          notice.classList.remove("is-hidden");
        }
        return;
      }

      const release = await resp.json();
      const tag = release.tag_name || "latest";
      const assets = Array.isArray(release.assets) ? release.assets : [];
      if (versionLabel) versionLabel.textContent = tag;
      if (statusText) {
        statusText.textContent = `Latest release: ${tag} — self-contained NativeAOT desktop builds for Linux, Windows, and macOS.`;
      }
      const shaLink = document.getElementById("sha256-sums-link");
      const checksumsAsset = assets.find((a) => (a.name || "").toLowerCase() === "sha256sums.txt");
      if (allReleasesLink && release.html_url) {
        allReleasesLink.href = release.html_url;
        allReleasesLink.textContent = `Release notes for ${tag}`;
      }
      if (shaLink && checksumsAsset?.browser_download_url) {
        shaLink.href = checksumsAsset.browser_download_url;
        shaLink.textContent = `SHA256SUMS.txt (${tag})`;
      }

      const findAsset = (pred) => assets.find((a) => pred((a.name || "").toLowerCase()));
      const linuxDeb = findAsset((n) => n.endsWith(".deb"));
      const linuxTar = findAsset((n) => n.includes("linux") && n.endsWith(".tar.gz"));
      const winMsi = findAsset((n) => n.endsWith(".msi"));
      const winZip = findAsset((n) => n.includes("win") && n.endsWith(".zip"));
      const macArm = findAsset((n) => n.includes("arm64") && (n.endsWith(".dmg") || n.endsWith(".tar.gz") || n.endsWith(".zip")));
      const macX64 = findAsset((n) => (n.includes("osx-x64") || n.includes("macos-x64")) && (n.endsWith(".dmg") || n.endsWith(".tar.gz") || n.endsWith(".zip")));

      const applyGroup = (elId, items) => {
        const container = document.getElementById(elId);
        if (!container || !items.some((it) => it.asset)) return;
        container.replaceChildren();
        items.forEach((it, index) => {
          if (!it.asset) return;
          const sizeStr = formatBytes(it.asset.size);
          const label = sizeStr ? `${it.label} (${sizeStr})` : it.label;
          container.appendChild(makeDownloadLink(it.asset.browser_download_url, label, index === 0));
        });
      };

      applyGroup("dl-actions-linux", [
        { asset: linuxDeb, label: "Download .deb (x64)" },
        { asset: linuxTar, label: "Portable .tar.gz" },
      ]);
      applyGroup("dl-actions-windows", [
        { asset: winMsi, label: "Download .msi (x64)" },
        { asset: winZip, label: "Portable .zip" },
      ]);
      applyGroup("dl-actions-macos", [
        { asset: macArm, label: "Apple Silicon (arm64)" },
        { asset: macX64, label: "Intel (x64)" },
      ]);
    } catch {
      clearTimeout(timeoutId);
      // Keep default links pointing cleanly to GitHub Releases.
    }
  }

  initHeaderScroll();
  initMobileNav();
  initShowcase();
  initBenchmarkTabs();
  initCodeTabs();
  highlightDetectedOS(detectOS());
  hydrateLatestRelease();
})();
