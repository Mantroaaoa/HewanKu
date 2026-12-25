import { createCreatureRig } from '../rigs.js';
import { choreographer } from '../choreography.js';
import { voiceNarrator } from '../voice.js';

/**
 * Reusable interactive animal component powered by:
 * - Lottie (`lottie-web`) for `.json` vector animations with optional idle/active frame segments
 * - Howler.js (`Howl`) for synchronized low-latency animal sound playback
 * - Clean loading state and automatic fallback to articulated GSAP SVG rig
 *   when a `.json` Lottie file is not yet available or fails to load.
 */
export class AnimalInteractiveCard {
  constructor(animal, options = {}) {
    this.animal = animal;
    this.container = options.container;
    this.prefersReducedMotion = Boolean(options.prefersReducedMotion);
    this.onAction = options.onAction || null;
    this.onStatusChange = options.onStatusChange || null;
    this.onBeforePlay = options.onBeforePlay || null;
    this.onNarrationStateChange = options.onNarrationStateChange || null;

    this.lottieInstance = null;
    this.lottieReady = false;
    this.usingFallback = false;

    this.sfxHowl = null;
    this.narrationHowl = null;
    this.sfxMissing = false;
    this.narrationMissing = false;
    this.isMuted = Boolean(options.muted);
    this.audioUnlocked = false;
    this.isPlayingSound = false;
    this.destroyed = false;

    this.stageEl = null;
    this.lottieEl = null;
    this.loadingEl = null;
    this.fallbackEl = null;
    this.fallbackSvg = null;
    this.statusEl = null;
    this.playBtn = null;
    this.pauseBtn = null;
    this.stopBtn = null;
  }

  mount() {
    if (!this.container || this.destroyed) return;
    this.stageEl = this.container.querySelector('.specimen-stage');
    this.lottieEl = this.container.querySelector('.lottie-stage');
    this.loadingEl = this.container.querySelector('.lottie-loading');
    this.fallbackEl = this.container.querySelector('.lottie-fallback');
    this.statusEl = this.container.querySelector('.motion-feedback');
    this.playBtn = this.container.querySelector('.play-creature-btn');
    this.pauseBtn = this.container.querySelector('.audio-pause-btn');
    this.stopBtn = this.container.querySelector('.audio-stop-btn');

    this.initHowler();
    this.initLottie();
    this.bindEvents();
  }

  unlockAudio() {
    if (this.audioUnlocked) return;
    this.audioUnlocked = true;
    if (typeof window !== 'undefined' && window.Howler && window.Howler.ctx) {
      if (window.Howler.ctx.state === 'suspended') {
        window.Howler.ctx.resume().catch(() => {});
      }
    }
  }

  initHowler() {
    if (typeof window === 'undefined' || typeof window.Howl !== 'function') return;

    // 1. Real animal sound effect (e.g. ./assets/sfx/belalang.mp3)
    if (this.animal.animalSoundUrl) {
      this.sfxHowl = new window.Howl({
        src: [this.animal.animalSoundUrl],
        html5: false,
        preload: false,
        volume: 0.78,
        mute: this.isMuted,
        onloaderror: () => {
          this.sfxMissing = true;
        },
        onplayerror: () => {
          this.sfxHowl?.once('unlock', () => this.sfxHowl?.play());
        },
        onplay: () => {
          this.isPlayingSound = true;
          this.syncAudioButtons();
        },
        onend: () => {
          this.isPlayingSound = Boolean(this.narrationHowl?.playing());
          this.syncAudioButtons();
        },
        onstop: () => {
          this.isPlayingSound = Boolean(this.narrationHowl?.playing());
          this.syncAudioButtons();
        },
        onpause: () => {
          this.isPlayingSound = Boolean(this.narrationHowl?.playing());
          this.syncAudioButtons();
        }
      });
    }

    // 2. Optional recorded human narration (e.g. ./assets/audio/belalang.mp3)
    if (this.animal.narrationAudioUrl) {
      this.narrationHowl = new window.Howl({
        src: [this.animal.narrationAudioUrl],
        html5: true,
        preload: false,
        volume: 1.0,
        mute: this.isMuted,
        onloaderror: () => {
          this.narrationMissing = true;
        },
        onplay: () => {
          this.isPlayingSound = true;
          this.syncAudioButtons();
          if (this.onNarrationStateChange) this.onNarrationStateChange('start', this.animal.id);
        },
        onend: () => {
          this.isPlayingSound = false;
          this.syncAudioButtons();
          if (this.onNarrationStateChange) this.onNarrationStateChange('end', this.animal.id);
        },
        onstop: () => {
          this.isPlayingSound = false;
          this.syncAudioButtons();
          if (this.onNarrationStateChange) this.onNarrationStateChange('end', this.animal.id);
        },
        onpause: () => {
          this.isPlayingSound = false;
          this.syncAudioButtons();
          if (this.onNarrationStateChange) this.onNarrationStateChange('end', this.animal.id);
        }
      });
    }
  }

  initLottie() {
    const cfg = this.animal.lottie;
    const lottieLib = typeof window !== 'undefined' ? window.lottie : null;

    if (!cfg?.src || !this.lottieEl || !lottieLib || typeof lottieLib.loadAnimation !== 'function') {
      this.activateFallback('Menampilkan model interaktif cadangan');
      return;
    }

    if (this.loadingEl) this.loadingEl.classList.remove('hidden');

    try {
      this.lottieInstance = lottieLib.loadAnimation({
        container: this.lottieEl,
        renderer: cfg.renderer || 'svg',
        loop: cfg.loop !== false,
        autoplay: !this.prefersReducedMotion,
        path: cfg.src,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
          progressiveLoad: true
        }
      });

      this.lottieInstance.addEventListener('data_ready', () => {
        if (this.destroyed) return;
        this.lottieReady = true;
        this.usingFallback = false;
        if (this.loadingEl) this.loadingEl.classList.add('hidden');
        if (this.fallbackEl) this.fallbackEl.classList.add('hidden');
        this.lottieEl.classList.remove('hidden');

        // Start in idle segment if defined
        const idleSeg = cfg.segments?.idle;
        if (idleSeg && idleSeg.length === 2 && !this.prefersReducedMotion) {
          this.lottieInstance.playSegments(idleSeg, true);
        }
      });

      this.lottieInstance.addEventListener('data_failed', () => {
        if (this.destroyed) return;
        this.destroyLottie();
        this.activateFallback('File Lottie belum tersedia, beralih ke model interaktif bawaan');
      });

      this.lottieInstance.addEventListener('error', () => {
        if (this.destroyed || this.lottieReady) return;
        this.destroyLottie();
        this.activateFallback('File Lottie gagal dimuat, beralih ke model interaktif bawaan');
      });
    } catch {
      this.destroyLottie();
      this.activateFallback('Gagal memuat Lottie, beralih ke model interaktif bawaan');
    }
  }

  destroyLottie() {
    if (this.lottieInstance) {
      this.lottieInstance.destroy();
      this.lottieInstance = null;
    }
    this.lottieReady = false;
  }

  activateFallback(reasonText = '') {
    this.usingFallback = true;
    this.lottieReady = false;
    if (this.loadingEl) this.loadingEl.classList.add('hidden');
    if (this.lottieEl) this.lottieEl.classList.add('hidden');

    if (this.fallbackEl) {
      this.fallbackEl.innerHTML = createCreatureRig(this.animal.id);
      this.fallbackEl.classList.remove('hidden');
      this.fallbackSvg = this.fallbackEl.querySelector('.rig-svg');

      if (!this.prefersReducedMotion && this.fallbackSvg) {
        choreographer.startIdle(this.animal.id, this.fallbackSvg);
        const triggerBtn = this.container.querySelector('.specimen-btn');
        if (triggerBtn) {
          choreographer.attachPointerTracking(this.animal.id, triggerBtn, this.fallbackSvg);
        }
      }
    }

    if (this.onStatusChange && reasonText) {
      this.onStatusChange(reasonText);
    }
  }

  triggerLottieAction() {
    if (!this.lottieReady || !this.lottieInstance) return;
    const cfg = this.animal.lottie || {};
    const activeSeg = cfg.segments?.active;
    const idleSeg = cfg.segments?.idle;

    if (activeSeg && activeSeg.length === 2) {
      this.lottieInstance.playSegments(activeSeg, true);
      if (idleSeg && idleSeg.length === 2) {
        const onDone = () => {
          this.lottieInstance?.removeEventListener('complete', onDone);
          if (!this.destroyed && this.lottieReady) {
            this.lottieInstance.playSegments(idleSeg, true);
          }
        };
        this.lottieInstance.addEventListener('complete', onDone);
      }
    } else {
      // Replay from start with a lively speed boost
      this.lottieInstance.setSpeed(1.25);
      this.lottieInstance.goToAndPlay(0, true);
      window.setTimeout(() => {
        if (!this.destroyed && this.lottieInstance) {
          this.lottieInstance.setSpeed(1);
        }
      }, 2400);
    }
  }

  trigger() {
    this.unlockAudio();

    // 1. Trigger Lottie animation OR fallback GSAP rig
    if (this.lottieReady) {
      this.triggerLottieAction();
    } else if (!this.prefersReducedMotion && this.fallbackSvg) {
      choreographer.triggerAction(this.animal.id, this.fallbackSvg, () => {
        if (this.statusEl && !this.container.classList.contains('is-speaking')) {
          this.statusEl.textContent = '';
        }
        if (this.playBtn && !this.container.classList.contains('is-speaking')) {
          this.playBtn.classList.remove('is-playing');
        }
      });
    }

    if (this.statusEl) {
      this.statusEl.textContent = this.animal.motionStatus;
    }
    if (this.playBtn) {
      this.playBtn.classList.add('is-playing');
    }

    // 2. Play Howler sound effects synchronously (no restart of narration if already speaking)
    this.playAudio();

    if (this.onAction) this.onAction(this.animal);
  }

  isNarrationPlaying() {
    const howlPlaying = Boolean(this.narrationHowl && this.narrationHowl.playing());
    return howlPlaying || voiceNarrator.isSpeaking(this.animal.id);
  }

  playAudio() {
    if (this.isMuted) {
      if (this.statusEl) {
        this.statusEl.textContent = `${this.animal.motionStatus} (Suara sedang dimatikan)`;
      }
      return;
    }

    const alreadyNarratingSelf = this.isNarrationPlaying();

    // Stop any OTHER animal's audio/voiceover so sounds never collide
    if (this.onBeforePlay) {
      this.onBeforePlay(this.animal.id, alreadyNarratingSelf);
    }

    if (this.sfxHowl && !this.sfxMissing) {
      this.sfxHowl.stop();
      this.sfxHowl.play();
    }

    // Do not restart human narration if this same animal is already speaking
    if (alreadyNarratingSelf) {
      return;
    }

    // Ensure no lingering browser SpeechSynthesis voice overlaps with Howler narration
    voiceNarrator.stop();

    if (this.narrationHowl && !this.narrationMissing) {
      this.narrationHowl.stop();
      this.narrationHowl.play();
      return;
    }

    const result = voiceNarrator.speak(this.animal);
    if (!result.supported && this.statusEl) {
      this.statusEl.textContent =
        'Browser ini belum mendukung suara otomatis. Kamu tetap bisa membaca ceritanya di bawah.';
    }
  }

  /**
   * Stops only this card's Howler sounds without touching another card's SpeechSynthesis.
   */
  stopOwnHowls() {
    if (this.sfxHowl) this.sfxHowl.stop();
    if (this.narrationHowl) this.narrationHowl.stop();
    this.isPlayingSound = false;
    this.syncAudioButtons();
  }

  pauseAudio() {
    if (this.sfxHowl && this.sfxHowl.playing()) this.sfxHowl.pause();
    if (this.narrationHowl && this.narrationHowl.playing()) this.narrationHowl.pause();
    voiceNarrator.stop();
    this.isPlayingSound = false;
    this.syncAudioButtons();
  }

  stopAudio() {
    if (this.sfxHowl) this.sfxHowl.stop();
    if (this.narrationHowl) this.narrationHowl.stop();
    voiceNarrator.stop();
    this.isPlayingSound = false;
    this.syncAudioButtons();
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.sfxHowl) this.sfxHowl.mute(this.isMuted);
    if (this.narrationHowl) this.narrationHowl.mute(this.isMuted);
    if (this.isMuted) this.stopAudio();
  }

  syncAudioButtons() {
    if (this.pauseBtn) this.pauseBtn.disabled = !this.isPlayingSound;
    if (this.stopBtn) this.stopBtn.disabled = !this.isPlayingSound;
  }

  bindEvents() {
    const specimenBtn = this.container.querySelector('.specimen-btn');
    if (specimenBtn) {
      specimenBtn.addEventListener('click', () => this.trigger());
    }
    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => this.trigger());
    }
    if (this.pauseBtn) {
      this.pauseBtn.addEventListener('click', () => this.pauseAudio());
    }
    if (this.stopBtn) {
      this.stopBtn.addEventListener('click', () => this.stopAudio());
    }
  }

  onVisibilityChange(isVisible) {
    if (this.lottieReady && this.lottieInstance) {
      if (isVisible && !this.prefersReducedMotion) this.lottieInstance.play();
      else this.lottieInstance.pause();
      return;
    }
    if (this.fallbackSvg) {
      if (isVisible && !this.prefersReducedMotion) {
        choreographer.startIdle(this.animal.id, this.fallbackSvg);
      } else {
        choreographer.pauseIdle(this.animal.id);
      }
    }
  }

  resize() {
    if (this.lottieReady && this.lottieInstance) {
      this.lottieInstance.resize();
    }
  }

  /**
   * Destroy Lottie animation instance and unload Howler audio buffers.
   */
  destroy() {
    this.destroyed = true;
    this.stopAudio();
    if (this.sfxHowl) {
      this.sfxHowl.unload();
      this.sfxHowl = null;
    }
    if (this.narrationHowl) {
      this.narrationHowl.unload();
      this.narrationHowl = null;
    }
    this.destroyLottie();
  }
}
