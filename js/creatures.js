/**
 * Procedural HTML5 2D Canvas renderer for Safari Mikro Interaktif.
 * Every species has a natural idle state and a lively reactive active state
 * driven by `activeProgress` (0 -> 1) and optional pointer target coordinates.
 */

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/**
 * Draw natural botanical backdrop suited to each species' habitat.
 */
export function drawHabitatBackdrop(ctx, w, h, animal, time, isColony = false) {
  ctx.save();

  if (!isColony && animal?.id === 'kunang-kunang') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#14261c');
    grad.addColorStop(0.72, '#1f3b2c');
    grad.addColorStop(1, '#264532');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft distant foliage silhouettes
    ctx.fillStyle = 'rgba(13, 27, 19, 0.55)';
    ctx.beginPath();
    ctx.ellipse(w * 0.14, h * 0.96, w * 0.24, h * 0.2, 0, Math.PI, 0);
    ctx.ellipse(w * 0.88, h * 0.95, w * 0.26, h * 0.22, 0, Math.PI, 0);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (!isColony && animal?.id === 'berudu-rawa') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#e0f7f4');
    grad.addColorStop(0.65, '#c7efe8');
    grad.addColorStop(1, '#9fd9cf');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gentle moving water shimmer lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      const y = h * (0.2 + i * 0.2);
      const shift = Math.sin(time * 0.9 + i * 1.4) * 14;
      ctx.beginPath();
      ctx.moveTo(w * 0.1 + shift, y);
      ctx.quadraticCurveTo(w * 0.5, y + Math.cos(time + i) * 6, w * 0.9 - shift, y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Bright natural meadow/garden light-mode backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#f3fcf5');
  grad.addColorStop(0.68, '#e3f4e6');
  grad.addColorStop(1, '#d3e8cb');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft sunlight wash from top-right
  const sunGrad = ctx.createRadialGradient(w * 0.84, h * 0.14, 12, w * 0.84, h * 0.14, w * 0.42);
  sunGrad.addColorStop(0, 'rgba(254, 243, 199, 0.72)');
  sunGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle botanical leaf curves at ground corners
  ctx.fillStyle = 'rgba(22, 163, 74, 0.10)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.quadraticCurveTo(w * 0.12, h * 0.74, w * 0.26, h);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w, h);
  ctx.quadraticCurveTo(w * 0.85, h * 0.68, w * 0.7, h);
  ctx.closePath();
  ctx.fill();

  // Soft ground shadow plane
  ctx.fillStyle = 'rgba(107, 94, 76, 0.12)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.84, w * 0.44, h * 0.06, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draw expanding touch/sound ripple rings.
 */
export function drawRipples(ctx, ripples) {
  ctx.save();
  for (const r of ripples) {
    const alpha = Math.max(0, 1 - r.progress);
    const radius = 14 + r.progress * r.maxRadius;
    ctx.strokeStyle = r.color || `rgba(217, 119, 6, ${alpha * 0.65})`;
    ctx.globalAlpha = alpha * 0.7;
    ctx.lineWidth = 2.5 * (1 - r.progress * 0.5);
    ctx.beginPath();
    ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Main dispatch to draw a single creature at (cx, cy) scaled by `scale`.
 */
export function drawCreature(ctx, animal, opts) {
  const {
    cx,
    cy,
    scale = 1,
    time = 0,
    activeProgress = 0, // 0 when idle, (0..1) while reacting
    pointer = null,
    isMainStage = false
  } = opts;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  switch (animal.animationType) {
    case 'ant-trail':
      drawAnts(ctx, time, activeProgress, pointer, isMainStage);
      break;
    case 'grasshopper-jump':
      drawGrasshopper(ctx, time, activeProgress);
      break;
    case 'dragonfly-hover':
      drawDragonfly(ctx, time, activeProgress, pointer);
      break;
    case 'millipede-curl':
      drawMillipede(ctx, time, activeProgress);
      break;
    case 'ladybug-flutter':
      drawLadybug(ctx, time, activeProgress);
      break;
    case 'firefly-glow':
      drawFirefly(ctx, time, activeProgress);
      break;
    case 'butterfly-spiral':
      drawButterfly(ctx, time, activeProgress);
      break;
    case 'frog-leap':
      drawFrog(ctx, time, activeProgress);
      break;
    case 'tadpole-swim':
      drawTadpole(ctx, time, activeProgress);
      break;
    case 'gecko-scurry':
      drawGecko(ctx, time, activeProgress);
      break;
    case 'spider-pluck':
      drawSpider(ctx, time, activeProgress);
      break;
    case 'bee-waggle':
      drawBee(ctx, time, activeProgress);
      break;
    default:
      drawLadybug(ctx, time, activeProgress);
  }

  ctx.restore();
}

function drawSingleAnt(ctx, x, y, angle, phase, scale = 1, color = '#c2571a') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(20, 38, 28, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 17, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Articulated legs (3 pairs)
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i += 1) {
    const legSwing = Math.sin(phase + i * 2.1) * 4;
    const lx = i * 5;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx + legSwing * 0.5, -9);
    ctx.lineTo(lx + legSwing, -14);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx - legSwing * 0.5, 9);
    ctx.lineTo(lx - legSwing, 14);
    ctx.stroke();
  }

  // Abdomen
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(-13, 0, 9, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.ellipse(-14, -2.5, 5, 2, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Thorax
  ctx.fillStyle = '#d96b27';
  ctx.beginPath();
  ctx.ellipse(0, 0, 6.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(11, 0, 5.5, 4.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#14261c';
  ctx.beginPath();
  ctx.arc(13, -2, 1.3, 0, Math.PI * 2);
  ctx.arc(13, 2, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Antennae
  const antWave = Math.sin(phase * 1.4) * 2.5;
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(15, -2);
  ctx.quadraticCurveTo(21, -8 + antWave, 25, -10 + antWave);
  ctx.moveTo(15, 2);
  ctx.quadraticCurveTo(21, 8 - antWave, 25, 10 - antWave);
  ctx.stroke();

  ctx.restore();
}

function drawAnts(ctx, time, activeProgress, pointer, isMainStage) {
  const gatherStrength = Math.sin(activeProgress * Math.PI);
  const antCount = isMainStage ? 6 : 4;

  // Draw dashed scent trail line
  ctx.save();
  ctx.strokeStyle = 'rgba(194, 87, 26, 0.22)';
  ctx.setLineDash([5, 7]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = -95; i <= 95; i += 10) {
    const y = Math.sin(i * 0.04 + time * 0.6) * 14;
    if (i === -95) ctx.moveTo(i, y);
    else ctx.lineTo(i, y);
  }
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < antCount; i += 1) {
    const t = time * 1.35 + i * ((Math.PI * 2) / antCount);
    let x = Math.cos(t) * (isMainStage ? 78 : 54);
    let y = Math.sin(t * 2) * (isMainStage ? 26 : 16);
    let angle = Math.atan2(Math.cos(t * 2) * 2, -Math.sin(t));

    if (gatherStrength > 0.01) {
      const targetX = pointer ? clamp(pointer.dx * 0.55, -70, 70) : 0;
      const targetY = pointer ? clamp(pointer.dy * 0.55, -38, 38) : 0;
      const orbitAngle = t * 2.2 + i * 1.1;
      const ringX = targetX + Math.cos(orbitAngle) * (24 + (i % 2) * 10);
      const ringY = targetY + Math.sin(orbitAngle) * 18;
      x = x + (ringX - x) * gatherStrength;
      y = y + (ringY - y) * gatherStrength;
      angle = Math.atan2(targetY - y, targetX - x);
    }

    drawSingleAnt(
      ctx,
      x,
      y,
      angle,
      time * (12 + gatherStrength * 14) + i * 1.7,
      isMainStage ? 1.05 : 0.92,
      i % 2 === 0 ? '#c2571a' : '#b44816'
    );
  }
}

function drawGrasshopper(ctx, time, activeProgress) {
  const jump = Math.sin(activeProgress * Math.PI);
  const hopY = -jump * 78;
  const hopX = Math.sin(activeProgress * Math.PI * 2) * 16;
  const breath = Math.sin(time * 3.2) * 2.2;
  const tilt = -jump * 0.28 + Math.sin(time * 1.6) * 0.03;

  // Shadow stays on ground and shrinks while jumping
  ctx.save();
  ctx.fillStyle = `rgba(20, 38, 28, ${0.18 - jump * 0.08})`;
  ctx.beginPath();
  ctx.ellipse(hopX, 34, 48 - jump * 14, 9 - jump * 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(hopX, hopY);
  ctx.rotate(tilt);

  // Back jumping leg (folded on idle, extended during jump)
  const legExtend = jump * 0.85;
  ctx.strokeStyle = '#1f6f31';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 4);
  ctx.lineTo(-28 - legExtend * 14, -22 + legExtend * 30);
  ctx.lineTo(-52 - legExtend * 22, 22 + legExtend * 14);
  ctx.stroke();

  // Middle & front legs
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(8, 8);
  ctx.lineTo(10, 26);
  ctx.lineTo(16, 32);
  ctx.moveTo(22, 6);
  ctx.lineTo(30, 22);
  ctx.lineTo(36, 30);
  ctx.stroke();

  // Abdomen
  ctx.fillStyle = '#5ab04a';
  ctx.beginPath();
  ctx.ellipse(-20, 0 + breath * 0.4, 30, 11, -0.06, 0, Math.PI * 2);
  ctx.fill();

  // Wing highlight
  ctx.fillStyle = '#86d46c';
  ctx.beginPath();
  ctx.ellipse(-18, -4 + breath * 0.3, 28, 7.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Thorax
  ctx.fillStyle = '#2e8b3d';
  ctx.beginPath();
  ctx.ellipse(12, -2, 16, 12, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#38a146';
  ctx.beginPath();
  ctx.ellipse(31, -6, 12, 11, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = '#14261c';
  ctx.beginPath();
  ctx.ellipse(34, -10, 4.2, 5.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(35.3, -11.5, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Antennae
  const ant = Math.sin(time * 5 + jump * 6) * 5;
  ctx.strokeStyle = '#1f6f31';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(38, -12);
  ctx.quadraticCurveTo(54, -28 + ant, 68, -22 + ant);
  ctx.moveTo(36, -14);
  ctx.quadraticCurveTo(52, -34 - ant * 0.6, 62, -32 - ant * 0.5);
  ctx.stroke();

  ctx.restore();
}

function drawDragonfly(ctx, time, activeProgress, pointer) {
  const active = Math.sin(activeProgress * Math.PI);
  const figX = Math.sin(time * (1.2 + active * 2.5)) * (24 + active * 48);
  const figY = Math.sin(time * (2.4 + active * 5)) * (10 + active * 22);
  const bank = Math.cos(time * 1.4) * 0.14 + (pointer ? clamp(pointer.dx * 0.001, -0.2, 0.2) : 0);

  ctx.save();
  ctx.translate(figX, figY);
  ctx.rotate(bank);

  const wingBeat = Math.sin(time * (28 + active * 22));
  const wingSpread = 0.8 + wingBeat * 0.22;

  // Shimmering translucent wings (2 pairs)
  const wings = [
    { x: 6, y: -2, angle: -0.45 * wingSpread, rx: 48, ry: 9.5 },
    { x: 6, y: 2, angle: 0.45 * wingSpread, rx: 48, ry: 9.5 },
    { x: -4, y: -2, angle: -0.82 * wingSpread, rx: 42, ry: 8.5 },
    { x: -4, y: 2, angle: 0.82 * wingSpread, rx: 42, ry: 8.5 }
  ];

  wings.forEach((wg) => {
    ctx.save();
    ctx.translate(wg.x, wg.y);
    ctx.rotate(wg.angle);
    ctx.fillStyle = 'rgba(186, 230, 253, 0.56)';
    ctx.strokeStyle = 'rgba(15, 118, 110, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -wg.rx * 0.72, wg.ry, wg.rx, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Slender segmented abdomen
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(-68, Math.sin(time * 3.5) * 2.5);
  ctx.stroke();

  // Blue segment bands
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 5; i += 1) {
    const sx = -10 - i * 10;
    ctx.beginPath();
    ctx.moveTo(sx, -2.5);
    ctx.lineTo(sx, 2.5);
    ctx.stroke();
  }

  // Thorax
  ctx.fillStyle = '#0d9488';
  ctx.beginPath();
  ctx.ellipse(4, 0, 12, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head & large eyes
  ctx.fillStyle = '#115e59';
  ctx.beginPath();
  ctx.arc(19, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(21, -4, 4.2, 0, Math.PI * 2);
  ctx.arc(21, 4, 4.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMillipede(ctx, time, activeProgress) {
  const curl = Math.sin(activeProgress * Math.PI);
  const segCount = 13;

  // Ground shadow
  ctx.save();
  ctx.fillStyle = 'rgba(20, 38, 28, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 26, 62 - curl * 28, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  for (let i = segCount - 1; i >= 0; i -= 1) {
    const u = i / (segCount - 1);

    // Idle line posture
    const lineX = -58 + u * 116;
    const lineY = 8 + Math.sin(u * 5 + time * 3.4) * 3.5;

    // Active spiral curl posture
    const spiralAngle = u * Math.PI * 2.1 + time * 0.4;
    const spiralRadius = 30 - u * 20;
    const curlX = Math.cos(spiralAngle) * spiralRadius;
    const curlY = Math.sin(spiralAngle) * spiralRadius + 2;

    const x = lineX + (curlX - lineX) * curl;
    const y = lineY + (curlY - lineY) * curl;

    // Legs (2 per segment waving rhythmically when uncurled)
    if (curl < 0.72) {
      const wave = Math.sin(time * 9 - i * 0.9) * 4;
      ctx.strokeStyle = '#5f2516';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 2, y + 6);
      ctx.lineTo(x - 2 + wave, y + 22);
      ctx.moveTo(x + 3, y + 6);
      ctx.lineTo(x + 3 - wave, y + 22);
      ctx.stroke();
    }

    // Body segment shell
    ctx.fillStyle = i % 2 === 0 ? '#8a341e' : '#b8502e';
    ctx.beginPath();
    ctx.arc(x, y, i === segCount - 1 ? 10.5 : 9.2, 0, Math.PI * 2);
    ctx.fill();

    // Specular shell ridge
    ctx.fillStyle = 'rgba(255, 224, 198, 0.25)';
    ctx.beginPath();
    ctx.arc(x - 2, y - 3, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Head details
    if (i === segCount - 1) {
      ctx.fillStyle = '#14261c';
      ctx.beginPath();
      ctx.arc(x + 4, y - 2, 1.8, 0, Math.PI * 2);
      ctx.fill();

      const ant = Math.sin(time * 5) * 3;
      ctx.strokeStyle = '#4a1d12';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 7, y - 5);
      ctx.quadraticCurveTo(x + 15, y - 14 + ant, x + 21, y - 11 + ant);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawLadybug(ctx, time, activeProgress) {
  const flutter = Math.sin(activeProgress * Math.PI);
  const strollX = Math.sin(time * 1.1) * 18;
  const bobY = -flutter * 30 + Math.sin(time * 2.8) * 1.5;

  // Shadow
  ctx.fillStyle = `rgba(20, 38, 28, ${0.18 - flutter * 0.08})`;
  ctx.beginPath();
  ctx.ellipse(strollX, 24, 28 - flutter * 6, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(strollX, bobY);

  // Legs
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  [-1, 0, 1].forEach((side) => {
    const sw = Math.sin(time * 7 + side * 2) * 3;
    ctx.beginPath();
    ctx.moveTo(side * 10, 6);
    ctx.lineTo(side * 14 + sw, 20);
    ctx.moveTo(side * 10, -6);
    ctx.lineTo(side * 14 - sw, -18);
    ctx.stroke();
  });

  // Under-wings fluttering when active
  if (flutter > 0.06) {
    const wf = Math.sin(time * 42) * 0.14;
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(-6, -24 - flutter * 6, 24, 10, -0.5 + wf, 0, Math.PI * 2);
    ctx.ellipse(-6, 24 + flutter * 6, 24, 10, 0.5 - wf, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Head
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.arc(24, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(29, -4, 2.1, 0, Math.PI * 2);
  ctx.arc(29, 4, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Left & right red wing covers (open on active)
  const openAngle = flutter * 0.65;
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.translate(14, 0);
    ctx.rotate(dir * openAngle);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(-18, dir * 10, 22, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Classic spots
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(-10, dir * 8, 3.6, 0, Math.PI * 2);
    ctx.arc(-24, dir * 12, 4, 0, Math.PI * 2);
    ctx.arc(-20, dir * 4, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

function drawFirefly(ctx, time, activeProgress) {
  const burst = Math.sin(activeProgress * Math.PI);
  const driftX = Math.sin(time * 0.9) * 30;
  const driftY = Math.cos(time * 1.4) * 16 - burst * 18;
  const glowPulse = 0.45 + Math.sin(time * 3.1) * 0.3 + burst * 0.75;

  ctx.save();
  ctx.translate(driftX, driftY);

  // Warm bioluminescent aura
  const r = 34 + glowPulse * 48;
  const grad = ctx.createRadialGradient(-16, 4, 2, -16, 4, r);
  grad.addColorStop(0, `rgba(253, 224, 71, ${Math.min(0.9, glowPulse * 0.8)})`);
  grad.addColorStop(0.45, `rgba(234, 179, 8, ${Math.min(0.45, glowPulse * 0.32)})`);
  grad.addColorStop(1, 'rgba(234, 179, 8, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(-16, 4, r, 0, Math.PI * 2);
  ctx.fill();

  // Fluttering translucent wings
  const wb = Math.sin(time * 24) * 0.18;
  ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
  ctx.beginPath();
  ctx.ellipse(-2, -16, 22, 8, -0.45 + wb, 0, Math.PI * 2);
  ctx.ellipse(-2, 16, 22, 8, 0.45 - wb, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#3f4b23';
  ctx.beginPath();
  ctx.ellipse(6, 0, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glowing lantern tail
  ctx.fillStyle = `rgba(254, 240, 138, ${Math.min(1, 0.65 + glowPulse * 0.35)})`;
  ctx.beginPath();
  ctx.ellipse(-14, 1, 12, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#14261c';
  ctx.beginPath();
  ctx.arc(20, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawButterfly(ctx, time, activeProgress) {
  const spiral = Math.sin(activeProgress * Math.PI);
  const angle = activeProgress * Math.PI * 2;
  const x = Math.sin(time * 1.1) * 20 + Math.sin(angle) * spiral * 38;
  const y = Math.cos(time * 1.6) * 12 - spiral * 38;
  const flap = Math.abs(Math.sin(time * (4.2 + spiral * 9)));

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(time * 1.2) * 0.15 + Math.cos(angle) * spiral * 0.25);

  // Wings (upper and lower pairs)
  const scaleY = 0.28 + flap * 0.72;
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.scale(1, scaleY);

    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#292524';
    ctx.lineWidth = 2;

    // Forewing
    ctx.beginPath();
    ctx.ellipse(6, dir * 24, 22, 26, dir * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hindwing
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.ellipse(-14, dir * 18, 16, 18, dir * -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  });

  // Body
  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Antennae
  ctx.strokeStyle = '#292524';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(20, -2);
  ctx.quadraticCurveTo(32, -12, 38, -14);
  ctx.moveTo(20, 2);
  ctx.quadraticCurveTo(32, 12, 38, 14);
  ctx.stroke();

  ctx.restore();
}

function drawFrog(ctx, time, activeProgress) {
  const leap = Math.sin(activeProgress * Math.PI);
  const hopY = -leap * 72;
  const breath = Math.sin(time * 2.8) * 3.5;

  // Lily pad underneath
  ctx.save();
  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 32, 58, 14, 0, 0.2, Math.PI * 2 - 0.2);
  ctx.lineTo(0, 32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(0, hopY);
  ctx.scale(1 + leap * 0.08, 1 + leap * 0.06);

  // Back folded/extended legs
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.ellipse(-26, 14 + leap * 18, 18, 10, -0.4 + leap * 0.7, 0, Math.PI * 2);
  ctx.ellipse(26, 14 + leap * 18, 18, 10, 0.4 - leap * 0.7, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.ellipse(0, 6, 30, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vocal sac (puffs gently while idle, larger on croak/jump)
  const sacR = 11 + breath + leap * 9;
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.ellipse(0, 18, sacR * 1.15, sacR * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();

  // Raised golden eyes
  [-15, 15].forEach((ex) => {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(ex, -13, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(ex, -14, 7.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#14261c';
    ctx.beginPath();
    ctx.ellipse(ex, -14, 4.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 2, -16, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Smile
  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 2, 16, 0.25, Math.PI - 0.25);
  ctx.stroke();

  ctx.restore();
}

function drawTadpole(ctx, time, activeProgress) {
  const burst = Math.sin(activeProgress * Math.PI);
  const swimX = Math.sin(time * (1.2 + burst * 4)) * (26 + burst * 44);
  const swimY = Math.cos(time * 2.1) * 10;
  const dir = Math.cos(time * (1.2 + burst * 4)) >= 0 ? 1 : -1;

  ctx.save();
  ctx.translate(swimX, swimY);
  ctx.scale(dir, 1);

  // Tail wave
  const tailSpeed = time * (8 + burst * 18);
  const w1 = Math.sin(tailSpeed) * 12;
  const w2 = Math.sin(tailSpeed - 1.2) * 18;

  ctx.strokeStyle = 'rgba(71, 85, 105, 0.72)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(-34, w1, -64, w2);
  ctx.stroke();

  // Translucent fin edge
  ctx.strokeStyle = 'rgba(13, 148, 136, 0.28)';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.quadraticCurveTo(-40, w1, -66, w2);
  ctx.stroke();

  // Round head/body
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.ellipse(6, 0, 20, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(14, -5, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(15, -5, 2, 0, Math.PI * 2);
  ctx.fill();

  // Tiny bubbles when darting
  if (burst > 0.1) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i += 1) {
      const bx = -24 - i * 16;
      const by = -14 - burst * (8 + i * 8);
      ctx.beginPath();
      ctx.arc(bx, by, 4 - i * 0.7, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawGecko(ctx, time, activeProgress) {
  const scurry = Math.sin(activeProgress * Math.PI);
  const moveX = Math.sin(activeProgress * Math.PI * 2) * 30;
  const tailSway = Math.sin(time * (3.2 + scurry * 9)) * 12;

  ctx.save();
  ctx.translate(moveX, 0);

  // Legs with toe pads
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const step = Math.sin(time * (3 + scurry * 16)) * 5;
  [
    [-12, -16 - step],
    [-12, 16 + step],
    [16, -16 + step],
    [16, 16 - step]
  ].forEach(([lx, ly]) => {
    ctx.beginPath();
    ctx.moveTo(lx * 0.6, ly * 0.35);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(lx, ly, 4.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Tail
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.quadraticCurveTo(-48, tailSway, -72, -tailSway * 0.45);
  ctx.stroke();

  // Body
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.ellipse(2, 0, 26, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Signature orange tokay spots
  ctx.fillStyle = '#f97316';
  [
    [-10, -4],
    [-2, 5],
    [6, -5],
    [13, 3],
    [-34, tailSway * 0.35]
  ].forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Head
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.ellipse(28, 0, 12, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(31, -5.5, 3, 0, Math.PI * 2);
  ctx.arc(31, 5.5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(31.5, -5.5, 1, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(31.5, 5.5, 1, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSpider(ctx, time, activeProgress) {
  const pluck = Math.sin(activeProgress * Math.PI);
  const bounceY = Math.sin(time * (2.6 + pluck * 24)) * (3 + pluck * 14);

  // Delicate silk web behind spider
  ctx.save();
  ctx.strokeStyle = 'rgba(107, 94, 76, 0.34)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, bounceY * 0.35);
    ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 72);
    ctx.stroke();
  }
  [24, 44, 66].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, bounceY * 0.25, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  ctx.save();
  ctx.translate(0, bounceY);

  // X-stance legs (4 pairs)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  const pairs = [
    [-0.9, 44],
    [-0.65, 38],
    [0.65, 38],
    [0.9, 44]
  ];
  pairs.forEach(([ang, len]) => {
    [-1, 1].forEach((dir) => {
      const a = ang * dir;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len * 0.55 * dir, Math.sin(a) * len * 0.55);
      ctx.lineTo(Math.cos(a) * len * dir, Math.sin(a) * len);
      ctx.stroke();
    });
  });

  // Abdomen with yellow & black stripes
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.ellipse(-10, 0, 14, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-16, -9, 3.5, 18);
  ctx.fillRect(-8, -10.5, 3.5, 21);

  // Cephalothorax
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(8, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBee(ctx, time, activeProgress) {
  const waggle = Math.sin(activeProgress * Math.PI);
  const speed = 1.8 + waggle * 4;
  const x = Math.sin(time * speed) * (24 + waggle * 32);
  const y = Math.sin(time * speed * 2) * (10 + waggle * 16);
  const tilt = Math.cos(time * speed) * 0.16;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  // Wings
  const wf = Math.sin(time * 40) * 0.25;
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(-2, -16, 18, 9, -0.4 + wf, 0, Math.PI * 2);
  ctx.ellipse(-2, 16, 18, 9, 0.4 - wf, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Body
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stripes
  ctx.fillStyle = '#292524';
  [-12, -2, 8].forEach((sx) => {
    ctx.beginPath();
    ctx.roundRect(sx, -11.5, 5, 23, 2);
    ctx.fill();
  });

  // Head & eye
  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.arc(20, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(23, -3, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Stinger
  ctx.beginPath();
  ctx.moveTo(-21, -2);
  ctx.lineTo(-29, 0);
  ctx.lineTo(-21, 2);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
