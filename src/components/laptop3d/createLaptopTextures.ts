import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1280;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte black & carbon screen background
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#0A0A0A');
    bgGrad.addColorStop(0.55, '#111111');
    bgGrad.addColorStop(1, '#1A0809');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle top-right red studio glow
    const glow = ctx.createRadialGradient(
      width * 0.68,
      height * 0.16,
      40,
      width * 0.68,
      height * 0.16,
      540
    );
    glow.addColorStop(0, 'rgba(242, 13, 26, 0.32)');
    glow.addColorStop(0.55, 'rgba(255, 38, 50, 0.1)');
    glow.addColorStop(1, 'rgba(242, 13, 26, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Top navigation bar with PG monogram mark
    drawRoundedRect(ctx, 76, 46, 40, 40, 9);
    ctx.fillStyle = '#141414';
    ctx.fill();
    ctx.strokeStyle = '#2A2A2A';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '800 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('P', 84, 67);
    ctx.fillStyle = '#F20D1A';
    ctx.fillText('G', 96, 67);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Prashant Gautam', 128, 67);

    // Nav links
    ctx.fillStyle = '#A0A0A0';
    ctx.font = '500 16px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'right';
    const navLinks = ['Services', 'Who We Help', 'Process', 'Contact'];
    let navX = width - 252;
    for (let i = navLinks.length - 1; i >= 0; i--) {
      ctx.fillText(navLinks[i], navX, 67);
      navX -= 124;
    }

    // Top-right CTA button
    const ctaGrad = ctx.createLinearGradient(width - 214, 46, width - 76, 86);
    ctaGrad.addColorStop(0, '#FF2632');
    ctaGrad.addColorStop(1, '#F20D1A');
    drawRoundedRect(ctx, width - 214, 45, 138, 42, 21);
    ctx.fillStyle = ctaGrad;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 14px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Start Project', width - 145, 67);

    // Thin hairline divider
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(76, 108, width - 152, 1.5);

    // Center hero kicker
    ctx.fillStyle = '#F20D1A';
    ctx.font = '700 18px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DIGITAL GROWTH PARTNER', width / 2, 224);

    // Center headline
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 66px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Building Digital', width / 2, 298);
    const titleGrad = ctx.createLinearGradient(
      width * 0.25,
      360,
      width * 0.75,
      390
    );
    titleGrad.addColorStop(0, '#FFFFFF');
    titleGrad.addColorStop(0.5, '#FF6A72');
    titleGrad.addColorStop(1, '#F20D1A');
    ctx.fillStyle = titleGrad;
    ctx.fillText('Experiences That Grow.', width / 2, 376);

    // Subtext
    ctx.fillStyle = '#A0A0A0';
    ctx.font = '400 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(
      'Fast, modern websites, Google Maps ranking & WhatsApp growth systems.',
      width / 2,
      440
    );

    // Center CTA button
    const btnGrad = ctx.createLinearGradient(
      width / 2 - 126,
      484,
      width / 2 + 126,
      538
    );
    btnGrad.addColorStop(0, '#FF2632');
    btnGrad.addColorStop(1, '#F20D1A');
    drawRoundedRect(ctx, width / 2 - 126, 484, 252, 54, 27);
    ctx.fillStyle = btnGrad;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 16px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('Start Your Project', width / 2, 512);

    // Bottom abstract growth showcase panel
    ctx.save();
    drawRoundedRect(ctx, 84, 590, width - 168, 178, 18);
    ctx.clip();

    const waveBg = ctx.createLinearGradient(84, 590, width - 84, 768);
    waveBg.addColorStop(0, '#241012');
    waveBg.addColorStop(0.5, '#501419');
    waveBg.addColorStop(1, '#101116');
    ctx.fillStyle = waveBg;
    ctx.fillRect(84, 590, width - 168, 178);

    // Layered growth curve waves
    const waves = [
      { color: 'rgba(242, 13, 26, 0.55)', offset: 14, amp: 44, freq: 0.0044 },
      { color: 'rgba(255, 38, 50, 0.42)', offset: 34, amp: 32, freq: 0.0058 },
      { color: 'rgba(255, 255, 255, 0.12)', offset: 54, amp: 24, freq: 0.007 },
    ];
    waves.forEach((w) => {
      ctx.beginPath();
      ctx.moveTo(84, 768);
      for (let x = 84; x <= width - 84; x += 12) {
        const progress = (x - 84) / (width - 168);
        const y =
          724 -
          progress * 90 +
          w.offset +
          Math.sin(x * w.freq + w.offset * 0.08) * w.amp * 0.45;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width - 84, 768);
      ctx.closePath();
      ctx.fillStyle = w.color;
      ctx.fill();
    });

    // Crisp red rising line
    ctx.strokeStyle = 'rgba(255, 38, 50, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 84; x <= width - 84; x += 12) {
      const progress = (x - 84) / (width - 168);
      const y = 720 - progress * 88 + Math.sin(x * 0.0045) * 18;
      if (x === 84) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.restore();

    // Soft glass border on showcase frame
    drawRoundedRect(ctx, 84, 590, width - 168, 178, 18);
    ctx.strokeStyle = 'rgba(255, 38, 50, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createKeyboardTexture(
  maxAnisotropy: number
): { colorMap: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const width = 1024;
  const height = 440;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d');

  const emCanvas = document.createElement('canvas');
  emCanvas.width = width;
  emCanvas.height = height;
  const eCtx = emCanvas.getContext('2d');

  if (ctx && eCtx) {
    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(0, 0, width, height);

    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, width, height);

    // Side speaker grilles
    ctx.fillStyle = '#050505';
    for (let side = 0; side < 2; side++) {
      const startX = side === 0 ? 22 : width - 92;
      for (let r = 0; r < 24; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.beginPath();
          ctx.arc(startX + c * 12, 34 + r * 15, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const kbX = 112;
    const kbY = 24;
    const kbW = width - 224;
    const kbH = height - 48;
    drawRoundedRect(ctx, kbX - 10, kbY - 10, kbW + 20, kbH + 20, 12);
    ctx.fillStyle = '#070707';
    ctx.fill();

    const rows = [
      { h: 36, keys: 14, widths: Array(14).fill(1) },
      { h: 56, keys: 14, widths: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.55] },
      { h: 56, keys: 14, widths: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.05] },
      { h: 56, keys: 13, widths: [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8] },
      { h: 56, keys: 12, widths: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35] },
      { h: 56, keys: 9, widths: [1.1, 1.1, 1.1, 1.4, 5.2, 1.4, 1, 1.1, 1] },
    ];

    const gap = 8;
    let curY = kbY;

    rows.forEach((row) => {
      const totalUnits = row.widths.reduce((a, b) => a + b, 0);
      const availW = kbW - gap * (row.widths.length - 1);
      const unitW = availW / totalUnits;
      let curX = kbX;

      row.widths.forEach((units) => {
        const kw = units * unitW;
        // Subtle red backlight halo around key edge
        drawRoundedRect(eCtx, curX - 1.5, curY - 1.5, kw + 3, row.h + 3, 7);
        eCtx.fillStyle = 'rgba(242, 13, 26, 0.32)';
        eCtx.fill();

        // Dark matte carbon keycap body
        drawRoundedRect(ctx, curX, curY, kw, row.h, 6);
        const keyGrad = ctx.createLinearGradient(curX, curY, curX, curY + row.h);
        keyGrad.addColorStop(0, '#202020');
        keyGrad.addColorStop(1, '#121212');
        ctx.fillStyle = keyGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 38, 50, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Tiny glowing legend dot/bar in key center
        eCtx.fillStyle = '#FFD1D4';
        const barW = Math.min(kw * 0.28, 12);
        eCtx.fillRect(
          curX + kw / 2 - barW / 2,
          curY + row.h / 2 - 1,
          barW,
          2
        );

        curX += kw + gap;
      });

      curY += row.h + gap;
    });
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAnisotropy;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAnisotropy;

  return { colorMap, emissiveMap };
}

export function createAluminumRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#484848';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 6500; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const v = 56 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createLidLogoTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2 - 14;

    // Minimalist rounded square monogram emblem
    drawRoundedRect(ctx, cx - 76, cy - 76, 152, 152, 34);
    ctx.fillStyle = 'rgba(20, 20, 20, 0.85)';
    ctx.fill();
    ctx.strokeStyle = '#F20D1A';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Bold geometric PG monogram inside
    ctx.font = '800 84px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('P', cx - 26, cy + 4);
    ctx.fillStyle = '#F20D1A';
    ctx.fillText('G', cx + 28, cy + 4);

    // Subtle red underline bar
    ctx.fillStyle = '#F20D1A';
    ctx.fillRect(cx - 48, cy + 52, 34, 5);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.font = '600 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('PRASHANT GAUTAM', cx, cy + 122);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createGroundShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(242, 13, 26, 0.34)');
    grad.addColorStop(0.45, 'rgba(90, 8, 14, 0.22)');
    grad.addColorStop(0.75, 'rgba(10, 10, 10, 0.12)');
    grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
