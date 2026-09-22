/**
 * APEX ARCHITECTURE & CONSTRUCTION - 2025 RESPONSIVE VIDEO TIMELINE CONTROLLER
 * PC: 1920x1080 (hero-desktop.mp4) | Mobile: 1080x1920 (hero.mp4)
 */

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'uz';

  const body = document.body;
  const videoDesktop = document.getElementById('heroVideoDesktop');
  const videoMobile = document.getElementById('heroVideoMobile');
  const stage1 = document.getElementById('kineticStage1');
  const stage2 = document.getElementById('kineticStage2');
  const scrollTrigger = document.getElementById('scrollUnlockTrigger');
  const skipBtn = document.getElementById('skipIntroBtn');
  const replayBtn = document.getElementById('replayIntroBtn');
  const audioToggle = document.getElementById('audioToggleBtn');
  const audioStatusText = document.getElementById('audioStatusText');
  const mainNav = document.getElementById('mainNavbar');

  // Helper to get active video based on screen width
  function getActiveVideo() {
    if (window.innerWidth >= 768 && videoDesktop) {
      return videoDesktop;
    }
    return videoMobile || videoDesktop;
  }

  // 100% PURE VIDEO ON INITIAL LOAD — ALL TEXT HIDDEN!
  if (stage1) stage1.classList.remove('active', 'passed');
  if (stage2) stage2.classList.remove('active', 'passed');
  if (scrollTrigger) scrollTrigger.classList.remove('visible');

  // Lock scroll initially so user experiences the transformation
  body.classList.add('scroll-locked');

  // Play active video immediately and pause inactive video
  function startPlayback() {
    const active = getActiveVideo();
    const inactive = (active === videoDesktop) ? videoMobile : videoDesktop;
    if (active) {
      active.play().catch(() => {});
    }
    if (inactive) {
      inactive.pause();
    }
  }
  startPlayback();

  window.addEventListener('resize', () => {
    startPlayback();
  });

  // Web Audio API Sound Engine
  let audioCtx = null;
  let isSoundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playUiClickSound(freq = 600, duration = 0.06) {
    if (!isSoundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn(e);
    }
  }

  function playChimeSound() {
    if (!isSoundEnabled || !audioCtx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + idx * 0.08 + 1.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.08);
        osc.stop(audioCtx.currentTime + idx * 0.08 + 1.2);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      initAudio();
      isSoundEnabled = !isSoundEnabled;
      const active = getActiveVideo();
      if (isSoundEnabled) {
        if (videoDesktop) videoDesktop.muted = false;
        if (videoMobile) videoMobile.muted = false;
        if (audioStatusText) audioStatusText.textContent = 'SOUND: ON';
        audioToggle.classList.add('text-amber-400');
        playUiClickSound(800, 0.1);
      } else {
        if (videoDesktop) videoDesktop.muted = true;
        if (videoMobile) videoMobile.muted = true;
        if (audioStatusText) audioStatusText.textContent = 'SOUND: OFF';
        audioToggle.classList.remove('text-amber-400');
      }
    });
  }

  let hasFinishedIntro = false;

  function onIntroComplete() {
    if (hasFinishedIntro) return;
    hasFinishedIntro = true;

    // FREEZE VIDEO ON THE LAST COMPLETED FRAME
    if (videoDesktop) videoDesktop.pause();
    if (videoMobile) videoMobile.pause();

    // Show Stage 2 and unlock scroll
    if (stage1) {
      stage1.classList.remove('active');
      stage1.classList.add('passed');
    }
    if (stage2) {
      stage2.classList.remove('passed');
      stage2.classList.add('active');
    }

    // UNLOCK SCROLLING
    body.classList.remove('scroll-locked');

    // Reveal UI
    if (scrollTrigger) scrollTrigger.classList.add('visible');
    if (mainNav) {
      mainNav.classList.remove('-translate-y-full');
      mainNav.classList.add('translate-y-0');
    }
    if (replayBtn) replayBtn.classList.remove('hidden');

    playChimeSound();
  }

  // Bind timeupdate and ended to both video elements
  [videoDesktop, videoMobile].forEach((vid) => {
    if (!vid) return;

    vid.addEventListener('timeupdate', () => {
      if (vid !== getActiveVideo()) return;
      const cur = vid.currentTime;

      // 0.0s - 3.2s: 100% PURE VIDEO ONLY! Zero text!
      if (cur < 3.2) {
        if (stage1) stage1.classList.remove('active', 'passed');
        if (stage2) stage2.classList.remove('active', 'passed');
      }
      // 3.2s - 6.8s: Stage 1 reveals smoothly while construction rises!
      else if (cur >= 3.2 && cur < 6.8) {
        if (stage1) {
          stage1.classList.add('active');
          stage1.classList.remove('passed');
        }
        if (stage2) stage2.classList.remove('active', 'passed');
      }
      // 6.8s - 9.8s: Stage 2 reveals as building is completed!
      else if (cur >= 6.8 && cur < 9.8) {
        if (stage1) {
          stage1.classList.remove('active');
          stage1.classList.add('passed');
        }
        if (stage2) {
          stage2.classList.remove('passed');
          stage2.classList.add('active');
        }
      }
      // >= 9.8s: VIDEO REACHES END -> FREEZE ON LAST FRAME & UNLOCK SCROLL!
      else if (cur >= 9.8) {
        onIntroComplete();
      }
    });

    vid.addEventListener('ended', onIntroComplete);
  });

  // Safety fallback
  setTimeout(() => {
    if (body.classList.contains('scroll-locked')) {
      onIntroComplete();
    }
  }, 11000);

  // Allow manual scroll unlock if user forcefully scrolls
  window.addEventListener('wheel', (e) => {
    if (e.deltaY > 50 && body.classList.contains('scroll-locked')) {
      onIntroComplete();
    }
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if ((e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') && body.classList.contains('scroll-locked')) {
      onIntroComplete();
    }
  });

  // Skip Intro Button
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      playUiClickSound(900, 0.05);
      const active = getActiveVideo();
      if (active) {
        active.currentTime = 9.85;
      }
      onIntroComplete();
    });
  }

  // Replay Experience
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      playUiClickSound(750, 0.08);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      hasFinishedIntro = false;
      body.classList.add('scroll-locked');
      if (scrollTrigger) scrollTrigger.classList.remove('visible');

      if (stage1) stage1.classList.remove('active', 'passed');
      if (stage2) stage2.classList.remove('active', 'passed');

      const active = getActiveVideo();
      if (active) {
        active.currentTime = 0;
        active.play().catch(() => {});
      }
    });
  }

  const scrollDownBtn = document.getElementById('scrollDownBtn');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      playUiClickSound(500, 0.1);
      const target = document.getElementById('metricsBar');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Custom Cursor
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.innerWidth > 1024) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function renderCursor() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    const hoverables = document.querySelectorAll('button, a, input, select, .project-card');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '64px';
        cursorRing.style.height = '64px';
        cursorRing.style.borderColor = '#d4af37';
        cursorRing.style.backgroundColor = 'rgba(212, 175, 55, 0.08)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.borderColor = 'rgba(212, 175, 55, 0.5)';
        cursorRing.style.backgroundColor = 'transparent';
      });
    });
  }

  // Calculator
  const calcType = document.getElementById('calcType');
  const calcArea = document.getElementById('calcArea');
  const calcAreaVal = document.getElementById('calcAreaVal');
  const calcGradeRadios = document.querySelectorAll('input[name="calcGrade"]');
  const calcResultUSD = document.getElementById('calcResultUSD');
  const calcResultUZS = document.getElementById('calcResultUZS');
  const calcResultTimeline = document.getElementById('calcResultTimeline');
  const calcResultBim = document.getElementById('calcResultBim');

  const baseRates = {
    residential: 750,
    commercial: 950,
    villa: 1350,
    industrial: 480
  };

  const gradeMultipliers = {
    standard: 1.0,
    business: 1.45,
    prestige: 2.1
  };

  function updateCalculator() {
    if (!calcType || !calcArea) return;

    const type = calcType.value;
    const area = parseInt(calcArea.value, 10);
    calcAreaVal.textContent = area.toLocaleString('en-US');

    let selectedGrade = 'business';
    calcGradeRadios.forEach((r) => {
      if (r.checked) selectedGrade = r.value;
    });

    const baseRate = baseRates[type] || 800;
    const multiplier = gradeMultipliers[selectedGrade] || 1.45;

    const totalUSD = Math.round(area * baseRate * multiplier);
    const usdToUzs = 12850;
    const totalUZS = Math.round(totalUSD * usdToUzs);

    calcResultUSD.textContent = `$${totalUSD.toLocaleString('en-US')}`;
    
    if (totalUZS >= 1000000000) {
      calcResultUZS.textContent = `≈ ${(totalUZS / 1000000000).toFixed(2)} mlrd so'm`;
    } else {
      calcResultUZS.textContent = `≈ ${(totalUZS / 1000000).toFixed(1)} mln so'm`;
    }

    let months = Math.round(6 + (area / 1500) * 2.5);
    if (months > 48) months = 48;
    if (months < 4) months = 4;

    const bimWeeks = Math.max(3, Math.round(months * 0.8));

    if (currentLang === 'uz') {
      calcResultTimeline.textContent = `${months} oy`;
      calcResultBim.textContent = `${bimWeeks} hafta`;
    } else if (currentLang === 'ru') {
      calcResultTimeline.textContent = `${months} мес.`;
      calcResultBim.textContent = `${bimWeeks} нед.`;
    } else {
      calcResultTimeline.textContent = `${months} months`;
      calcResultBim.textContent = `${bimWeeks} weeks`;
    }
  }

  if (calcType && calcArea) {
    calcType.addEventListener('change', () => {
      playUiClickSound(600, 0.05);
      updateCalculator();
    });
    calcArea.addEventListener('input', updateCalculator);
    calcGradeRadios.forEach((r) => {
      r.addEventListener('change', () => {
        playUiClickSound(700, 0.05);
        updateCalculator();
      });
    });
    updateCalculator();
  }

  // Filter & Blueprint
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiClickSound(650, 0.04);
      filterBtns.forEach((b) => {
        b.classList.remove('bg-amber-400', 'text-black', 'border-amber-400');
        b.classList.add('bg-white/5', 'text-slate-300', 'border-white/10');
      });
      btn.classList.add('bg-amber-400', 'text-black', 'border-amber-400');
      btn.classList.remove('bg-white/5', 'text-slate-300', 'border-white/10');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const blueprintToggles = document.querySelectorAll('.toggle-blueprint-btn');
  blueprintToggles.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playUiClickSound(800, 0.06);
      const card = btn.closest('.project-item');
      const img = card.querySelector('.project-img');
      const renderSrc = img.dataset.render;
      const cadSrc = img.dataset.cad;
      const isCurrentlyCad = img.src.includes('blueprint');

      if (isCurrentlyCad) {
        img.src = renderSrc;
        btn.innerHTML = `<i data-lucide="compass" class="w-3.5 h-3.5"></i> <span>CAD Chizma</span>`;
      } else {
        img.src = cadSrc;
        btn.innerHTML = `<i data-lucide="eye" class="w-3.5 h-3.5"></i> <span>3D Render</span>`;
      }
      lucide.createIcons();
    });
  });

  // Live Cam Simulator
  const camTimeDisplay = document.getElementById('liveCamTimestamp');
  const camSelectorBtns = document.querySelectorAll('.cam-select-btn');
  const camStreamContainer = document.getElementById('camStreamView');
  const camLocationTag = document.getElementById('camLocationTag');
  const camCraneVal = document.getElementById('camCraneVal');

  function updateLiveCamTime() {
    if (!camTimeDisplay) return;
    const now = new Date();
    const iso = now.toISOString().replace('T', ' ').substring(0, 19);
    const ms = String(now.getMilliseconds()).padStart(3, '0');
    camTimeDisplay.textContent = `REC ● ${iso}.${ms} UTC+5`;
  }
  setInterval(updateLiveCamTime, 65);

  const siteCameras = {
    site1: {
      name: "Toshkent City Blok 8 (Tower A)",
      image: "assets/images/projects/project-hero-building.jpg",
      crane: "4/4 ISHLAMOQDA (Yuk: 14.8T)",
      workers: "148 nafar"
    },
    site2: {
      name: "Mirzo Ulug'bek Elite Residence",
      image: "assets/images/projects/project-1.jpg",
      crane: "2/2 ISHLAMOQDA (Yuk: 8.2T)",
      workers: "94 nafar"
    },
    site3: {
      name: "Samarqand Silk Road Plaza",
      image: "assets/images/projects/project-2.jpg",
      crane: "3/3 ISHLAMOQDA (Yuk: 11.5T)",
      workers: "112 nafar"
    }
  };

  camSelectorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiClickSound(720, 0.05);
      camSelectorBtns.forEach((b) => b.classList.remove('border-amber-400', 'text-amber-400', 'bg-white/10'));
      btn.classList.add('border-amber-400', 'text-amber-400', 'bg-white/10');

      const siteKey = btn.dataset.site;
      const data = siteCameras[siteKey];
      if (data && camStreamContainer) {
        camStreamContainer.style.backgroundImage = `url('${data.image}')`;
        if (camLocationTag) camLocationTag.textContent = data.name;
        if (camCraneVal) camCraneVal.textContent = data.crane;
      }
    });
  });

  // Language Switcher
  const langBtns = document.querySelectorAll('.lang-btn');

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;

    langBtns.forEach((b) => {
      if (b.dataset.lang === lang) {
        b.classList.add('text-amber-400', 'font-bold');
        b.classList.remove('text-slate-400');
      } else {
        b.classList.remove('text-amber-400', 'font-bold');
        b.classList.add('text-slate-400');
      }
    });

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    const placeholders = document.querySelectorAll('[data-i18n-ph]');
    placeholders.forEach((el) => {
      const key = el.dataset.i18nPh;
      if (translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    updateCalculator();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiClickSound(600, 0.04);
      setLanguage(btn.dataset.lang);
    });
  });

  // Contact Form
  const contactForm = document.getElementById('consultationForm');
  const formSuccessModal = document.getElementById('formSuccessModal');
  const closeModalBtn = document.getElementById('closeSuccessModal');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      playChimeSound();
      if (formSuccessModal) {
        formSuccessModal.classList.remove('hidden');
        formSuccessModal.classList.add('flex');
      }
      contactForm.reset();
    });
  }

  if (closeModalBtn && formSuccessModal) {
    closeModalBtn.addEventListener('click', () => {
      playUiClickSound(500, 0.05);
      formSuccessModal.classList.add('hidden');
      formSuccessModal.classList.remove('flex');
    });
  }

  if (window.lucide) {
    lucide.createIcons();
  }
});
