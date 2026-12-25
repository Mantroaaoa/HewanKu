import { ANIMALS, MAX_SPECIES_SLOTS, getEmptySlotCount } from '../data/animals.js';
import { voiceNarrator } from './voice.js';
import { createCreatureRig } from './rigs.js';
import { AnimalInteractiveCard } from './components/AnimalInteractiveCard.js';

const ICON_SOUND_ON = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>
`;

const ICON_SOUND_OFF = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M21 9L15 15M15 9L21 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>
`;

const ICON_PLAY_TRI = `
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 4L20 12L6 20V4Z"/>
  </svg>
`;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const dom = {
  chapterNav: document.getElementById('chapterNav'),
  storyStream: document.getElementById('daftar-hewan'),
  voiceMuteBtn: document.getElementById('voiceMuteBtn'),
  voiceMuteIcon: document.getElementById('voiceMuteIcon'),
  voiceMuteLabel: document.getElementById('voiceMuteLabel'),
  voiceSelect: document.getElementById('voiceSelect'),
  previewVoiceBtn: document.getElementById('previewVoiceBtn'),
  voicePickerNote: document.getElementById('voicePickerNote'),
  footerCapacity: document.getElementById('footerCapacity')
};

const cardInstances = new Map();
let lenisInstance = null;

function initLenis() {
  if (prefersReducedMotion || typeof window.Lenis !== 'function') {
    return;
  }

  lenisInstance = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.4
  });

  function raf(time) {
    lenisInstance.raf(time);
    window.requestAnimationFrame(raf);
  }
  window.requestAnimationFrame(raf);
}

function smoothScrollTo(targetSelector) {
  const el = document.querySelector(targetSelector);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -58 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}

function updateMuteButton() {
  const muted = voiceNarrator.isMuted();
  dom.voiceMuteBtn.setAttribute('aria-pressed', String(muted));
  dom.voiceMuteBtn.setAttribute('aria-label', muted ? 'Nyalakan suara narasi' : 'Matikan suara narasi');
  dom.voiceMuteIcon.innerHTML = muted ? ICON_SOUND_OFF : ICON_SOUND_ON;
  dom.voiceMuteLabel.textContent = muted ? 'Suara Mati' : 'Suara Nyala';
}

function formatNumber(n) {
  return String(n).padStart(2, '0');
}

function destroyAllCards() {
  for (const card of cardInstances.values()) {
    card.destroy();
  }
  cardInstances.clear();
}

function renderChapters() {
  destroyAllCards();
  dom.chapterNav.innerHTML = '';
  dom.storyStream.innerHTML = '';

  ANIMALS.forEach((animal, index) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'chapter-pill';
    pill.dataset.targetId = animal.id;
    pill.textContent = animal.name;
    pill.addEventListener('click', () => {
      smoothScrollTo(`#hewan-${animal.id}`);
    });
    dom.chapterNav.appendChild(pill);

    const nextAnimal = ANIMALS[index + 1] || null;
    const section = document.createElement('section');
    section.id = `hewan-${animal.id}`;
    section.className = 'animal-chapter';
    if (index === 0) section.classList.add('is-in-view');
    section.dataset.animalId = animal.id;
    section.setAttribute('aria-labelledby', `title-${animal.id}`);

    const pinsHtml = (animal.diagramPins || [])
      .map(
        (pin, i) => `
          <button
            type="button"
            class="diagram-pin ${i === 0 ? 'is-active' : ''}"
            data-pin-number="${pin.number}"
            style="left: ${pin.x}%; top: ${pin.y}%;"
            aria-label="Bagian ${pin.number}: ${pin.label}"
            aria-pressed="${i === 0 ? 'true' : 'false'}"
          >
            ${pin.number}
          </button>
        `
      )
      .join('');

    const quickFactsHtml = (animal.quickFacts || [])
      .map(
        (qf) => `
          <div class="quick-fact-card">
            <span class="quick-fact-label">${qf.label}</span>
            <span class="quick-fact-value">${qf.value}</span>
          </div>
        `
      )
      .join('');

    const firstPin = animal.diagramPins?.[0];
    const factsHtml = animal.numberedFacts
      .map((fact, i) => {
        const pinInfo = animal.diagramPins?.[i];
        return `
          <li class="numbered-fact-item ${i === 0 ? 'is-active' : ''}" data-fact-number="${i + 1}">
            <button type="button" class="fact-trigger" data-fact-btn="${i + 1}">
              <span class="fact-badge" aria-hidden="true">${i + 1}</span>
              <span class="fact-text-group">
                ${pinInfo ? `<span class="fact-label">${pinInfo.label}</span>` : ''}
                <span class="fact-text">${fact}</span>
              </span>
            </button>
          </li>
        `;
      })
      .join('');

    section.innerHTML = `
      <div class="chapter-top chapter-reveal">
        <p class="chapter-index">${formatNumber(animal.slotNumber)} / ${formatNumber(ANIMALS.length)} · ${animal.category}</p>
        <h2 id="title-${animal.id}" class="chapter-name">${animal.name}</h2>
        <p class="chapter-latin">${animal.latinName}</p>
      </div>

      <div class="specimen-stage chapter-reveal">
        <button
          type="button"
          class="specimen-btn"
          aria-label="Ketuk ${animal.name} untuk memicu animasi dan suara"
        >
          <span class="lottie-loading hidden" role="status" aria-live="polite">
            <span class="lottie-spinner" aria-hidden="true"></span>
            <span>Memuat animasi ${animal.name}...</span>
          </span>
          <div
            class="lottie-stage hidden"
            role="img"
            aria-label="Animasi interaktif Lottie untuk ${animal.name}"
          ></div>
          <div class="lottie-fallback hidden"></div>
        </button>

        <div class="action-stack">
          <button type="button" class="play-creature-btn">
            ${ICON_PLAY_TRI}
            <span>${animal.actionLabel}</span>
          </button>

          <div class="audio-controls-row" role="group" aria-label="Kontrol suara ${animal.name}">
            <button type="button" class="audio-mini-btn audio-pause-btn" disabled>Jeda Suara</button>
            <button type="button" class="audio-mini-btn audio-stop-btn" disabled>Hentikan</button>
          </div>

          <p class="view-caption">${animal.viewLabel}</p>
          <p class="motion-feedback" aria-live="polite"></p>
        </div>

        <div class="narration-bar hidden" role="status" aria-live="polite">
          <div class="narration-left">
            <span class="voice-waves" aria-hidden="true"><span></span><span></span><span></span></span>
            <p class="narration-status-text">Sedang menceritakan ${animal.name}...</p>
          </div>
          <button type="button" class="stop-voice-btn">Hentikan Suara</button>
        </div>
      </div>

      <article class="story-explanation chapter-reveal" aria-label="Penjelasan tentang ${animal.name}">
        <h3 class="question-title">${animal.questionTitle}</h3>
        <p class="story-paragraph">${animal.introParagraph}</p>

        <div class="quick-facts-row" aria-label="Fakta singkat ${animal.name}">
          ${quickFactsHtml}
        </div>

        <figure class="annotated-figure">
          <div class="annotated-stage">
            ${
              animal.image
                ? `<img src="${animal.image}" alt="${animal.imageAlt}" class="annotated-img" width="420" height="420" loading="lazy" />`
                : createCreatureRig(animal.id)
            }
            ${pinsHtml}
          </div>
          <p class="diagram-pin-tooltip" aria-live="polite">
            ${firstPin ? `${firstPin.number}. ${firstPin.label}` : ''}
          </p>
          <figcaption class="annotated-caption">${animal.diagramCaption || ''}</figcaption>
        </figure>

        <ol class="numbered-facts">${factsHtml}</ol>
        <p class="story-paragraph">${animal.detailParagraph}</p>

        ${
          nextAnimal
            ? `<a href="#hewan-${nextAnimal.id}" class="next-chapter-hint" data-scroll-to="#hewan-${nextAnimal.id}">Lanjut ke ${nextAnimal.name}</a>`
            : ''
        }
      </article>
    `;

    const stopVoiceBarBtn = section.querySelector('.stop-voice-btn');
    stopVoiceBarBtn.addEventListener('click', () => {
      const card = cardInstances.get(animal.id);
      if (card) card.stopAudio();
      else voiceNarrator.stop();
    });

    // Sync interactive anatomical pins (1, 2, 3) with numbered facts list
    const selectPin = (num) => {
      const targetPin = animal.diagramPins?.find((p) => p.number === num);
      const tooltip = section.querySelector('.diagram-pin-tooltip');
      if (tooltip && targetPin) {
        tooltip.textContent = `${targetPin.number}. ${targetPin.label}`;
      }
      section.querySelectorAll('.diagram-pin').forEach((btn) => {
        const active = Number(btn.dataset.pinNumber) === num;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      section.querySelectorAll('.numbered-fact-item').forEach((li) => {
        li.classList.toggle('is-active', Number(li.dataset.factNumber) === num);
      });
    };

    section.querySelectorAll('.diagram-pin').forEach((btn) => {
      btn.addEventListener('click', () => selectPin(Number(btn.dataset.pinNumber)));
    });
    section.querySelectorAll('.fact-trigger').forEach((btn) => {
      btn.addEventListener('click', () => selectPin(Number(btn.dataset.factBtn)));
    });

    dom.storyStream.appendChild(section);

    // Mount reusable Lottie + Howler component for this animal
    const card = new AnimalInteractiveCard(animal, {
      container: section,
      prefersReducedMotion,
      muted: voiceNarrator.isMuted(),
      onBeforePlay: (activeId, alreadyNarratingSelf) => {
        // Stop every OTHER card's Howler audio immediately so voiceovers never overlap
        for (const [id, otherCard] of cardInstances.entries()) {
          if (id !== activeId) {
            otherCard.stopOwnHowls();
          }
        }
        // If switching to a different animal, also stop any active SpeechSynthesis
        if (!alreadyNarratingSelf) {
          voiceNarrator.stop();
          setNarrationUI('end', null);
        }
      },
      onNarrationStateChange: (type, animalId) => {
        setNarrationUI(type, animalId);
      }
    });
    cardInstances.set(animal.id, card);
  });

  const emptyCount = getEmptySlotCount();
  dom.footerCapacity.textContent = `Saat ini menampilkan ${ANIMALS.length} hewan interaktif dengan arsitektur data modular (${emptyCount} slot siap ditambahkan hingga ${MAX_SPECIES_SLOTS} hewan).`;
}

function setNarrationUI(type, animalId) {
  document.querySelectorAll('.animal-chapter').forEach((sec) => {
    const id = sec.dataset.animalId;
    const bar = sec.querySelector('.narration-bar');
    const playBtn = sec.querySelector('.play-creature-btn');
    if (type === 'start' && id === animalId) {
      sec.classList.add('is-speaking');
      if (bar) bar.classList.remove('hidden');
      if (playBtn) playBtn.classList.add('is-playing');
    } else if (type === 'end' && (!animalId || id === animalId)) {
      sec.classList.remove('is-speaking');
      if (bar) bar.classList.add('hidden');
      if (playBtn) playBtn.classList.remove('is-playing');
    } else if (type === 'start' && id !== animalId) {
      sec.classList.remove('is-speaking');
      if (bar) bar.classList.add('hidden');
      if (playBtn) playBtn.classList.remove('is-playing');
    }
  });
}

function mountAllCards() {
  for (const card of cardInstances.values()) {
    card.mount();
  }
}

function setupScrollObservers() {
  const sections = document.querySelectorAll('.animal-chapter');
  const pills = Array.from(document.querySelectorAll('.chapter-pill'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.dataset.animalId;
        const card = cardInstances.get(id);
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          if (card) card.onVisibilityChange(true);
        } else if (card) {
          card.onVisibilityChange(false);
        }
      });
    },
    { threshold: 0.14 }
  );

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.animalId;
          pills.forEach((p) => {
            p.classList.toggle('is-active', p.dataset.targetId === id);
          });
        }
      });
    },
    { threshold: 0.42 }
  );

  sections.forEach((sec) => {
    revealObserver.observe(sec);
    navObserver.observe(sec);
  });
}

function populateVoiceSelect() {
  if (!dom.voiceSelect) return;
  const voices = voiceNarrator.getSelectableVoices();
  const savedURI = voiceNarrator.getSelectedVoiceURI();
  dom.voiceSelect.innerHTML = '';

  if (!voices.length) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Suara bawaan browser';
    dom.voiceSelect.appendChild(opt);
    dom.voiceSelect.disabled = true;
    return;
  }

  dom.voiceSelect.disabled = false;
  voices.forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} (${v.lang})`;
    if (savedURI && v.voiceURI === savedURI) {
      opt.selected = true;
    }
    dom.voiceSelect.appendChild(opt);
  });

  if (!savedURI && voices[0]) {
    dom.voiceSelect.value = voices[0].voiceURI;
    voiceNarrator.setSelectedVoiceURI(voices[0].voiceURI);
  }
}

function bindGlobalEvents() {
  dom.voiceMuteBtn.addEventListener('click', () => {
    const muted = voiceNarrator.toggleMute();
    for (const card of cardInstances.values()) {
      card.setMuted(muted);
    }
    updateMuteButton();
  });

  if (dom.voiceSelect) {
    dom.voiceSelect.addEventListener('change', (e) => {
      voiceNarrator.setSelectedVoiceURI(e.target.value);
    });
  }

  if (dom.previewVoiceBtn) {
    dom.previewVoiceBtn.addEventListener('click', () => {
      // Stop all animal Howler audio before previewing voice
      for (const card of cardInstances.values()) {
        card.stopOwnHowls();
      }
      setNarrationUI('end', null);
      const res = voiceNarrator.previewSelectedVoice();
      if (dom.voicePickerNote) {
        if (res.muted) {
          dom.voicePickerNote.textContent = 'Nyalakan tombol suara di pojok kanan atas untuk mencoba suara.';
        } else if (!res.supported) {
          dom.voicePickerNote.textContent = 'Browser ini belum mendukung suara teks otomatis.';
        } else {
          dom.voicePickerNote.textContent = `Memutar contoh suara: ${res.voiceName}`;
        }
      }
    });
  }

  voiceNarrator.onChange((event) => {
    if (event.type === 'voices') {
      populateVoiceSelect();
      return;
    }
    setNarrationUI(event.type, event.animalId);
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-scroll-to]');
    if (!link) return;
    e.preventDefault();
    smoothScrollTo(link.getAttribute('data-scroll-to'));
  });

  window.addEventListener('resize', () => {
    for (const card of cardInstances.values()) {
      card.resize();
    }
  });

  window.addEventListener('beforeunload', () => {
    destroyAllCards();
  });
}

function init() {
  updateMuteButton();
  populateVoiceSelect();
  renderChapters();
  bindGlobalEvents();
  setupScrollObservers();
  initLenis();

  // Mount Lottie + Howler instances once deferred scripts finish loading
  if (document.readyState === 'complete') {
    mountAllCards();
  } else {
    window.addEventListener('load', mountAllCards, { once: true });
  }
}

init();
