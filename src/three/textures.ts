import * as THREE from 'three';

export interface WatchTextureSet {
  dialColor: THREE.CanvasTexture;
  genevaBump: THREE.CanvasTexture;
  perlageBump: THREE.CanvasTexture;
  strapBump: THREE.CanvasTexture;
  dispose: () => void;
}

function createDialCanvasTexture(maxAnisotropy: number, isSkeleton: boolean): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.48;

  ctx.clearRect(0, 0, size, size);

  if (!isSkeleton) {
    // Deep charcoal-obsidian sunburst gradient base
    const radial = ctx.createRadialGradient(cx, cy, radius * 0.04, cx, cy, radius);
    radial.addColorStop(0, '#1B1E22');
    radial.addColorStop(0.55, '#111316');
    radial.addColorStop(1, '#0A0B0D');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle radial sunburst hairline brushing
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 360; i += 1) {
      const angle = (i * Math.PI) / 180;
      const alpha = 0.015 + 0.025 * Math.abs(Math.sin(angle * 4));
      ctx.strokeStyle = `rgba(233, 228, 217, ${alpha.toFixed(4)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * radius * 0.96, Math.sin(angle) * radius * 0.96);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Outer stepped chapter track ring
  ctx.strokeStyle = 'rgba(198, 166, 107, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(191, 195, 197, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
  ctx.stroke();

  // Precision minute/second ticks (60 ticks + 300 sub-ticks)
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 240; i += 1) {
    const angle = (i * Math.PI * 2) / 240 - Math.PI / 2;
    const isHour = i % 20 === 0;
    const isMinute = i % 4 === 0;
    const rInner = isHour ? radius * 0.855 : isMinute ? radius * 0.875 : radius * 0.895;
    const rOuter = radius * 0.915;

    ctx.strokeStyle = isHour
      ? 'rgba(198, 166, 107, 0.95)'
      : isMinute
      ? 'rgba(233, 228, 217, 0.65)'
      : 'rgba(191, 195, 197, 0.25)';
    ctx.lineWidth = isHour ? 3.5 : isMinute ? 1.8 : 0.9;

    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * rInner, Math.sin(angle) * rInner);
    ctx.lineTo(Math.cos(angle) * rOuter, Math.sin(angle) * rOuter);
    ctx.stroke();
  }
  ctx.restore();

  if (!isSkeleton) {
    // Subtle Maison signature at 12 o'clock
    ctx.fillStyle = '#E9E4D9';
    ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAISON VALCOUR', cx, cy - radius * 0.36);

    ctx.fillStyle = '#C6A66B';
    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('GENÈVE · CALIBRE MV-01', cx, cy - radius * 0.29);

    // Lower sub-dial ring at 6 o'clock (small seconds / balance aperture frame)
    const subY = cy + radius * 0.42;
    const subR = radius * 0.24;
    ctx.strokeStyle = 'rgba(198, 166, 107, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, subY, subR, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 60; i += 1) {
      const a = (i * Math.PI * 2) / 60 - Math.PI / 2;
      const major = i % 5 === 0;
      ctx.strokeStyle = major ? 'rgba(233, 228, 217, 0.7)' : 'rgba(191, 195, 197, 0.28)';
      ctx.lineWidth = major ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * subR * 0.85, subY + Math.sin(a) * subR * 0.85);
      ctx.lineTo(cx + Math.cos(a) * subR * 0.96, subY + Math.sin(a) * subR * 0.96);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(191, 195, 197, 0.65)';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText('28,800 VPH', cx, cy + radius * 0.78);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function createGenevaStripesTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const stripes = 10;
  const stripeW = size / stripes;

  for (let i = 0; i < stripes; i += 1) {
    const x = i * stripeW;
    const grad = ctx.createLinearGradient(x, 0, x + stripeW, 0);
    grad.addColorStop(0, '#5a5d62');
    grad.addColorStop(0.15, '#9ea3ab');
    grad.addColorStop(0.5, '#d7dbe0');
    grad.addColorStop(0.85, '#9ea3ab');
    grad.addColorStop(1, '#4c4f54');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, stripeW, size);

    // Subtle micro-arc grain inside each Côtes de Genève band
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 0; y < size; y += 6) {
      ctx.beginPath();
      ctx.arc(x + stripeW * 0.5, y + stripeW * 0.7, stripeW * 0.75, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function createPerlageTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#404449';
  ctx.fillRect(0, 0, size, size);

  const step = 28;
  const radius = 18;
  for (let y = 0; y <= size + step; y += step * 0.75) {
    const rowOffset = Math.round(y / (step * 0.75)) % 2 === 0 ? 0 : step * 0.5;
    for (let x = 0; x <= size + step; x += step) {
      const cx = x + rowOffset;
      const g = ctx.createRadialGradient(cx, y, 2, cx, y, radius);
      g.addColorStop(0, 'rgba(210, 215, 222, 0.28)');
      g.addColorStop(0.55, 'rgba(130, 136, 145, 0.16)');
      g.addColorStop(0.85, 'rgba(230, 234, 240, 0.25)');
      g.addColorStop(1, 'rgba(40, 42, 46, 0.0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function createLeatherGrainTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#18181a';
  ctx.fillRect(0, 0, size, size);

  // Deterministic leather cell grain pattern
  for (let y = 0; y < size; y += 16) {
    for (let x = 0; x < size; x += 22) {
      const jitterX = ((x * 37 + y * 13) % 7) - 3;
      const jitterY = ((x * 19 + y * 29) % 5) - 2;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath();
      ctx.roundRect(x + jitterX, y + jitterY, 17, 11, 3);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 5);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function createWatchTextures(maxAnisotropy = 4, isSkeleton = false): WatchTextureSet {
  const dialColor = createDialCanvasTexture(maxAnisotropy, isSkeleton);
  const genevaBump = createGenevaStripesTexture(maxAnisotropy);
  const perlageBump = createPerlageTexture(maxAnisotropy);
  const strapBump = createLeatherGrainTexture(maxAnisotropy);

  return {
    dialColor,
    genevaBump,
    perlageBump,
    strapBump,
    dispose: () => {
      dialColor.dispose();
      genevaBump.dispose();
      perlageBump.dispose();
      strapBump.dispose();
    },
  };
}
