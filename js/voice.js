/**
 * HewanKu - Engine narasi suara manusia bahasa Indonesia.
 * 1) Otomatis memutar file rekaman manusia/AI di `assets/audio/<id>.mp3` jika tersedia.
 * 2) Jika file MP3 belum ada, otomatis fallback ke Web Speech API dengan suara
 *    pilihan pengguna (mis. Microsoft Gadis/Ardi Natural di Edge atau suara id-ID lain).
 */

const MUTE_KEY = 'hewanku-voice-muted';
const VOICE_URI_KEY = 'hewanku-voice-uri';

class VoiceNarrator {
  constructor() {
    this.muted = this.readStorage(MUTE_KEY) === 'true';
    this.selectedVoiceURI = this.readStorage(VOICE_URI_KEY) || '';
    this.currentAudio = null;
    this.currentSfx = null;
    this.currentId = null;
    this.voices = [];
    this.missingAudioUrls = new Set();
    this.missingSfxUrls = new Set();
    this.listeners = new Set();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this.loadVoices();
        this.emit({ type: 'voices', voices: this.getSelectableVoices() });
      });
    }
  }

  readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  writeStorage(key, val) {
    try {
      window.localStorage.setItem(key, String(val));
    } catch {
      // Ignore storage restrictions.
    }
  }

  isMuted() {
    return this.muted;
  }

  isSpeaking(animalId = null) {
    if (!this.currentId) return false;
    return animalId ? this.currentId === animalId : true;
  }

  setMuted(next) {
    this.muted = Boolean(next);
    this.writeStorage(MUTE_KEY, this.muted);
    if (this.muted) this.stop();
    this.emit({ type: 'mute', muted: this.muted });
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  getSelectedVoiceURI() {
    return this.selectedVoiceURI;
  }

  setSelectedVoiceURI(uri) {
    this.selectedVoiceURI = uri || '';
    this.writeStorage(VOICE_URI_KEY, this.selectedVoiceURI);
    this.emit({ type: 'voiceSelected', voiceURI: this.selectedVoiceURI });
  }

  loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.voices = window.speechSynthesis.getVoices() || [];
  }

  /**
   * Returns Indonesian/Malay voices first (prioritizing natural neural voices),
   * or all available voices if the OS has no id/ms voice installed.
   */
  getSelectableVoices() {
    if (!this.voices.length) this.loadVoices();
    const isIdMs = (v) => /^(id|ms)/i.test(v.lang || '');
    const idMs = this.voices.filter(isIdMs);
    const list = idMs.length ? idMs : this.voices;

    // Sort natural/neural voices to the top
    return [...list].sort((a, b) => {
      const score = (v) => {
        const name = (v.name || '').toLowerCase();
        if (/natural|gadis|ardi|damayanti/i.test(name)) return 3;
        if (/microsoft/i.test(name)) return 2;
        if (/google/i.test(name)) return 1;
        return 0;
      };
      return score(b) - score(a);
    });
  }

  pickVoice() {
    const candidates = this.getSelectableVoices();
    if (!candidates.length) return null;
    if (this.selectedVoiceURI) {
      const exact = this.voices.find((v) => v.voiceURI === this.selectedVoiceURI);
      if (exact) return exact;
    }
    return candidates[0];
  }

  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  emit(payload) {
    this.listeners.forEach((cb) => cb(payload));
  }

  stopSfx() {
    if (this.currentSfx) {
      this.currentSfx.pause();
      this.currentSfx.currentTime = 0;
      this.currentSfx = null;
    }
  }

  /**
   * Play authentic recorded animal sound effect from `assets/sfx/<id>.mp3`.
   * Intentionally does NOT fall back to random/synthetic oscillator sounds.
   */
  playAnimalSound(animal) {
    if (!animal || this.muted || !animal.animalSoundUrl) return false;
    if (this.missingSfxUrls.has(animal.animalSoundUrl)) return false;

    this.stopSfx();
    try {
      const sfx = new Audio(animal.animalSoundUrl);
      sfx.volume = 0.72;
      this.currentSfx = sfx;

      sfx.addEventListener('ended', () => {
        if (this.currentSfx === sfx) this.currentSfx = null;
      });
      sfx.addEventListener('error', () => {
        this.missingSfxUrls.add(animal.animalSoundUrl);
        if (this.currentSfx === sfx) this.currentSfx = null;
      });

      sfx.play().catch(() => {
        this.missingSfxUrls.add(animal.animalSoundUrl);
        if (this.currentSfx === sfx) this.currentSfx = null;
      });
      return true;
    } catch {
      this.missingSfxUrls.add(animal.animalSoundUrl);
      return false;
    }
  }

  stop() {
    this.stopSfx();
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const prevId = this.currentId;
    this.currentId = null;
    if (prevId) {
      this.emit({ type: 'end', animalId: prevId });
    }
  }

  /**
   * Short sample sentence so users can audition the chosen voice.
   */
  previewSelectedVoice() {
    this.stop();
    if (this.muted) {
      return { supported: true, muted: true };
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return { supported: false, muted: false };
    }

    const utterance = new SpeechSynthesisUtterance(
      'Halo! Selamat datang di HewanKu. Yuk kita kenali hewan-hewan kecil di sekitar kita.'
    );
    const chosen = this.pickVoice();
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    } else {
      utterance.lang = 'id-ID';
    }
    utterance.rate = 0.94;
    utterance.pitch = 1.06;
    window.speechSynthesis.speak(utterance);
    return { supported: true, muted: false, voiceName: chosen?.name || 'Bawaan browser' };
  }

  speak(animal) {
    this.stop();
    if (!animal || this.muted) {
      return { supported: true, usingFallback: false, muted: this.muted, source: 'none' };
    }

    this.currentId = animal.id;

    // 1. Try local recorded human/AI MP3 if not already known missing
    if (animal.narrationAudioUrl && !this.missingAudioUrls.has(animal.narrationAudioUrl)) {
      try {
        const audio = new Audio(animal.narrationAudioUrl);
        this.currentAudio = audio;
        this.emit({
          type: 'start',
          animalId: animal.id,
          text: animal.narrationText,
          source: 'audio'
        });

        audio.addEventListener('ended', () => {
          if (this.currentId === animal.id) {
            this.currentId = null;
            this.currentAudio = null;
            this.emit({ type: 'end', animalId: animal.id });
          }
        });

        audio.addEventListener('error', () => {
          this.missingAudioUrls.add(animal.narrationAudioUrl);
          if (this.currentId === animal.id) {
            this.currentAudio = null;
            this.speakWithSynthesis(animal);
          }
        });

        audio.play().catch(() => {
          this.missingAudioUrls.add(animal.narrationAudioUrl);
          if (this.currentId === animal.id) {
            this.currentAudio = null;
            this.speakWithSynthesis(animal);
          }
        });
        return { supported: true, usingFallback: false, source: 'audio' };
      } catch {
        this.missingAudioUrls.add(animal.narrationAudioUrl);
      }
    }

    return this.speakWithSynthesis(animal);
  }

  speakWithSynthesis(animal) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.currentId = null;
      this.emit({ type: 'unsupported', animalId: animal.id });
      return { supported: false, usingFallback: true, source: 'none' };
    }

    const utterance = new SpeechSynthesisUtterance(animal.narrationText);
    const chosen = this.pickVoice();
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    } else {
      utterance.lang = 'id-ID';
    }

    utterance.rate = 0.94;
    utterance.pitch = 1.06;
    utterance.volume = 1;

    utterance.onstart = () => {
      if (this.currentId === animal.id) {
        this.emit({
          type: 'start',
          animalId: animal.id,
          text: animal.narrationText,
          source: 'speech',
          voiceName: chosen?.name || 'Bawaan browser'
        });
      }
    };

    utterance.onend = () => {
      if (this.currentId === animal.id) {
        this.currentId = null;
        this.emit({ type: 'end', animalId: animal.id });
      }
    };

    utterance.onerror = () => {
      if (this.currentId === animal.id) {
        this.currentId = null;
        this.emit({ type: 'end', animalId: animal.id });
      }
    };

    window.speechSynthesis.speak(utterance);
    this.emit({
      type: 'start',
      animalId: animal.id,
      text: animal.narrationText,
      source: 'speech',
      voiceName: chosen?.name || 'Bawaan browser'
    });
    return { supported: true, usingFallback: !chosen, source: 'speech' };
  }
}

export const voiceNarrator = new VoiceNarrator();
