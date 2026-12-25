/**
 * HewanKu - GSAP Biological Motion Choreography Engine
 * Setiap hewan memiliki tingkah laku unik sesuai dunia nyata (durasi ~5-6 detik),
 * tidak sekadar semuanya keluar layar:
 * - Belalang : menggesek kaki ke sayap (berbunyi) -> lompat kanan -> lompat kiri -> kembali
 * - Capung   : melayang diam -> menukik -> terbang melesat keluar layar -> kembali menukik lembut
 * - Semut    : jalan zig-zag mencari jejak -> mengatup rahang -> berputar memanggil koloni -> kembali
 * - Lebah    : menari angka delapan -> posisi menyengat (menukik tajam) -> berputar cepat -> kembali
 * - Katak    : menggembungkan kantung suara -> melompat-lompat (kanan, kiri, tinggi) -> berkedip
 */

function q(root, part) {
  return root.querySelector(`[data-part="${part}"]`);
}

function getGsap() {
  return typeof window !== 'undefined' && window.gsap ? window.gsap : null;
}

export class CreatureChoreographer {
  constructor() {
    this.idleTimelines = new Map();
    this.activeTimelines = new Map();
    this.pointerBindings = new WeakSet();
  }

  /**
   * Subtle silky 60fps pointer/touch gaze & lean tracking using gsap.quickTo
   * so every animal feels alive and notices when kids move near it.
   */
  attachPointerTracking(animalId, triggerEl, svgEl) {
    const gsap = getGsap();
    if (!gsap || !triggerEl || !svgEl || this.pointerBindings.has(triggerEl)) return;
    this.pointerBindings.add(triggerEl);

    const actor = q(svgEl, 'actor');
    const head = q(svgEl, 'head');
    if (!actor) return;

    const actorX = gsap.quickTo(actor, 'x', { duration: 0.45, ease: 'power3.out' });
    const actorY = gsap.quickTo(actor, 'y', { duration: 0.45, ease: 'power3.out' });
    const headRot = head ? gsap.quickTo(head, 'rotation', { duration: 0.35, ease: 'power2.out' }) : null;

    triggerEl.addEventListener('pointermove', (e) => {
      if (this.activeTimelines.has(animalId)) return;
      const rect = triggerEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      actorX(nx * 14);
      actorY(ny * 10);
      if (headRot) headRot(nx * 12);
    });

    triggerEl.addEventListener('pointerleave', () => {
      if (this.activeTimelines.has(animalId)) return;
      actorX(0);
      actorY(0);
      if (headRot) headRot(0);
    });
  }

  startIdle(animalId, svgEl) {
    const gsap = getGsap();
    if (!gsap || !svgEl) return;

    if (this.idleTimelines.has(animalId)) {
      this.idleTimelines.get(animalId).play();
      return;
    }

    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    if (animalId === 'belalang') {
      const abd = q(svgEl, 'abdomen');
      const antL = q(svgEl, 'ant-l');
      const antR = q(svgEl, 'ant-r');
      const head = q(svgEl, 'head');
      if (abd) tl.to(abd, { scaleX: 1.03, scaleY: 1.05, transformOrigin: 'center center', duration: 1.4, ease: 'sine.inOut' }, 0);
      if (head) tl.to(head, { rotation: 3, transformOrigin: 'left center', duration: 1.8, ease: 'sine.inOut' }, 0);
      if (antL) tl.to(antL, { rotation: -8, transformOrigin: 'left bottom', duration: 0.9, ease: 'sine.inOut', repeat: 1, yoyo: true }, 0);
      if (antR) tl.to(antR, { rotation: 9, transformOrigin: 'left top', duration: 1.1, ease: 'sine.inOut', repeat: 1, yoyo: true }, 0.2);
    } else if (animalId === 'capung') {
      const actor = q(svgEl, 'actor');
      const shadow = q(svgEl, 'shadow');
      const wfl = q(svgEl, 'wing-fl');
      const wfr = q(svgEl, 'wing-fr');
      const wbl = q(svgEl, 'wing-bl');
      const wbr = q(svgEl, 'wing-br');
      if (actor) tl.to(actor, { y: -12, x: 5, rotation: 2.5, transformOrigin: 'center center', duration: 1.6, ease: 'sine.inOut' }, 0);
      if (shadow) tl.to(shadow, { scale: 0.92, opacity: 0.72, transformOrigin: 'center center', duration: 1.6, ease: 'sine.inOut' }, 0);
      [wfl, wbl].forEach((w, i) => {
        if (w) tl.to(w, { scaleY: 0.62, transformOrigin: 'bottom center', duration: 0.065, repeat: 24, yoyo: true, ease: 'none' }, i * 0.03);
      });
      [wfr, wbr].forEach((w, i) => {
        if (w) tl.to(w, { scaleY: 0.62, transformOrigin: 'top center', duration: 0.065, repeat: 24, yoyo: true, ease: 'none' }, i * 0.03);
      });
    } else if (animalId === 'semut') {
      const tripodA = [q(svgEl, 'leg-fl'), q(svgEl, 'leg-mr'), q(svgEl, 'leg-bl')].filter(Boolean);
      const tripodB = [q(svgEl, 'leg-fr'), q(svgEl, 'leg-ml'), q(svgEl, 'leg-br')].filter(Boolean);
      const antL = q(svgEl, 'ant-l');
      const antR = q(svgEl, 'ant-r');
      const actor = q(svgEl, 'actor');
      if (actor) tl.to(actor, { x: 4, y: -3, duration: 1.4, ease: 'sine.inOut' }, 0);
      if (tripodA.length) tl.to(tripodA, { rotation: 8, transformOrigin: 'left center', duration: 0.24, repeat: 6, yoyo: true, ease: 'sine.inOut' }, 0);
      if (tripodB.length) tl.to(tripodB, { rotation: -8, transformOrigin: 'left center', duration: 0.24, repeat: 6, yoyo: true, ease: 'sine.inOut' }, 0.12);
      if (antL) tl.to(antL, { rotation: -12, transformOrigin: 'left bottom', duration: 0.45, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 0);
      if (antR) tl.to(antR, { rotation: 12, transformOrigin: 'left top', duration: 0.5, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 0.15);
    } else if (animalId === 'lebah') {
      const actor = q(svgEl, 'actor');
      const wfl = q(svgEl, 'wing-fl');
      const wfr = q(svgEl, 'wing-fr');
      const wbl = q(svgEl, 'wing-bl');
      const wbr = q(svgEl, 'wing-br');
      if (actor) {
        tl.to(actor, { x: 10, y: -10, rotation: 4, transformOrigin: 'center center', duration: 1.1, ease: 'sine.inOut' }, 0);
        tl.to(actor, { x: -10, y: -4, rotation: -4, transformOrigin: 'center center', duration: 1.1, ease: 'sine.inOut' }, 1.1);
      }
      [wfl, wbl].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.35, transformOrigin: 'bottom center', duration: 0.045, repeat: 44, yoyo: true, ease: 'none' }, 0);
      });
      [wfr, wbr].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.35, transformOrigin: 'top center', duration: 0.045, repeat: 44, yoyo: true, ease: 'none' }, 0);
      });
    } else if (animalId === 'katak') {
      const sac = q(svgEl, 'vocal-sac');
      const abd = q(svgEl, 'abdomen');
      const eyeL = q(svgEl, 'eye-l');
      const eyeR = q(svgEl, 'eye-r');
      if (sac) tl.to(sac, { scale: 1.28, opacity: 0.65, transformOrigin: 'center center', duration: 1.1, ease: 'sine.inOut' }, 0);
      if (abd) tl.to(abd, { scaleX: 1.04, scaleY: 1.03, transformOrigin: 'center center', duration: 1.1, ease: 'sine.inOut' }, 0);
      if (eyeL && eyeR) {
        tl.to([eyeL, eyeR], { scaleY: 0.15, transformOrigin: 'center center', duration: 0.08, yoyo: true, repeat: 1 }, 1.8);
      }
    } else if (animalId === 'kunang') {
      const actor = q(svgEl, 'actor');
      const aura = q(svgEl, 'lantern-aura');
      const lantern = q(svgEl, 'lantern');
      if (actor) tl.to(actor, { y: -10, rotation: 3, transformOrigin: 'center center', duration: 1.6, ease: 'sine.inOut' }, 0);
      if (aura) tl.to(aura, { scale: 1.35, opacity: 0.65, transformOrigin: 'center center', duration: 1.4, ease: 'sine.inOut' }, 0);
      if (lantern) tl.to(lantern, { opacity: 1, duration: 1.4, ease: 'sine.inOut' }, 0);
    } else if (animalId === 'cacing') {
      for (let i = 1; i <= 10; i += 1) {
        const seg = q(svgEl, `seg-${i}`);
        if (seg) tl.to(seg, { y: i % 2 === 0 ? -8 : 8, duration: 0.85, ease: 'sine.inOut' }, i * 0.09);
      }
    } else if (animalId === 'kaki-seribu') {
      for (let i = 0; i < 11; i += 1) {
        const leg = q(svgEl, `mleg-${i}`);
        if (leg) tl.to(leg, { rotation: 14, transformOrigin: 'center center', duration: 0.28, repeat: 5, yoyo: true, ease: 'sine.inOut' }, i * 0.06);
      }
    } else if (animalId === 'kepik') {
      const actor = q(svgEl, 'actor');
      if (actor) tl.to(actor, { x: 6, rotation: 4, duration: 1.7, ease: 'sine.inOut' }, 0);
    } else if (animalId === 'kupu-kupu') {
      const wl = q(svgEl, 'wing-l');
      const wr = q(svgEl, 'wing-r');
      const actor = q(svgEl, 'actor');
      if (wl) tl.to(wl, { scaleX: 0.38, transformOrigin: 'right center', duration: 0.65, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 0);
      if (wr) tl.to(wr, { scaleX: 0.38, transformOrigin: 'left center', duration: 0.65, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 0);
      if (actor) tl.to(actor, { y: -14, duration: 1.3, ease: 'sine.inOut' }, 0);
    }

    this.idleTimelines.set(animalId, tl);
  }

  pauseIdle(animalId) {
    const tl = this.idleTimelines.get(animalId);
    if (tl) tl.pause();
  }

  triggerAction(animalId, svgEl, onComplete) {
    const gsap = getGsap();
    if (!gsap || !svgEl) {
      if (onComplete) onComplete();
      return;
    }

    if (this.activeTimelines.has(animalId)) {
      this.activeTimelines.get(animalId).kill();
      this.activeTimelines.delete(animalId);
    }

    this.pauseIdle(animalId);

    const actor = q(svgEl, 'actor');
    const shadow = q(svgEl, 'shadow');

    // Reset base transforms smoothly before running the new sequence
    gsap.set([actor, shadow], { opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        this.activeTimelines.delete(animalId);
        this.startIdle(animalId, svgEl);
        if (onComplete) onComplete();
      }
    });

    if (animalId === 'belalang') {
      // Tingkah laku: menggesek kaki ke sayap (menyanyi), melompat kanan, melompat kiri, lihat sekitar, pulang (~5.6s)
      const legL = q(svgEl, 'hind-leg-l');
      const legR = q(svgEl, 'hind-leg-r');
      const tibL = q(svgEl, 'hind-tibia-l');
      const tibR = q(svgEl, 'hind-tibia-r');
      const wingL = q(svgEl, 'wing-l');
      const wingR = q(svgEl, 'wing-r');
      const head = q(svgEl, 'head');
      const antL = q(svgEl, 'ant-l');
      const antR = q(svgEl, 'ant-r');

      // 1. Gesek kaki ke sayap (stridulasi)
      if (legL && legR) {
        tl.to(legL, { rotation: -16, transformOrigin: 'right bottom', duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0);
        tl.to(legR, { rotation: 16, transformOrigin: 'right top', duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.04);
      }
      if (wingL && wingR) {
        tl.to(wingL, { rotation: -8, transformOrigin: 'right center', duration: 0.1, yoyo: true, repeat: 6 }, 0);
        tl.to(wingR, { rotation: 8, transformOrigin: 'right center', duration: 0.1, yoyo: true, repeat: 6 }, 0);
      }

      // 2. Jongkok lalu lompat melengkung ke kanan
      tl.to(actor, { y: 18, scaleX: 1.06, scaleY: 0.9, duration: 0.25, ease: 'power2.out' }, 0.95);
      tl.to(actor, { x: 92, y: -96, rotation: 14, scaleX: 0.96, scaleY: 1.05, duration: 0.42, ease: 'power2.out' }, 1.2);
      tl.to(shadow, { x: 92, y: 10, scale: 0.65, opacity: 0.5, duration: 0.42, ease: 'power2.out' }, 1.2);
      if (tibL && tibR) {
        tl.to(tibL, { rotation: -58, transformOrigin: 'left bottom', duration: 0.22 }, 1.2);
        tl.to(tibR, { rotation: 58, transformOrigin: 'left top', duration: 0.22 }, 1.2);
      }
      tl.to(actor, { x: 112, y: 10, rotation: 6, scaleX: 1.05, scaleY: 0.93, duration: 0.34, ease: 'power2.in' }, 1.62);
      tl.to(shadow, { x: 112, y: 0, scale: 1, opacity: 1, duration: 0.34, ease: 'power2.in' }, 1.62);
      if (tibL && tibR) tl.to([tibL, tibR], { rotation: 0, duration: 0.25 }, 1.72);
      tl.to(actor, { y: 0, scaleX: 1, scaleY: 1, duration: 0.22, ease: 'back.out(2)' }, 1.96);

      // 3. Menoleh kiri-kanan & menggerakkan antena
      if (head) {
        tl.to(head, { rotation: -12, transformOrigin: 'left center', duration: 0.28 }, 2.25);
        tl.to(head, { rotation: 10, transformOrigin: 'left center', duration: 0.32 }, 2.55);
        tl.to(head, { rotation: 0, transformOrigin: 'left center', duration: 0.24 }, 2.87);
      }
      if (antL && antR) {
        tl.to([antL, antR], { rotation: -14, duration: 0.16, yoyo: true, repeat: 3 }, 2.25);
      }

      // 4. Lompat jauh melengkung ke kiri
      tl.to(actor, { y: 20, scaleX: 1.06, scaleY: 0.88, duration: 0.22 }, 3.12);
      tl.to(actor, { x: -86, y: -118, rotation: -18, duration: 0.48, ease: 'power2.out' }, 3.34);
      tl.to(shadow, { x: -86, scale: 0.55, opacity: 0.4, duration: 0.48, ease: 'power2.out' }, 3.34);
      if (wingL && wingR) {
        tl.to(wingL, { rotation: -22, transformOrigin: 'right center', duration: 0.28 }, 3.36);
        tl.to(wingR, { rotation: 22, transformOrigin: 'right center', duration: 0.28 }, 3.36);
      }
      tl.to(actor, { x: -104, y: 12, rotation: -6, scaleX: 1.05, scaleY: 0.92, duration: 0.38, ease: 'power2.in' }, 3.82);
      tl.to(shadow, { x: -104, scale: 1, opacity: 1, duration: 0.38, ease: 'power2.in' }, 3.82);
      if (wingL && wingR) tl.to([wingL, wingR], { rotation: 0, duration: 0.28 }, 3.95);
      tl.to(actor, { y: 0, scaleX: 1, scaleY: 1, duration: 0.24, ease: 'elastic.out(1, 0.5)' }, 4.2);

      // 5. Satu lompatan ringan kembali ke tengah
      tl.to(actor, { x: -30, y: -74, rotation: 8, duration: 0.36, ease: 'power2.out' }, 4.6);
      tl.to(shadow, { x: -30, scale: 0.72, opacity: 0.6, duration: 0.36 }, 4.6);
      tl.to(actor, { x: 0, y: 8, rotation: 0, duration: 0.32, ease: 'power2.in' }, 4.96);
      tl.to(shadow, { x: 0, scale: 1, opacity: 1, duration: 0.32 }, 4.96);
      tl.to(actor, { y: 0, duration: 0.28, ease: 'elastic.out(1, 0.55)' }, 5.28);
    } else if (animalId === 'capung') {
      // Tingkah laku: helikopter alam -> melayang diam -> mundur -> lesat keluar layar -> terbang masuk lagi (~5.4s)
      const wfl = q(svgEl, 'wing-fl');
      const wfr = q(svgEl, 'wing-fr');
      const wbl = q(svgEl, 'wing-bl');
      const wbr = q(svgEl, 'wing-br');
      const abd = q(svgEl, 'abdomen');

      // Kepakan cepat sepanjang aksi
      [wfl, wbl].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.2, transformOrigin: 'bottom center', duration: 0.032, repeat: 150, yoyo: true, ease: 'none' }, 0);
      });
      [wfr, wbr].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.2, transformOrigin: 'top center', duration: 0.032, repeat: 150, yoyo: true, ease: 'none' }, 0);
      });

      // 1. Naik melayang diam di udara
      tl.to(actor, { y: -48, rotation: 4, duration: 0.65, ease: 'power2.out' }, 0);
      tl.to(shadow, { scale: 0.74, opacity: 0.55, duration: 0.65 }, 0);

      // 2. Mundur sedikit seperti helikopter & berbelok
      tl.to(actor, { x: -58, y: -32, rotation: -14, duration: 0.62, ease: 'sine.inOut' }, 0.75);
      tl.to(shadow, { x: -58, scale: 0.8, duration: 0.62 }, 0.75);
      if (abd) tl.to(abd, { rotation: -8, transformOrigin: 'right center', duration: 0.4 }, 0.75);

      // 3. Berhenti sejenak mengintai mangsa
      tl.to(actor, { x: -54, y: -38, rotation: -12, duration: 0.48, ease: 'sine.inOut' }, 1.4);

      // 4. Melesat keluar layar kanan atas
      tl.to(actor, { x: 560, y: -410, rotation: 26, scale: 0.7, opacity: 0, duration: 0.88, ease: 'power2.in' }, 1.9);
      tl.to(shadow, { x: 240, y: -160, scale: 0.3, opacity: 0, duration: 0.78, ease: 'power2.in' }, 1.9);

      // 5. Terbang masuk lagi dari kiri atas, meluncur memutar di panggung
      tl.set(actor, { x: -520, y: -220, rotation: 16, scale: 0.78, opacity: 0 }, 3.05);
      tl.set(shadow, { x: -180, y: -60, scale: 0.45, opacity: 0 }, 3.05);
      tl.to(actor, { x: 96, y: -60, rotation: 8, scale: 1.02, opacity: 1, duration: 0.92, ease: 'power2.out' }, 3.08);
      tl.to(shadow, { x: 96, y: 0, scale: 0.78, opacity: 0.62, duration: 0.92 }, 3.08);

      // 6. Kembali tenang ke posisi tengah
      tl.to(actor, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.1, ease: 'power3.out' }, 4.05);
      tl.to(shadow, { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out' }, 4.05);
      if (abd) tl.to(abd, { rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.55)' }, 4.3);
    } else if (animalId === 'semut') {
      // Tingkah laku: jalan zig-zag mencari jejak -> mengatup rahang -> berputar memanggil teman -> pulang (~5.6s)
      const tripodA = [q(svgEl, 'leg-fl'), q(svgEl, 'leg-mr'), q(svgEl, 'leg-bl')].filter(Boolean);
      const tripodB = [q(svgEl, 'leg-fr'), q(svgEl, 'leg-ml'), q(svgEl, 'leg-br')].filter(Boolean);
      const mandL = q(svgEl, 'mand-l');
      const mandR = q(svgEl, 'mand-r');
      const antL = q(svgEl, 'ant-l');
      const antR = q(svgEl, 'ant-r');

      if (tripodA.length) tl.to(tripodA, { rotation: 22, transformOrigin: 'left center', duration: 0.08, repeat: 62, yoyo: true, ease: 'none' }, 0);
      if (tripodB.length) tl.to(tripodB, { rotation: -22, transformOrigin: 'left center', duration: 0.08, repeat: 62, yoyo: true, ease: 'none' }, 0.04);
      if (antL && antR) {
        tl.to(antL, { rotation: -20, transformOrigin: 'left bottom', duration: 0.22, repeat: 20, yoyo: true }, 0);
        tl.to(antR, { rotation: 20, transformOrigin: 'left top', duration: 0.22, repeat: 20, yoyo: true }, 0.11);
      }

      // 1. Jalan zig-zag mengendus tanah
      tl.to(actor, { x: 88, y: -38, rotation: 16, duration: 0.8, ease: 'sine.inOut' }, 0);
      tl.to(shadow, { x: 88, y: -38, duration: 0.8, ease: 'sine.inOut' }, 0);
      tl.to(actor, { x: 32, y: 42, rotation: 112, duration: 0.85, ease: 'sine.inOut' }, 0.82);
      tl.to(shadow, { x: 32, y: 42, duration: 0.85, ease: 'sine.inOut' }, 0.82);
      tl.to(actor, { x: -78, y: 12, rotation: 196, duration: 0.88, ease: 'sine.inOut' }, 1.68);
      tl.to(shadow, { x: -78, y: 12, duration: 0.88, ease: 'sine.inOut' }, 1.68);

      // 2. Berhenti sebentar, mengatup-ngatup rahang (menemukan makanan!)
      if (mandL && mandR) {
        tl.to(mandL, { rotation: -26, transformOrigin: 'left bottom', duration: 0.12, yoyo: true, repeat: 5 }, 2.55);
        tl.to(mandR, { rotation: 26, transformOrigin: 'left top', duration: 0.12, yoyo: true, repeat: 5 }, 2.55);
      }
      tl.to(actor, { rotation: 215, duration: 0.35, ease: 'power1.inOut' }, 2.6);
      tl.to(actor, { rotation: 185, duration: 0.35, ease: 'power1.inOut' }, 2.95);

      // 3. Berputar cepat memanggil teman koloni
      tl.to(actor, { x: -24, y: -62, rotation: 280, duration: 0.9, ease: 'sine.inOut' }, 3.35);
      tl.to(shadow, { x: -24, y: -62, duration: 0.9, ease: 'sine.inOut' }, 3.35);
      tl.to(actor, { x: 52, y: -22, rotation: 345, duration: 0.65, ease: 'sine.inOut' }, 4.25);
      tl.to(shadow, { x: 52, y: -22, duration: 0.65, ease: 'sine.inOut' }, 4.25);

      // 4. Kembali rapi ke tengah
      tl.to(actor, { x: 0, y: 0, rotation: 360, duration: 0.72, ease: 'power2.out' }, 4.9);
      tl.to(shadow, { x: 0, y: 0, duration: 0.72, ease: 'power2.out' }, 4.9);
      tl.set(actor, { rotation: 0 });
    } else if (animalId === 'lebah') {
      // Tingkah laku: menari angka 8 (waggle dance) -> gerakan menyengat/menukik tajam 2x -> terbang memutar -> pulang (~5.8s)
      const wfl = q(svgEl, 'wing-fl');
      const wfr = q(svgEl, 'wing-fr');
      const wbl = q(svgEl, 'wing-bl');
      const wbr = q(svgEl, 'wing-br');
      const abd = q(svgEl, 'abdomen');

      [wfl, wbl].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.16, transformOrigin: 'bottom center', duration: 0.028, repeat: 185, yoyo: true, ease: 'none' }, 0);
      });
      [wfr, wbr].forEach((w) => {
        if (w) tl.to(w, { scaleY: 0.16, transformOrigin: 'top center', duration: 0.028, repeat: 185, yoyo: true, ease: 'none' }, 0);
      });

      // 1. Tarian angka delapan (waggle dance)
      tl.to(actor, { x: -58, y: -32, rotation: -22, duration: 0.45, ease: 'sine.inOut' }, 0);
      tl.to(actor, { x: -16, y: 34, rotation: 38, duration: 0.46, ease: 'sine.inOut' }, 0.45);
      tl.to(actor, { x: 58, y: -28, rotation: 22, duration: 0.48, ease: 'sine.inOut' }, 0.91);
      tl.to(actor, { x: 14, y: 28, rotation: -36, duration: 0.46, ease: 'sine.inOut' }, 1.39);
      tl.to(actor, { x: 0, y: -12, rotation: 0, duration: 0.36, ease: 'sine.inOut' }, 1.85);
      if (abd) tl.to(abd, { rotation: 8, transformOrigin: 'right center', duration: 0.09, yoyo: true, repeat: 14 }, 0.2);

      // 2. Posisi siaga & gerakan menukik menyengat 2x (melengkungkan perut)
      tl.to(actor, { y: -76, rotation: -18, scale: 1.05, duration: 0.34, ease: 'power2.out' }, 2.28);
      if (abd) tl.to(abd, { rotation: -24, transformOrigin: 'right center', duration: 0.2 }, 2.42);
      tl.to(actor, { x: 48, y: 42, rotation: 48, scale: 1.08, duration: 0.22, ease: 'power3.in' }, 2.66);
      tl.to(shadow, { x: 48, y: 12, scale: 1.15, opacity: 0.85, duration: 0.22 }, 2.66);

      tl.to(actor, { x: -18, y: -56, rotation: -16, scale: 1.02, duration: 0.38, ease: 'power2.out' }, 2.94);
      tl.to(actor, { x: -56, y: 34, rotation: -52, scale: 1.06, duration: 0.24, ease: 'power3.in' }, 3.36);
      tl.to(shadow, { x: -56, y: 8, scale: 1.12, duration: 0.24 }, 3.36);
      if (abd) tl.to(abd, { rotation: 0, duration: 0.35 }, 3.65);

      // 3. Terbang memutar lebar penuh semangat
      tl.to(actor, { x: -110, y: -72, rotation: 20, scale: 0.94, duration: 0.56, ease: 'sine.inOut' }, 3.68);
      tl.to(shadow, { x: -110, y: -20, scale: 0.65, opacity: 0.45, duration: 0.56 }, 3.68);
      tl.to(actor, { x: 102, y: -58, rotation: 92, duration: 0.66, ease: 'sine.inOut' }, 4.24);
      tl.to(shadow, { x: 102, y: -10, scale: 0.68, opacity: 0.48, duration: 0.66 }, 4.24);

      // 4. Mendarat kembali melayang tenang di tengah
      tl.to(actor, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.88, ease: 'power3.out' }, 4.9);
      tl.to(shadow, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.88, ease: 'power3.out' }, 4.9);
    } else if (animalId === 'katak') {
      // Tingkah laku: menggembungkan kantung suara (koak) -> melompat-lompat kanan, kiri, tinggi -> berkedip (~5.8s)
      const legL = q(svgEl, 'hind-leg-l');
      const legR = q(svgEl, 'hind-leg-r');
      const sac = q(svgEl, 'vocal-sac');
      const eyeL = q(svgEl, 'eye-l');
      const eyeR = q(svgEl, 'eye-r');

      // 1. Koak! Menggembungkan kantung suara dua kali
      if (sac) {
        tl.to(sac, { scale: 1.55, opacity: 0.92, transformOrigin: 'center center', duration: 0.28, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0);
      }

      // 2. Lompatan 1 (kecil ceria ke kanan)
      tl.to(actor, { y: 18, scaleX: 1.1, scaleY: 0.86, duration: 0.2, ease: 'power2.out' }, 1.05);
      tl.to(actor, { x: 76, y: -92, scaleX: 0.92, scaleY: 1.1, duration: 0.36, ease: 'power2.out' }, 1.25);
      tl.to(shadow, { x: 76, scale: 0.62, opacity: 0.45, duration: 0.36 }, 1.25);
      if (legL && legR) {
        tl.to(legL, { rotation: -36, y: 18, transformOrigin: 'right top', duration: 0.22 }, 1.25);
        tl.to(legR, { rotation: 36, y: 18, transformOrigin: 'left top', duration: 0.22 }, 1.25);
      }
      tl.to(actor, { x: 96, y: 10, scaleX: 1.08, scaleY: 0.9, duration: 0.3, ease: 'power2.in' }, 1.61);
      tl.to(shadow, { x: 96, scale: 1, opacity: 1, duration: 0.3, ease: 'power2.in' }, 1.61);
      if (legL && legR) tl.to([legL, legR], { rotation: 0, y: 0, duration: 0.22 }, 1.72);
      tl.to(actor, { y: 0, scaleX: 1, scaleY: 1, duration: 0.22, ease: 'back.out(2)' }, 1.91);

      // 3. Lompatan 2 (ke kiri)
      tl.to(actor, { y: 20, scaleX: 1.1, scaleY: 0.85, duration: 0.2 }, 2.28);
      tl.to(actor, { x: -72, y: -116, scaleX: 0.9, scaleY: 1.12, duration: 0.42, ease: 'power2.out' }, 2.48);
      tl.to(shadow, { x: -72, scale: 0.56, opacity: 0.38, duration: 0.42 }, 2.48);
      if (legL && legR) {
        tl.to(legL, { rotation: -42, y: 22, transformOrigin: 'right top', duration: 0.26 }, 2.48);
        tl.to(legR, { rotation: 42, y: 22, transformOrigin: 'left top', duration: 0.26 }, 2.48);
      }
      tl.to(actor, { x: -92, y: 12, scaleX: 1.09, scaleY: 0.89, duration: 0.34, ease: 'power2.in' }, 2.9);
      tl.to(shadow, { x: -92, scale: 1, opacity: 1, duration: 0.34, ease: 'power2.in' }, 2.9);
      if (legL && legR) tl.to([legL, legR], { rotation: 0, y: 0, duration: 0.24 }, 3.04);
      tl.to(actor, { y: 0, scaleX: 1, scaleY: 1, duration: 0.22, ease: 'back.out(2)' }, 3.24);

      // 4. Lompatan 3 (besar ke atas lalu kembali ke tengah)
      tl.to(actor, { y: 24, scaleX: 1.12, scaleY: 0.84, duration: 0.22 }, 3.6);
      tl.to(actor, { x: 0, y: -168, scaleX: 0.88, scaleY: 1.18, duration: 0.52, ease: 'power2.out' }, 3.82);
      tl.to(shadow, { x: 0, scale: 0.42, opacity: 0.28, duration: 0.52 }, 3.82);
      if (legL && legR) {
        tl.to(legL, { rotation: -50, y: 28, transformOrigin: 'right top', duration: 0.32 }, 3.82);
        tl.to(legR, { rotation: 50, y: 28, transformOrigin: 'left top', duration: 0.32 }, 3.82);
      }
      tl.to(actor, { x: 0, y: 14, scaleX: 1.1, scaleY: 0.88, duration: 0.42, ease: 'power2.in' }, 4.34);
      tl.to(shadow, { x: 0, scale: 1, opacity: 1, duration: 0.42, ease: 'power2.in' }, 4.34);
      if (legL && legR) tl.to([legL, legR], { rotation: 0, y: 0, duration: 0.28, ease: 'back.out(1.8)' }, 4.52);
      tl.to(actor, { y: 0, scaleX: 1, scaleY: 1, duration: 0.32, ease: 'elastic.out(1, 0.48)' }, 4.76);

      // 5. Kedipan mata & kantung suara kecil di akhir
      if (eyeL && eyeR) {
        tl.to([eyeL, eyeR], { scaleY: 0.14, transformOrigin: 'center center', duration: 0.09, yoyo: true, repeat: 3 }, 5.15);
      }
      if (sac) {
        tl.to(sac, { scale: 1.38, opacity: 0.78, duration: 0.26, yoyo: true, repeat: 1 }, 5.18);
      }
    } else if (animalId === 'kunang') {
      // Tingkah laku spesial: LAYAR MENJADI GELAP, lampu kunang-kunang menyala terang, melayang di malam, lalu terang kembali (~6.0s)
      const nightOverlay = document.getElementById('nightOverlay');
      const chapterEl = svgEl.closest('.animal-chapter');
      const aura = q(svgEl, 'lantern-aura');
      const lantern = q(svgEl, 'lantern');
      const core = q(svgEl, 'lantern-core');
      const elL = q(svgEl, 'elytra-l');
      const elR = q(svgEl, 'elytra-r');
      const wbl = q(svgEl, 'wing-bl');
      const wbr = q(svgEl, 'wing-br');

      if (chapterEl) chapterEl.classList.add('is-night-spotlight');
      if (nightOverlay) {
        tl.to(nightOverlay, { opacity: 0.88, duration: 0.7, ease: 'power2.out' }, 0);
        tl.to(nightOverlay, { opacity: 0, duration: 0.9, ease: 'power2.inOut', onComplete: () => {
          if (chapterEl) chapterEl.classList.remove('is-night-spotlight');
        } }, 4.9);
      }

      // Open outer shell & flutter wings
      if (elL) tl.to(elL, { rotation: -28, transformOrigin: 'right center', duration: 0.35 }, 0.3);
      if (elR) tl.to(elR, { rotation: 28, transformOrigin: 'right center', duration: 0.35 }, 0.3);
      [wbl, wbr].forEach((w, idx) => {
        if (w) tl.to(w, { scaleY: 0.3, transformOrigin: idx === 0 ? 'bottom center' : 'top center', duration: 0.05, repeat: 88, yoyo: true, ease: 'none' }, 0.35);
      });

      // Dramatic glowing lantern pulses in the dark!
      if (aura) {
        tl.to(aura, { scale: 2.35, opacity: 1, transformOrigin: 'center center', duration: 0.65, ease: 'power2.out' }, 0.5);
        tl.to(aura, { scale: 1.5, opacity: 0.55, duration: 0.45, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 1.2);
        tl.to(aura, { scale: 1, opacity: 0.28, duration: 0.8 }, 4.9);
      }
      if (lantern) {
        tl.to(lantern, { fill: '#fef08a', opacity: 1, duration: 0.5 }, 0.5);
        tl.to(lantern, { fill: '#fde047', opacity: 0.88, duration: 0.8 }, 4.9);
      }
      if (core) {
        tl.to(core, { scale: 1.4, transformOrigin: 'center center', duration: 0.4, yoyo: true, repeat: 6 }, 0.6);
      }

      // Graceful glowing flight path across the night sky
      tl.to(actor, { x: -74, y: -48, rotation: -12, duration: 1.0, ease: 'sine.inOut' }, 0.6);
      tl.to(actor, { x: 86, y: -74, rotation: 16, duration: 1.2, ease: 'sine.inOut' }, 1.6);
      tl.to(actor, { x: 42, y: 26, rotation: 8, duration: 1.1, ease: 'sine.inOut' }, 2.8);
      tl.to(actor, { x: 0, y: 0, rotation: 0, duration: 1.1, ease: 'power3.out' }, 3.9);
      if (elL) tl.to(elL, { rotation: 0, duration: 0.45 }, 4.65);
      if (elR) tl.to(elR, { rotation: 0, duration: 0.45 }, 4.65);
    } else if (animalId === 'cacing') {
      // Tingkah laku: menggeliat peristaltik maju, melengkung S-curve tinggi, mundur & rileks (~5.6s)
      for (let i = 1; i <= 10; i += 1) {
        const seg = q(svgEl, `seg-${i}`);
        if (!seg) continue;
        tl.to(seg, { y: i % 2 === 0 ? -24 : 20, x: i < 6 ? 12 : -8, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 5 }, i * 0.08);
      }
      tl.to(actor, { x: 56, y: -18, rotation: 8, duration: 1.4, ease: 'sine.inOut' }, 0.2);
      tl.to(shadow, { x: 56, duration: 1.4, ease: 'sine.inOut' }, 0.2);
      tl.to(actor, { x: -48, y: 22, rotation: -10, duration: 1.6, ease: 'sine.inOut' }, 1.8);
      tl.to(shadow, { x: -48, duration: 1.6, ease: 'sine.inOut' }, 1.8);
      tl.to(actor, { x: 24, y: -12, rotation: 5, duration: 1.1, ease: 'sine.inOut' }, 3.5);
      tl.to(shadow, { x: 24, duration: 1.1, ease: 'sine.inOut' }, 3.5);
      tl.to(actor, { x: 0, y: 0, rotation: 0, duration: 0.9, ease: 'power2.out' }, 4.7);
      tl.to(shadow, { x: 0, duration: 0.9, ease: 'power2.out' }, 4.7);
    } else if (animalId === 'kaki-seribu') {
      // Tingkah laku: berjalan bergelombang -> MENGGULUNG SPIRAL rapat -> berputar pelan -> membuka badan lagi (~5.8s)
      const count = 11;
      for (let i = 0; i < count; i += 1) {
        const seg = q(svgEl, `mseg-${i}`);
        const leg = q(svgEl, `mleg-${i}`);
        if (leg) {
          tl.to(leg, { rotation: 22, transformOrigin: 'center center', duration: 0.08, repeat: 12, yoyo: true }, i * 0.03);
        }
        if (seg) {
          const origX = -110 + i * 22;
          const origY = Math.sin(i * 0.65) * 16;
          const angle = (i / (count - 1)) * Math.PI * 2.15;
          const radius = 58 - i * 3.6;
          const spiralX = Math.cos(angle) * radius;
          const spiralY = Math.sin(angle) * radius;
          // Curl tight!
          tl.to(seg, { x: spiralX, y: spiralY, duration: 0.85, ease: 'back.inOut(1.3)' }, 0.9);
          // Uncurl smoothly back to walking posture
          tl.to(seg, { x: origX, y: origY, duration: 1.0, ease: 'back.out(1.2)' }, 4.1);
        }
        if (leg) {
          tl.to(leg, { opacity: 0.15, duration: 0.4 }, 1.1);
          tl.to(leg, { opacity: 1, duration: 0.5 }, 4.2);
        }
      }
      tl.to(actor, { rotation: 360, scale: 0.92, transformOrigin: 'center center', duration: 2.1, ease: 'power1.inOut' }, 1.75);
      tl.to(shadow, { scaleX: 0.55, scaleY: 1.15, duration: 0.85 }, 0.9);
      tl.to(shadow, { scaleX: 1, scaleY: 1, duration: 1.0 }, 4.1);
      tl.set(actor, { rotation: 0, scale: 1 });
    } else if (animalId === 'kepik') {
      // Tingkah laku: membuka cangkang merah berbintik -> mengeluarkan sayap bening -> terbang memutar ceria -> melipat sayap lagi (~5.6s)
      const elL = q(svgEl, 'elytra-l');
      const elR = q(svgEl, 'elytra-r');
      const wfl = q(svgEl, 'wing-fl');
      const wfr = q(svgEl, 'wing-fr');

      // 1. Open red shells
      if (elL) tl.to(elL, { rotation: -42, transformOrigin: 'right center', duration: 0.45, ease: 'back.out(1.4)' }, 0.1);
      if (elR) tl.to(elR, { rotation: 42, transformOrigin: 'right center', duration: 0.45, ease: 'back.out(1.4)' }, 0.1);

      // 2. Unfold & buzz translucent wings
      if (wfl && wfr) {
        tl.to([wfl, wfr], { opacity: 1, duration: 0.25 }, 0.45);
        tl.to(wfl, { scaleY: 0.35, transformOrigin: 'right bottom', duration: 0.04, repeat: 94, yoyo: true, ease: 'none' }, 0.55);
        tl.to(wfr, { scaleY: 0.35, transformOrigin: 'right top', duration: 0.04, repeat: 94, yoyo: true, ease: 'none' }, 0.55);
      }

      // 3. Cheerful hovering flight loop
      tl.to(actor, { x: -72, y: -58, rotation: -24, scale: 1.05, duration: 0.9, ease: 'sine.inOut' }, 0.65);
      tl.to(shadow, { x: -72, y: 14, scale: 0.62, opacity: 0.45, duration: 0.9 }, 0.65);
      tl.to(actor, { x: 84, y: -82, rotation: 36, duration: 1.15, ease: 'sine.inOut' }, 1.55);
      tl.to(shadow, { x: 84, y: 18, scale: 0.56, opacity: 0.4, duration: 1.15 }, 1.55);
      tl.to(actor, { x: 44, y: 24, rotation: 16, duration: 0.95, ease: 'sine.inOut' }, 2.7);
      tl.to(shadow, { x: 44, scale: 0.78, opacity: 0.68, duration: 0.95 }, 2.7);
      tl.to(actor, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.9, ease: 'power3.out' }, 3.65);
      tl.to(shadow, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }, 3.65);

      // 4. Tuck wings & close red shells neatly
      if (wfl && wfr) tl.to([wfl, wfr], { opacity: 0, duration: 0.35 }, 4.55);
      if (elL) tl.to(elL, { rotation: 0, duration: 0.5, ease: 'power2.inOut' }, 4.7);
      if (elR) tl.to(elR, { rotation: 0, duration: 0.5, ease: 'power2.inOut' }, 4.7);
    } else if (animalId === 'kupu-kupu') {
      // Tingkah laku: kepakan anggun naik berputar spiral di udara -> meluncur kiri -> mendarat lembut (~5.8s)
      const wl = q(svgEl, 'wing-l');
      const wr = q(svgEl, 'wing-r');
      if (wl) tl.to(wl, { scaleX: 0.16, transformOrigin: 'right center', duration: 0.24, repeat: 22, yoyo: true, ease: 'sine.inOut' }, 0);
      if (wr) tl.to(wr, { scaleX: 0.16, transformOrigin: 'left center', duration: 0.24, repeat: 22, yoyo: true, ease: 'sine.inOut' }, 0);

      tl.to(actor, { x: 86, y: -96, rotation: 18, scale: 0.96, duration: 1.25, ease: 'sine.inOut' }, 0);
      tl.to(shadow, { x: 86, scale: 0.58, opacity: 0.42, duration: 1.25 }, 0);
      tl.to(actor, { x: -16, y: -154, rotation: -14, scale: 0.88, duration: 1.35, ease: 'sine.inOut' }, 1.25);
      tl.to(shadow, { x: -16, scale: 0.45, opacity: 0.3, duration: 1.35 }, 1.25);
      tl.to(actor, { x: -94, y: -64, rotation: -22, scale: 0.95, duration: 1.25, ease: 'sine.inOut' }, 2.6);
      tl.to(shadow, { x: -94, scale: 0.64, opacity: 0.48, duration: 1.25 }, 2.6);
      tl.to(actor, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.55, ease: 'power3.out' }, 3.85);
      tl.to(shadow, { x: 0, scale: 1, opacity: 1, duration: 1.55, ease: 'power3.out' }, 3.85);
    }

    this.activeTimelines.set(animalId, tl);
  }
}

export const choreographer = new CreatureChoreographer();
