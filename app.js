/**
 * SONY WH-1000XM6 - Pure Vanilla JavaScript Interactive Application
 * Implements: 240-Frame Canvas Scrollytelling, Real-time ANC Oscilloscope,
 * Tech Specs Matrix, Priority Pre-Order Modal, and Easter Egg Confetti.
 */

(function () {
  "use strict";

  // --- Constants & Global State ---
  const TOTAL_FRAMES = 240;
  const frames = [];
  let loadedFramesCount = 0;
  let currentFrame = 0;
  let targetFrame = 0;
  let lastDrawnFrame = -1;
  let isCanvasReady = false;

  // --- DOM Elements ---
  const preloader = document.getElementById("preloader");
  const preloaderStatus = document.getElementById("preloader-status-text");
  const preloaderBar = document.getElementById("preloader-progress-bar");

  const scrollyContainer = document.getElementById("overview");
  const canvas = document.getElementById("scrolly-canvas");
  const ctx = canvas ? canvas.getContext("2d", { alpha: false }) : null;

  const overlay1 = document.getElementById("overlay-1");
  const overlay2 = document.getElementById("overlay-2");
  const overlay3 = document.getElementById("overlay-3");
  const overlay4 = document.getElementById("overlay-4");

  // Navigation elements
  const brandLogo = document.getElementById("nav-brand-logo");
  const btnNavbarPreorder = document.getElementById("btn-navbar-preorder");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  // Hero & Specs CTA
  const btnHeroPreorder = document.getElementById("btn-hero-preorder");
  const btnSpecsPreorder = document.getElementById("btn-specs-preorder");
  const btnBackToTop = document.getElementById("btn-back-to-top");

  // Modal elements
  const preorderModal = document.getElementById("preorder-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalFormView = document.getElementById("modal-form-view");
  const modalConfirmView = document.getElementById("modal-confirm-view");
  const preorderForm = document.getElementById("preorder-form");
  const selectedColorLabel = document.getElementById("selected-color-label");
  const citySelect = document.getElementById("city-select");
  const pincodeInput = document.getElementById("pincode-input");
  const engravingInput = document.getElementById("engraving-input");
  const confirmSummaryText = document.getElementById("confirm-summary-text");
  const confirmColorText = document.getElementById("confirm-color-text");
  const confirmEngravingBadge = document.getElementById("confirm-engraving-badge");
  const modalConfirmCloseBtn = document.getElementById("modal-confirm-close-btn");

  let selectedColor = { id: "black", name: "Matte Black", hex: "#18181b" };

  // ==========================================================================
  // 1. Confetti Helper (with fallback)
  // ==========================================================================
  function fireConfetti(options) {
    if (typeof confetti === "function") {
      confetti(options);
    }
  }

  function triggerPreorderCelebration() {
    fireConfetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.2 },
      colors: ["#0050ff", "#00d6ff", "#ffffff"],
    });
  }

  // ==========================================================================
  // 2. Easter Egg: 5 Clicks on "SONY" Logo triggers dual confetti cannons
  // ==========================================================================
  let logoClickCount = 0;
  let lastLogoClickTime = 0;

  if (brandLogo) {
    brandLogo.addEventListener("click", function (e) {
      e.preventDefault();
      const now = Date.now();
      if (now - lastLogoClickTime > 2000) {
        logoClickCount = 1;
      } else {
        logoClickCount++;
      }
      lastLogoClickTime = now;

      if (logoClickCount === 5) {
        logoClickCount = 0;
        console.log("🎧 SONY Acoustics: WH-1000XM6 engineering mode activated.");
        fireConfetti({
          particleCount: 90,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.2 },
          colors: ["#00d6ff", "#0050ff", "#ffffff"],
        });
        fireConfetti({
          particleCount: 90,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.2 },
          colors: ["#00d6ff", "#0050ff", "#ffffff"],
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  // ==========================================================================
  // 3. 240-Frame Canvas Scrollytelling Engine
  // ==========================================================================
  function getRenderableImage(index) {
    if (!frames.length) return null;
    const direct = frames[index];
    if (direct && direct.complete && (direct.naturalWidth || direct.width) > 0) {
      return direct;
    }
    // Search outward for closest loaded frame
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prevIdx = index - offset;
      if (prevIdx >= 0 && frames[prevIdx] && frames[prevIdx].complete && (frames[prevIdx].naturalWidth || frames[prevIdx].width) > 0) {
        return frames[prevIdx];
      }
      const nextIdx = index + offset;
      if (nextIdx < TOTAL_FRAMES && frames[nextIdx] && frames[nextIdx].complete && (frames[nextIdx].naturalWidth || frames[nextIdx].width) > 0) {
        return frames[nextIdx];
      }
    }
    return null;
  }

  function drawFrame(frameIndex) {
    if (!canvas || !ctx) return;
    const img = getRenderableImage(frameIndex);
    if (!img) return;

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    if (!imgWidth || !imgHeight) return;

    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    const targetWidth = Math.floor(window.innerWidth * dpr);
    const targetHeight = Math.floor(window.innerHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // 6% bottom crop to eliminate any generator artifacts
    const sourceWidth = imgWidth;
    const sourceHeight = imgHeight * 0.94;

    const hRatio = canvas.width / sourceWidth;
    const vRatio = canvas.height / sourceHeight;
    const scale = Math.max(hRatio, vRatio);

    const shiftX = (canvas.width - sourceWidth * scale) / 2;
    const shiftY = (canvas.height - sourceHeight * scale) / 2;

    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      sourceWidth,
      sourceHeight,
      shiftX,
      shiftY,
      sourceWidth * scale,
      sourceHeight * scale
    );
  }

  function preloadFrames() {
    let resolvedCount = 0;

    const onFrameSettled = (index) => {
      resolvedCount++;
      const progress = Math.round((resolvedCount / TOTAL_FRAMES) * 100);

      if (preloaderStatus) {
        preloaderStatus.textContent = `Loading Acoustic Engine • ${progress}%`;
      }
      if (preloaderBar) {
        preloaderBar.style.width = `${progress}%`;
      }

      if (resolvedCount >= Math.min(TOTAL_FRAMES, 20) && !isCanvasReady) {
        isCanvasReady = true;
        if (preloader) {
          preloader.classList.add("loaded");
        }
      }

      if (index === 0 && currentFrame === 0) {
        drawFrame(0);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const pad3 = String(i).padStart(3, "0");
      const idx = i - 1;

      // Primary source path
      img.src = `./public/FinalFrame/ezgif-frame-${pad3}.jpg`;

      img.onload = () => onFrameSettled(idx);
      img.onerror = () => {
        // Fallback 1: FinalFrame without ./public/
        img.onerror = () => {
          // Fallback 2: sequence
          img.onerror = () => onFrameSettled(idx);
          img.src = `./public/sequence/ezgif-frame-${pad3}.jpg`;
        };
        img.src = `FinalFrame/ezgif-frame-${pad3}.jpg`;
      };

      frames.push(img);
    }
  }

  // Calculate scroll percentage through the 500vh scrolly container
  function updateScrollProgress() {
    if (!scrollyContainer) return;
    const rect = scrollyContainer.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const containerHeight = scrollyContainer.offsetHeight;
    const windowHeight = window.innerHeight;

    const maxScroll = containerHeight - windowHeight;
    const currentScroll = window.scrollY - containerTop;
    const progress = Math.max(0, Math.min(1, currentScroll / maxScroll));

    const targetIdx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1)))
    );
    targetFrame = targetIdx;

    // Update overlay active states based on scroll progress
    if (progress < 0.22) {
      setActiveOverlay(1);
    } else if (progress >= 0.22 && progress < 0.48) {
      setActiveOverlay(2);
    } else if (progress >= 0.48 && progress < 0.76) {
      setActiveOverlay(3);
    } else {
      setActiveOverlay(4);
    }
  }

  function setActiveOverlay(activeNum) {
    if (overlay1) overlay1.classList.toggle("active", activeNum === 1);
    if (overlay2) overlay2.classList.toggle("active", activeNum === 2);
    if (overlay3) overlay3.classList.toggle("active", activeNum === 3);
    if (overlay4) overlay4.classList.toggle("active", activeNum === 4);
  }

  // Smooth lerp 60fps render loop
  function startRenderLoop() {
    function loop() {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.001) {
        currentFrame += diff * 0.25;
      } else {
        currentFrame = targetFrame;
      }

      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrame))
      );

      if (idx !== lastDrawnFrame) {
        drawFrame(idx);
        lastDrawnFrame = idx;
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // ==========================================================================
  // 4. Adaptive ANC Visualizer / Sound Lab
  // ==========================================================================
  const ancCanvas = document.getElementById("anc-canvas");
  const ancCtx = ancCanvas ? ancCanvas.getContext("2d") : null;
  const btnAncToggle = document.getElementById("btn-anc-toggle");
  const toggleIconOn = document.getElementById("toggle-icon-on");
  const toggleIconOff = document.getElementById("toggle-icon-off");
  const ancPulseDot = document.getElementById("anc-pulse-dot");
  const ancStatusLabel = document.getElementById("anc-status-label");
  const metricDbVal = document.getElementById("metric-db-val");
  const btnWavePlaypause = document.getElementById("btn-wave-playpause");
  const iconWavePause = document.getElementById("icon-wave-pause");
  const iconWavePlay = document.getElementById("icon-wave-play");
  const envTabsList = document.getElementById("env-tabs-list");

  let ancEnabled = true;
  let isWavePlaying = true;
  let wavePhase = 0;

  function initAncSimulator() {
    if (!ancCanvas || !ancCtx) return;

    function renderWave() {
      const rect = ancCanvas.getBoundingClientRect();
      const dpr = Math.max(window.devicePixelRatio || 1, 2);

      if (ancCanvas.width !== Math.floor(rect.width * dpr) || ancCanvas.height !== Math.floor(rect.height * dpr)) {
        ancCanvas.width = Math.floor(rect.width * dpr);
        ancCanvas.height = Math.floor(rect.height * dpr);
      }

      ancCtx.save();
      ancCtx.scale(dpr, dpr);
      ancCtx.clearRect(0, 0, rect.width, rect.height);

      const width = rect.width;
      const height = rect.height;

      // Baseline
      ancCtx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ancCtx.lineWidth = 1;
      ancCtx.beginPath();
      ancCtx.moveTo(0, height / 2);
      ancCtx.lineTo(width, height / 2);
      ancCtx.stroke();

      if (isWavePlaying) {
        wavePhase += 0.04;

        // Ambient Noise Waveform (Red)
        ancCtx.beginPath();
        ancCtx.strokeStyle = ancEnabled ? "rgba(239, 68, 68, 0.25)" : "rgba(239, 68, 68, 0.85)";
        ancCtx.lineWidth = ancEnabled ? 1 : 2.5;

        for (let x = 0; x < width; x += 3) {
          const normX = x / width;
          const ampMult = ancEnabled ? 0.07 : 0.42;
          const y =
            height / 2 +
            Math.sin(normX * 14 + wavePhase) * 22 * ampMult +
            Math.cos(normX * 28 - wavePhase * 1.4) * 14 * ampMult;

          if (x === 0) ancCtx.moveTo(x, y);
          else ancCtx.lineTo(x, y);
        }
        ancCtx.stroke();

        // Pure Audio Output Waveform (Cyan)
        ancCtx.beginPath();
        ancCtx.strokeStyle = "#00d6ff";
        ancCtx.lineWidth = 2.5;

        for (let x = 0; x < width; x += 3) {
          const normX = x / width;
          const musicAmp = 0.38;
          const y =
            height / 2 +
            Math.sin(normX * 8 + wavePhase * 2) * 38 * musicAmp +
            Math.sin(normX * 18 + wavePhase * 0.9) * 16 * musicAmp;

          if (x === 0) ancCtx.moveTo(x, y);
          else ancCtx.lineTo(x, y);
        }
        ancCtx.stroke();
      }

      ancCtx.restore();
      requestAnimationFrame(renderWave);
    }

    requestAnimationFrame(renderWave);
  }

  // ANC Toggle Interaction
  if (btnAncToggle) {
    btnAncToggle.addEventListener("click", () => {
      ancEnabled = !ancEnabled;
      btnAncToggle.classList.toggle("on", ancEnabled);

      if (toggleIconOn) toggleIconOn.style.display = ancEnabled ? "inline-block" : "none";
      if (toggleIconOff) toggleIconOff.style.display = ancEnabled ? "none" : "inline-block";

      if (ancPulseDot) {
        ancPulseDot.classList.toggle("off", !ancEnabled);
      }
      if (ancStatusLabel) {
        ancStatusLabel.textContent = ancEnabled
          ? "ANC ACTIVE • 99.6% Noise Blocked"
          : "ANC PASSTHROUGH • Ambient Unfiltered";
      }
      if (metricDbVal) {
        metricDbVal.textContent = ancEnabled ? "-38 dB" : "0 dB";
        metricDbVal.style.color = ancEnabled ? "var(--accent-cyan)" : "#ef4444";
      }
    });
  }

  // Waveform Play / Pause
  if (btnWavePlaypause) {
    btnWavePlaypause.addEventListener("click", () => {
      isWavePlaying = !isWavePlaying;
      if (iconWavePause) iconWavePause.style.display = isWavePlaying ? "inline-block" : "none";
      if (iconWavePlay) iconWavePlay.style.display = isWavePlaying ? "none" : "inline-block";
    });
  }

  // Environment Button Tabs
  if (envTabsList) {
    const envButtons = envTabsList.querySelectorAll(".btn-env");
    envButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        envButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  // ==========================================================================
  // 5. Engineering Datasheet & Technical Specifications Matrix
  // ==========================================================================
  const TECH_SPECS_DATA = {
    audio: [
      { label: "Driver Unit", value: "30mm Precision Dome", detail: "Carbon Fiber composite diaphragm with soft TPU edge." },
      { label: "Frequency Response", value: "4 Hz – 40,000 Hz", detail: "Full audiophile spectrum certified for High-Res Wireless." },
      { label: "Audio Codecs", value: "LDAC, AAC, SBC, LC3", detail: "Includes Sony DSEE Ultimate AI upscaling engine." },
      { label: "Magnet Type", value: "High-Flux Neodymium", detail: "Ultra-dense magnetic motor for distortion-free transients." },
    ],
    anc: [
      { label: "Processor Dual-Chip", value: "Sony QN2 + Integrated V2", detail: "Custom dual-core neural processing architecture." },
      { label: "Microphone Array", value: "12 Beamforming Mics", detail: "6 mics per earcup for atmospheric pressure and wind cancellation." },
      { label: "Adaptive ANC", value: "Auto NC Optimizer", detail: "Automatically adjusts to wearing condition and barometric pressure." },
      { label: "Ambient Sound", value: "20 Level Adjustment", detail: "Voice Passthrough & Speak-to-Chat auto pause." },
    ],
    battery: [
      { label: "Battery Life (ANC ON)", value: "40 Hours Continuous", detail: "Up to 50 hours with Noise Cancelling disabled." },
      { label: "Quick Charge", value: "3 Mins = 3.5 Hours", detail: "USB Power Delivery (USB-PD) rapid charging." },
      { label: "Charge Connector", value: "USB Type-C", detail: "Includes 1.2m OFC audio cable for wired listening." },
      { label: "Standby Time", value: "Up to 200 Hours", detail: "Smart wearing sensors auto pause to conserve energy." },
    ],
    connectivity: [
      { label: "Bluetooth Version", value: "Bluetooth® 5.4", detail: "Ultra-low latency audio transmission." },
      { label: "Multipoint Connection", value: "Dual Device Sync", detail: "Seamlessly switch between phone and laptop." },
      { label: "Effective Range", value: "Approx. 15m (50ft)", detail: "Line of sight connection with robust anti-interference." },
      { label: "Fast Pair / Swift Pair", value: "Android & Windows", detail: "One-tap instant pairing with Google and Microsoft devices." },
    ],
  };

  const specsCardsGrid = document.getElementById("specs-cards-grid");
  const specTabsList = document.getElementById("spec-tabs-list");

  function renderTechSpecs(catId) {
    if (!specsCardsGrid) return;
    const items = TECH_SPECS_DATA[catId] || TECH_SPECS_DATA.audio;

    specsCardsGrid.innerHTML = items
      .map(
        (spec) => `
        <div class="glass-panel glass-panel-hover spec-tile">
          <i data-lucide="sparkles" class="spec-watermark"></i>
          <span class="spec-cat-lbl">${spec.label}</span>
          <h3 class="spec-main-val">${spec.value}</h3>
          <p class="spec-detail-desc">${spec.detail}</p>
        </div>
      `
      )
      .join("");

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  if (specTabsList) {
    const tabButtons = specTabsList.querySelectorAll(".tab-btn");
    tabButtons.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabButtons.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const cat = tab.getAttribute("data-cat");
        renderTechSpecs(cat);
      });
    });
  }

  // ==========================================================================
  // 6. Priority Reservation / Pre-Order Modal
  // ==========================================================================
  function openPreorderModal() {
    if (!preorderModal) return;
    triggerPreorderCelebration();
    preorderModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closePreorderModal() {
    if (!preorderModal) return;
    preorderModal.classList.remove("open");
    document.body.style.overflow = "";

    setTimeout(() => {
      if (modalFormView) modalFormView.style.display = "flex";
      if (modalConfirmView) modalConfirmView.style.display = "none";
    }, 300);
  }

  // Color Pickers
  const colorCards = document.querySelectorAll(".color-option-card");
  colorCards.forEach((card) => {
    card.addEventListener("click", () => {
      colorCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedColor = {
        id: card.getAttribute("data-color-id"),
        name: card.getAttribute("data-color-name"),
        hex: card.getAttribute("data-color-hex"),
      };
      if (selectedColorLabel) {
        selectedColorLabel.textContent = selectedColor.name;
      }
    });
  });

  // Pincode input restriction (digits only)
  if (pincodeInput) {
    pincodeInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "");
    });
  }

  // Form Submission
  if (preorderForm) {
    preorderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const city = citySelect ? citySelect.value : "India";
      const pincode = pincodeInput ? pincodeInput.value.trim() : "";
      const engraving = engravingInput ? engravingInput.value.trim() : "";

      if (modalFormView) modalFormView.style.display = "none";
      if (modalConfirmView) modalConfirmView.style.display = "flex";

      if (confirmColorText) confirmColorText.textContent = selectedColor.name;
      if (confirmSummaryText) {
        const pinText = pincode ? ` (${pincode})` : "";
        confirmSummaryText.innerHTML = `Your Sony WH-1000XM6 in <strong style="color: #ffffff;">${selectedColor.name}</strong> has been successfully reserved for <span style="color: var(--accent-cyan); font-weight: 600;">${city}</span>${pinText}. Priority dispatch tracking will be shared via email and SMS.`;
      }

      if (confirmEngravingBadge) {
        if (engraving) {
          confirmEngravingBadge.style.display = "block";
          confirmEngravingBadge.textContent = `LASER ENGRAVING: "${engraving.toUpperCase()}"`;
        } else {
          confirmEngravingBadge.style.display = "none";
        }
      }

      // Grand celebration burst
      fireConfetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#0050ff", "#00d6ff", "#ffffff", "#ff9933", "#138808"],
      });
    });
  }

  // Modal Triggers
  if (btnNavbarPreorder) btnNavbarPreorder.addEventListener("click", openPreorderModal);
  if (btnHeroPreorder) btnHeroPreorder.addEventListener("click", openPreorderModal);
  if (btnSpecsPreorder) btnSpecsPreorder.addEventListener("click", openPreorderModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePreorderModal);
  if (modalConfirmCloseBtn) modalConfirmCloseBtn.addEventListener("click", closePreorderModal);

  if (preorderModal) {
    preorderModal.addEventListener("click", (e) => {
      if (e.target === preorderModal) closePreorderModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && preorderModal && preorderModal.classList.contains("open")) {
      closePreorderModal();
    }
  });

  // ==========================================================================
  // 7. Mobile Menu Drawer & Back to Top
  // ==========================================================================
  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      if (menuIconOpen) menuIconOpen.style.display = isOpen ? "none" : "inline-block";
      if (menuIconClose) menuIconClose.style.display = isOpen ? "inline-block" : "none";
    });

    const mobileLinks = mobileDrawer.querySelectorAll(".mobile-nav-link");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        if (menuIconOpen) menuIconOpen.style.display = "inline-block";
        if (menuIconClose) menuIconClose.style.display = "none";
      });
    });
  }

  if (btnBackToTop) {
    btnBackToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==========================================================================
  // 8. Window Event Listeners & Bootstrapping
  // ==========================================================================
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", () => {
    drawFrame(Math.round(currentFrame));
  });

  document.addEventListener("DOMContentLoaded", () => {
    // Render initial icons
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }

    // Preload scrolly canvas frames
    preloadFrames();
    startRenderLoop();

    // Initialize ANC Simulator
    initAncSimulator();

    // Render Specs Datasheet
    renderTechSpecs("audio");

    // Initialize scroll state
    updateScrollProgress();
  });
})();
