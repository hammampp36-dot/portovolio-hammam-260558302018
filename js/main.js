/**
 * ==========================================================================
 * HAMMAM DEVELOPER PORTFOLIO - INTERACTIVE APPLICATION ENGINE
 * - Halaman 2: Vasari VHS 3D Shelf & Editorial Caption
 * - Halaman 3: Orbit Sphere 3D, Inertia Drag, Live Code Mode & Particle Canvas
 * - Global: 3-Page Video Background Crossfade, Autoplay Recovery, Modals & Lightbox
 * ==========================================================================
 */

// Inisialisasi Icons Lucide & Tahun Footer
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}
const yearElem = document.getElementById('year');
if (yearElem) {
  yearElem.textContent = new Date().getFullYear();
}

// ==========================================================================
// 1. HALAMAN 2: VASARI VHS 3D SHELF LOGIC
// ==========================================================================
let currentIndex = 0;
const vhsTabsContainer = document.getElementById('vhsTabsContainer');
const slideCounter = document.getElementById('slideCounter');
const editorialContent = document.getElementById('editorialContent');
const kanjiSubtitle = document.getElementById('kanjiSubtitle');
const tapeDecade = document.getElementById('tapeDecade');
const projectTitle = document.getElementById('projectTitle');
const projectDesc = document.getElementById('projectDesc');
const techStackContainer = document.getElementById('techStackContainer');
const projectLiveLink = document.getElementById('projectLiveLink');
const liveBtnText = document.getElementById('liveBtnText');

function updateVasari3DPositions() {
  const tapeElements = document.querySelectorAll('.vhs-tape-box');
  if (!tapeElements.length) return;

  const isMobile = window.innerWidth < 640;
  const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
  const stepX = isMobile ? 150 : (isTablet ? 210 : 260);
  const stepZ = isMobile ? -45 : -70;
  const rotateAngle = isMobile ? 16 : 22;

  tapeElements.forEach((tape, i) => {
    let diff = i - currentIndex;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;

    const absDiff = Math.abs(diff);

    if (diff === 0) {
      tape.classList.add('is-active');
      tape.style.transform = 'translateX(0px) translateZ(95px) translateY(-10px) rotateY(0deg) scale(1.04)';
      tape.style.zIndex = '50';
      tape.style.opacity = '1';
      tape.style.filter = 'drop-shadow(0 20px 30px rgba(0,0,0,0.9))';
      tape.style.pointerEvents = 'auto';
    } else {
      tape.classList.remove('is-active');
      const dir = Math.sign(diff);
      const posX = dir * (absDiff * stepX);
      const posZ = absDiff * stepZ;
      const rotY = -dir * rotateAngle;
      const sc = Math.max(0.76, 1 - absDiff * 0.12);
      const op = absDiff === 1 ? '0.85' : '0.35';

      tape.style.transform = `translateX(${posX}px) translateZ(${posZ}px) translateY(0px) rotateY(${rotY}deg) scale(${sc})`;
      tape.style.zIndex = `${30 - absDiff * 5}`;
      tape.style.opacity = op;
      tape.style.filter = 'drop-shadow(0 12px 20px rgba(0,0,0,0.75))';
      tape.style.pointerEvents = 'auto';
    }
  });

  updateEditorialInfo();
  updateTabsUI();
}

function updateTabsUI() {
  if (!vhsTabsContainer) return;
  const tabs = vhsTabsContainer.querySelectorAll('.vhs-tab-btn');
  tabs.forEach((tab, idx) => {
    if (idx === currentIndex) {
      tab.className = 'vhs-tab-btn px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap bg-amber-400 text-zinc-950 shadow-sm shadow-amber-500/20 scale-105';
    } else {
      tab.className = 'vhs-tab-btn px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap glass-pill text-zinc-300 hover:text-white';
    }
  });
}

function updateEditorialInfo() {
  const p = projects[currentIndex];
  if (!p) return;

  if (slideCounter) {
    slideCounter.textContent = `${p.id} / 0${projects.length}`;
  }
  if (!editorialContent) return;

  editorialContent.classList.add('slide-out');

  setTimeout(() => {
    if (kanjiSubtitle) kanjiSubtitle.textContent = p.kanji;
    if (tapeDecade) tapeDecade.textContent = p.decade;
    if (projectTitle) projectTitle.textContent = p.title;
    if (projectDesc) projectDesc.textContent = p.desc;

    if (projectLiveLink && liveBtnText) {
      if (p.liveUrl) {
        projectLiveLink.href = p.liveUrl;
        projectLiveLink.target = '_blank';
        projectLiveLink.rel = 'noopener noreferrer';
        liveBtnText.textContent = 'Kunjungi Website Live';
      } else {
        projectLiveLink.href = 'javascript:openCurrentLightbox()';
        projectLiveLink.target = '_self';
        projectLiveLink.removeAttribute('rel');
        liveBtnText.textContent = 'Lihat Resolusi Penuh';
      }
    }

    if (techStackContainer) {
      techStackContainer.innerHTML = p.tech.map(t => `
        <span class="px-2 py-0.5 rounded glass-pill text-[11px] font-medium text-white border border-white/10 hover:border-amber-400/40 transition">
          ${t}
        </span>
      `).join('');
    }

    editorialContent.classList.remove('slide-out');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }, 200);
}

function selectTape(index) {
  if (index === currentIndex) {
    openCurrentLightbox();
    return;
  }
  currentIndex = index;
  updateVasari3DPositions();
}

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % projects.length;
    updateVasari3DPositions();
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    updateVasari3DPositions();
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % projects.length;
    updateVasari3DPositions();
  } else if (e.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    updateVasari3DPositions();
  } else if (e.key === 'Escape') {
    closeLightbox();
    closeAboutModal();
    closeContactModal();
  }
});

// Touch Swipe Support (Halaman 2 VHS Stage)
let touchStartX = 0;
let touchEndX = 0;
const vhsStage = document.getElementById('vhsStage');

if (vhsStage) {
  vhsStage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  vhsStage.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
}

function handleSwipe() {
  const threshold = 35;
  if (touchEndX < touchStartX - threshold) {
    currentIndex = (currentIndex + 1) % projects.length;
    updateVasari3DPositions();
  } else if (touchEndX > touchStartX + threshold) {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    updateVasari3DPositions();
  }
}

window.addEventListener('resize', () => {
  updateVasari3DPositions();
});

// Lightbox Modal
function openCurrentLightbox() {
  const p = projects[currentIndex];
  if (p) {
    openImageLightbox(p.image, `${p.id}. ${p.title} (${p.badge})`);
  }
}

function openImageLightbox(src, title) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const titleElem = document.getElementById('lightboxTitle');
  if (!modal || !img || !titleElem) return;

  img.src = src;
  titleElem.textContent = title || 'Project Visual';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Initial VHS Render
updateVasari3DPositions();

// ==========================================================================
// 2. HALAMAN 3: ORBIT-SPHERE 3D SYSTEM, INERTIA DRAG & LIVE CODE MODE
// ==========================================================================
let currentOrbitIndex = 0;
let orbitAngle = 0;
let isOrbitRunning = true;
let orbitSpeedMultiplier = 1;
let currentPreviewMode = 'visual';

const orbitTabsContainer = document.getElementById('orbitTabsContainer');
const orbitCategoryPill = document.getElementById('orbitCategoryPill');
const orbitTitle = document.getElementById('orbitTitle');
const orbitDescription = document.getElementById('orbitDescription');
const orbitSpecEngine = document.getElementById('orbitSpecEngine');
const orbitSpecOptics = document.getElementById('orbitSpecOptics');
const orbitSpecPerf = document.getElementById('orbitSpecPerf');
const orbitSpecFocus = document.getElementById('orbitSpecFocus');
const orbitPreviewImage = document.getElementById('orbitPreviewImage');
const orbitPreviewTag = document.getElementById('orbitPreviewTag');
const orbitBottomLabel = document.getElementById('orbitBottomLabel');
const orbitPreviewCard = document.getElementById('orbitPreviewCard');
const orbitPlayIcon = document.getElementById('orbitPlayIcon');
const orbitPlayText = document.getElementById('orbitPlayText');
const orbitSpeedText = document.getElementById('orbitSpeedText');
const orbitStageWrapper = document.getElementById('orbitStageWrapper');

const viewVisualBtn = document.getElementById('viewVisualBtn');
const viewCodeBtn = document.getElementById('viewCodeBtn');
const orbitCodeTerminal = document.getElementById('orbitCodeTerminal');
const codeTerminalFileName = document.getElementById('codeTerminalFileName');
const codeTerminalContent = document.getElementById('codeTerminalContent');
const orbitImageOverlay = document.getElementById('orbitImageOverlay');
const orbitZoomHint = document.getElementById('orbitZoomHint');

// Drag-to-Spin Inertia Physics
let isDraggingOrbit = false;
let dragStartX = 0;
let dragVelocity = 0;

if (orbitStageWrapper) {
  orbitStageWrapper.addEventListener('mousedown', (e) => {
    isDraggingOrbit = true;
    dragStartX = e.clientX;
    dragVelocity = 0;
    orbitStageWrapper.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDraggingOrbit) return;
    const deltaX = e.clientX - dragStartX;
    dragStartX = e.clientX;
    orbitAngle += deltaX * 0.007;
    dragVelocity = deltaX * 0.004;
  });

  window.addEventListener('mouseup', () => {
    if (isDraggingOrbit) {
      isDraggingOrbit = false;
      orbitStageWrapper.style.cursor = 'grab';
    }
  });

  orbitStageWrapper.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDraggingOrbit = true;
      dragStartX = e.touches[0].clientX;
      dragVelocity = 0;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDraggingOrbit || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - dragStartX;
    dragStartX = e.touches[0].clientX;
    orbitAngle += deltaX * 0.007;
    dragVelocity = deltaX * 0.004;
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDraggingOrbit = false;
  });
}

function animateOrbitSphere() {
  const nodes = document.querySelectorAll('.orbit-node-item');
  if (nodes.length > 0) {
    const isMobile = window.innerWidth < 640;
    const rx = isMobile ? 145 : 220;
    const ry = isMobile ? 55 : 82;
    const rz = isMobile ? 90 : 140;

    if (isOrbitRunning) {
      orbitAngle += 0.007 * orbitSpeedMultiplier;
    }

    if (!isDraggingOrbit && Math.abs(dragVelocity) > 0.0001) {
      orbitAngle += dragVelocity;
      dragVelocity *= 0.94;
    }

    const step = (2 * Math.PI) / nodes.length;

    nodes.forEach((node, idx) => {
      const angle = orbitAngle + idx * step;
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * ry;
      const z = Math.sin(angle) * rz;

      const normZ = (z + rz) / (2 * rz);
      const scale = isMobile ? (0.75 + normZ * 0.35) : (0.8 + normZ * 0.42);
      const opacity = 0.45 + normZ * 0.55;

      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(2)})`;
      node.style.opacity = opacity.toFixed(2);
      node.style.zIndex = Math.round(50 + z);
    });
  }

  requestAnimationFrame(animateOrbitSphere);
}
animateOrbitSphere();

function renderCurrentCode() {
  const item = orbitItems[currentOrbitIndex];
  if (!item) return;
  if (codeTerminalFileName && item.codeFile) {
    codeTerminalFileName.textContent = item.codeFile;
  }
  if (codeTerminalContent && item.codeSnippet) {
    codeTerminalContent.textContent = item.codeSnippet;
  }
}

function setPreviewMode(mode) {
  currentPreviewMode = mode;
  if (mode === 'code') {
    if (viewCodeBtn) {
      viewCodeBtn.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-400 text-zinc-950 transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-amber-500/20';
    }
    if (viewVisualBtn) {
      viewVisualBtn.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold text-zinc-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer';
    }
    if (orbitPreviewImage) orbitPreviewImage.classList.add('hidden');
    if (orbitImageOverlay) orbitImageOverlay.classList.add('hidden');
    if (orbitZoomHint) orbitZoomHint.classList.add('hidden');
    if (orbitCodeTerminal) {
      orbitCodeTerminal.classList.remove('hidden');
      renderCurrentCode();
    }
  } else {
    if (viewVisualBtn) {
      viewVisualBtn.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-400 text-zinc-950 transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-amber-500/20';
    }
    if (viewCodeBtn) {
      viewCodeBtn.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold text-zinc-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer';
    }
    if (orbitPreviewImage) orbitPreviewImage.classList.remove('hidden');
    if (orbitImageOverlay) orbitImageOverlay.classList.remove('hidden');
    if (orbitZoomHint) orbitZoomHint.classList.remove('hidden');
    if (orbitCodeTerminal) orbitCodeTerminal.classList.add('hidden');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function handleCardClick() {
  if (currentPreviewMode === 'visual') {
    previewCurrentOrbitImage();
  }
}

function focusOrbitNode(index) {
  currentOrbitIndex = index;
  const item = orbitItems[index];
  if (!item) return;

  const nodes = document.querySelectorAll('.orbit-node-item');
  nodes.forEach((n, idx) => {
    n.classList.toggle('is-focused', idx === index);
  });

  if (orbitTabsContainer) {
    const tabs = orbitTabsContainer.querySelectorAll('.orbit-tab-btn');
    tabs.forEach((tab, idx) => {
      if (idx === index) {
        tab.className = 'orbit-tab-btn px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap bg-amber-400 text-zinc-950 shadow-sm shadow-amber-500/20 scale-105';
      } else {
        tab.className = 'orbit-tab-btn px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap glass-pill text-zinc-300 hover:text-white';
      }
    });
  }

  if (orbitPreviewCard) {
    orbitPreviewCard.style.opacity = '0.5';
    setTimeout(() => {
      if (orbitCategoryPill) orbitCategoryPill.textContent = item.category;
      if (orbitTitle) orbitTitle.textContent = item.title;
      if (orbitDescription) orbitDescription.textContent = item.desc;
      if (orbitSpecEngine) orbitSpecEngine.textContent = item.engine;
      if (orbitSpecOptics) orbitSpecOptics.textContent = item.optics;
      if (orbitSpecPerf) orbitSpecPerf.textContent = item.perf;
      if (orbitSpecFocus) orbitSpecFocus.textContent = item.focus;
      if (orbitPreviewImage) orbitPreviewImage.src = item.image;
      if (orbitPreviewTag) orbitPreviewTag.textContent = item.tag;
      if (orbitBottomLabel) orbitBottomLabel.textContent = item.bottomLabel;

      renderCurrentCode();

      orbitPreviewCard.style.opacity = '1';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }, 120);
  }
}

function toggleOrbitRotation() {
  isOrbitRunning = !isOrbitRunning;
  if (orbitPlayText && orbitPlayIcon) {
    if (isOrbitRunning) {
      orbitPlayText.textContent = 'Orbit: Aktif';
      orbitPlayIcon.setAttribute('data-lucide', 'pause');
    } else {
      orbitPlayText.textContent = 'Orbit: Jeda';
      orbitPlayIcon.setAttribute('data-lucide', 'play');
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function toggleOrbitSpeed() {
  orbitSpeedMultiplier = orbitSpeedMultiplier === 1 ? 2 : 1;
  if (orbitSpeedText) {
    orbitSpeedText.textContent = `${orbitSpeedMultiplier}x`;
  }
}

function resetOrbitFocus() {
  isOrbitRunning = true;
  if (orbitPlayText && orbitPlayIcon) {
    orbitPlayText.textContent = 'Orbit: Aktif';
    orbitPlayIcon.setAttribute('data-lucide', 'pause');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
  focusOrbitNode(0);
}

function previewCurrentOrbitImage() {
  const item = orbitItems[currentOrbitIndex];
  if (item) {
    openImageLightbox(item.image, `${item.title} (${item.tag})`);
  }
}

// 3D Tilt Effect on Orbit Preview Card
if (orbitPreviewCard) {
  orbitPreviewCard.addEventListener('mousemove', (e) => {
    const rect = orbitPreviewCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    orbitPreviewCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  orbitPreviewCard.addEventListener('mouseleave', () => {
    orbitPreviewCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

// Celestial Stardust Particles Canvas
function initOrbitParticleCanvas() {
  const canvas = document.getElementById('orbitParticleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const particles = [];
  const count = 38;

  function resize() {
    if (!canvas.parentElement) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * (canvas.width || 600),
      y: Math.random() * (canvas.height || 400),
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.7 + 0.25,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: (Math.random() - 0.5) * 0.25,
      color: Math.random() > 0.45 ? '245, 158, 11' : '56, 189, 248'
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = `rgba(${p.color}, 0.8)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}
initOrbitParticleCanvas();

// Dynamic Glare Card Reflection
document.querySelectorAll('.glare-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--gx', `${x}%`);
    card.style.setProperty('--gy', `${y}%`);
  });
});

// ==========================================================================
// 3. BACKGROUND VIDEO TERPISAH (HALAMAN 1, 2 & 3) + AUTOPLAY RECOVERY
// ==========================================================================
const videoPage1 = document.getElementById('videoPage1');
const videoPage2 = document.getElementById('videoPage2');
const videoPage3 = document.getElementById('videoPage3');
const sectionHalaman2 = document.getElementById('halaman2');
const sectionHalaman3 = document.getElementById('halaman3');

const navHal1 = document.getElementById('navHal1');
const navHal2 = document.getElementById('navHal2');
const navHal3 = document.getElementById('navHal3');

const switchBtn = document.getElementById('switchVideoBtn');
const clipLabel = document.getElementById('clipLabel');
const toggleAudioBtn = document.getElementById('toggleAudioBtn');
const audioIcon = document.getElementById('audioIcon');
const toggleDimBtn = document.getElementById('toggleDimBtn');
const videoOverlay = document.getElementById('videoOverlay');

let currentActivePage = 1;
let isMuted = true;
let isUltraClear = true;

function playVideoSafely(v) {
  if (!v) return;
  v.muted = true;
  v.defaultMuted = true;
  v.setAttribute('muted', '');
  v.setAttribute('playsinline', '');
  v.setAttribute('webkit-playsinline', '');

  const playPromise = v.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      const resumeOnInteraction = () => {
        v.muted = isMuted;
        v.play().catch(() => {});
      };
      window.addEventListener('click', resumeOnInteraction, { once: true });
      window.addEventListener('touchstart', resumeOnInteraction, { once: true });
      window.addEventListener('scroll', resumeOnInteraction, { once: true });
      window.addEventListener('keydown', resumeOnInteraction, { once: true });
    });
  }
}

function startInitialVideos() {
  [videoPage1, videoPage2, videoPage3].forEach(v => playVideoSafely(v));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startInitialVideos);
} else {
  startInitialVideos();
}
window.addEventListener('load', startInitialVideos);

function setBackgroundForPage(pageNumber) {
  currentActivePage = pageNumber;

  if (videoPage1) videoPage1.style.opacity = pageNumber === 1 ? '1' : '0';
  if (videoPage2) videoPage2.style.opacity = pageNumber === 2 ? '1' : '0';
  if (videoPage3) videoPage3.style.opacity = pageNumber === 3 ? '1' : '0';

  if (clipLabel) clipLabel.textContent = `Hal ${pageNumber}`;

  if (navHal1 && navHal2 && navHal3) {
    navHal1.className = pageNumber === 1
      ? 'px-3 py-1 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-amber-400 to-amber-300 shadow-sm shadow-amber-500/20'
      : 'px-3 py-1 rounded-full text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition text-crisp-muted';

    navHal2.className = pageNumber === 2
      ? 'px-3 py-1 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-amber-400 to-amber-300 shadow-sm shadow-amber-500/20'
      : 'px-3 py-1 rounded-full text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition text-crisp-muted';

    navHal3.className = pageNumber === 3
      ? 'px-3.5 py-1 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-amber-400 to-amber-300 shadow-sm shadow-amber-500/20'
      : 'px-3.5 py-1 rounded-full text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/10 transition text-crisp-muted';
  }
}

window.addEventListener('scroll', () => {
  const windowHeight = window.innerHeight;

  if (sectionHalaman3) {
    const rect3 = sectionHalaman3.getBoundingClientRect();
    if (rect3.top <= windowHeight * 0.45) {
      if (currentActivePage !== 3) setBackgroundForPage(3);
      return;
    }
  }

  if (sectionHalaman2) {
    const rect2 = sectionHalaman2.getBoundingClientRect();
    if (rect2.top <= windowHeight * 0.45) {
      if (currentActivePage !== 2) setBackgroundForPage(2);
      return;
    }
  }

  if (currentActivePage !== 1) {
    setBackgroundForPage(1);
  }
}, { passive: true });

if (switchBtn) {
  switchBtn.addEventListener('click', () => {
    const nextPage = currentActivePage === 1 ? 2 : (currentActivePage === 2 ? 3 : 1);
    setBackgroundForPage(nextPage);
  });
}

function applyMuteState() {
  [videoPage1, videoPage2, videoPage3].forEach(v => {
    if (v) v.muted = isMuted;
  });
  if (audioIcon) {
    audioIcon.setAttribute('data-lucide', isMuted ? 'volume-x' : 'volume-2');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

if (toggleAudioBtn) {
  toggleAudioBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    applyMuteState();
  });
}

if (toggleDimBtn && videoOverlay) {
  toggleDimBtn.addEventListener('click', () => {
    isUltraClear = !isUltraClear;
    videoOverlay.className = isUltraClear
      ? 'absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 transition-opacity duration-500'
      : 'absolute inset-0 bg-black/60 transition-opacity duration-500';
  });
}

// ==========================================================================
// 4. MODAL ABOUT & KONTAK
// ==========================================================================
function openAboutModal() {
  const modal = document.getElementById('aboutModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAboutModal() {
  const modal = document.getElementById('aboutModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function openContactModal() {
  const modal = document.getElementById('contactModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeContactModal() {
  const modal = document.getElementById('contactModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

window.addEventListener('click', (e) => {
  const about = document.getElementById('aboutModal');
  const contact = document.getElementById('contactModal');
  if (e.target === about) closeAboutModal();
  if (e.target === contact) closeContactModal();
});
