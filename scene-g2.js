(()=>{
'use strict';

function shark(ctx, x, y, dir, scale, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * scale, scale);
  ctx.rotate(Math.sin(t * 1.4) * 0.035);

  const w = (u, p = 0) => Math.sin(t * 3.2 - u * 4.4 + p) * (u * u * 34);
  const wMid = w(0.45);
  const wPed = w(0.76);
  const wTail = w(1.0);
  const tailX = -305 + Math.abs(wTail) * 0.48;

  const flapNear = Math.sin(t * 2.6) * 0.12;
  const flapFar = Math.sin(t * 2.6 - 0.8) * 0.1;

  // 1. Far pectoral fin (behind body)
  ctx.save();
  ctx.translate(122, 46 + w(0.32) * 0.35);
  ctx.rotate(flapFar);
  const farGrad = ctx.createLinearGradient(0, 0, -70, 68);
  farGrad.addColorStop(0, '#123847');
  farGrad.addColorStop(1, '#0b222c');
  ctx.fillStyle = farGrad;
  ctx.beginPath();
  ctx.moveTo(14, -4);
  ctx.bezierCurveTo(-18, 22, -48, 52, -78, 66);
  ctx.bezierCurveTo(-56, 42, -36, 16, -22, -8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. Tiny rear fins (pelvic & anal)
  ctx.fillStyle = '#205b6e';
  ctx.beginPath();
  ctx.moveTo(-58, 52 + w(0.62) * 0.8);
  ctx.bezierCurveTo(-74, 72, -92, 76, -98, 70);
  ctx.bezierCurveTo(-88, 58, -80, 48, -76, 46);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-132, 26 + w(0.74) * 0.85);
  ctx.bezierCurveTo(-144, 42, -158, 44, -162, 38);
  ctx.bezierCurveTo(-154, 30, -148, 22, -144, 20);
  ctx.closePath();
  ctx.fill();

  // 3. Second dorsal fin
  ctx.beginPath();
  ctx.moveTo(-112, -34 + w(0.7));
  ctx.bezierCurveTo(-124, -56, -138, -60, -142, -56);
  ctx.bezierCurveTo(-136, -42, -132, -32, -130, -28);
  ctx.closePath();
  ctx.fill();

  // 4. Main dorsal fin (big curved shark fin)
  const dRootY = -74 + w(0.42) * 0.55;
  const dTipX = 6 + w(0.42) * 0.25;
  const dTipY = -158 + w(0.42) * 0.7;
  const dorsalGrad = ctx.createLinearGradient(55, dRootY, dTipX, dTipY);
  dorsalGrad.addColorStop(0, '#1a5568');
  dorsalGrad.addColorStop(0.6, '#26788a');
  dorsalGrad.addColorStop(1, '#58c4c2');
  ctx.fillStyle = dorsalGrad;
  ctx.beginPath();
  ctx.moveTo(96, dRootY + 6);
  ctx.bezierCurveTo(68, dRootY - 38, 36, dTipY + 8, dTipX, dTipY);
  ctx.bezierCurveTo(18, dTipY + 34, 22, dRootY - 12, 28, dRootY + 4);
  ctx.closePath();
  ctx.fill();

  // Dorsal turquoise rim highlight
  ctx.strokeStyle = 'rgba(145, 255, 238, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(88, dRootY - 2);
  ctx.bezierCurveTo(64, dRootY - 36, 36, dTipY + 10, dTipX + 2, dTipY + 2);
  ctx.stroke();

  // 5. Main body + asymmetric crescent fork tail
  const bodyPath = new Path2D();
  bodyPath.moveTo(305, -2);
  // Upper snout -> head -> plump back -> peduncle
  bodyPath.bezierCurveTo(286, -34, 220, -68, 128, -76 + w(0.3) * 0.4);
  bodyPath.bezierCurveTo(42, -84 + wMid * 0.5, -95, -52 + w(0.68), -198, -15 + wPed);
  // Asymmetric crescent fork tail (upper lobe longer)
  bodyPath.bezierCurveTo(-235, -36 + wPed, -276, -78 + wTail, tailX, -100 + wTail);
  bodyPath.bezierCurveTo(-278, -60 + wTail * 0.9, -252, -22 + wTail * 0.65, -242, 0 + wTail * 0.55);
  // Lower lobe (shorter)
  bodyPath.bezierCurveTo(-252, 20 + wTail * 0.65, -268, 52 + wTail * 0.85, tailX + 22, 74 + wTail * 0.85);
  bodyPath.bezierCurveTo(-255, 56 + wTail * 0.75, -226, 28 + wPed, -198, 15 + wPed);
  // Lower peduncle -> plump belly -> chin -> snout
  bodyPath.bezierCurveTo(-95, 48 + w(0.68), 32, 82 + wMid * 0.5, 132, 68 + w(0.3) * 0.4);
  bodyPath.bezierCurveTo(215, 56, 278, 28, 305, -2);
  bodyPath.closePath();

  // Sculpted 3D petrol-blue back gradient
  const backGrad = ctx.createLinearGradient(40, -90, 20, 85);
  backGrad.addColorStop(0, '#45b8ba');
  backGrad.addColorStop(0.22, '#1f6478');
  backGrad.addColorStop(0.6, '#134152');
  backGrad.addColorStop(1, '#0b2733');
  ctx.fillStyle = backGrad;
  ctx.fill(bodyPath);

  // Clip inside body for cream belly, caustics, speckles, and rim light
  ctx.save();
  ctx.clip(bodyPath);

  // Cream ceramic belly with wavy divide
  const bellyGrad = ctx.createLinearGradient(80, 6, 60, 88);
  bellyGrad.addColorStop(0, '#fbf6ea');
  bellyGrad.addColorStop(0.55, '#ede2ca');
  bellyGrad.addColorStop(1, '#c4b496');
  ctx.fillStyle = bellyGrad;
  ctx.beginPath();
  ctx.moveTo(306, 4);
  ctx.bezierCurveTo(265, 14, 225, 22, 185, 18);
  ctx.bezierCurveTo(155, 15, 135, 32, 102, 28 + w(0.35) * 0.45);
  ctx.bezierCurveTo(64, 24 + wMid * 0.5, 22, 38 + w(0.55) * 0.65, -26, 26 + w(0.65) * 0.8);
  ctx.bezierCurveTo(-82, 14 + w(0.72), -145, 22 + wPed, -206, 8 + wPed);
  ctx.lineTo(-206, 110);
  ctx.lineTo(310, 110);
  ctx.closePath();
  ctx.fill();

  // Turquoise rim light along upper back & tail fin contour
  ctx.strokeStyle = 'rgba(138, 255, 236, 0.56)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(298, -6);
  ctx.bezierCurveTo(274, -36, 214, -66, 128, -74 + w(0.3) * 0.4);
  ctx.bezierCurveTo(42, -82 + wMid * 0.5, -95, -50 + w(0.68), -198, -14 + wPed);
  ctx.bezierCurveTo(-235, -35 + wPed, -276, -77 + wTail, tailX, -98 + wTail);
  ctx.stroke();

  // Soft teal rim on tail trailing edge
  ctx.strokeStyle = 'rgba(120, 240, 224, 0.36)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(tailX + 2, -96 + wTail);
  ctx.bezierCurveTo(-276, -58 + wTail * 0.9, -250, -22 + wTail * 0.65, -240, 0 + wTail * 0.55);
  ctx.bezierCurveTo(-250, 20 + wTail * 0.65, -266, 50 + wTail * 0.85, tailX + 22, 72 + wTail * 0.85);
  ctx.stroke();

  // Subtle caustic flecks on upper back
  for (let i = 0; i < 9; i++) {
    const u = 0.16 + i * 0.08;
    const cx = 240 - i * 44;
    const cy = -44 + Math.sin(i * 1.9 + t * 1.6) * 8 + w(u) * 0.5;
    const r = 10 + (i % 3) * 5;
    const cGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    cGrad.addColorStop(0, 'rgba(165, 255, 240, 0.26)');
    cGrad.addColorStop(1, 'rgba(165, 255, 240, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.5, r * 0.65, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Light speckles atop body
  ctx.fillStyle = 'rgba(185, 255, 244, 0.34)';
  for (let i = 0; i < 18; i++) {
    const sx = 225 - i * 21;
    const u = (305 - sx) / 610;
    const sy = -42 + Math.sin(i * 2.3) * 12 + w(u) * 0.5;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.1 + (i % 3) * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle speckled skin along flank transition
  ctx.fillStyle = 'rgba(20, 62, 77, 0.22)';
  for (let i = 0; i < 22; i++) {
    const sx = 210 - i * 16;
    const u = (305 - sx) / 610;
    const sy = 14 + Math.sin(i * 2.7) * 9 + w(u) * 0.55;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.3 + (i % 3) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end body clip

  // 6. Subtle gills (5 curved slits)
  for (let i = 0; i < 5; i++) {
    const gx = 172 - i * 8.5;
    const gy = 2 + i * 0.8 + w(0.24) * 0.3;
    const gh = 22 - i * 1.4;
    ctx.strokeStyle = 'rgba(10, 34, 44, 0.48)';
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh * 0.5);
    ctx.quadraticCurveTo(gx - 5, gy, gx - 1, gy + gh * 0.5);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(248, 242, 226, 0.35)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(gx + 1.8, gy - gh * 0.45);
    ctx.quadraticCurveTo(gx - 3.2, gy, gx + 0.8, gy + gh * 0.45);
    ctx.stroke();
  }

  // 7. Gentle curved smile (no teeth)
  ctx.strokeStyle = '#153442';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(286, 17);
  ctx.quadraticCurveTo(266, 29, 244, 21);
  ctx.stroke();

  // Soft cheek dimple
  ctx.fillStyle = 'rgba(235, 165, 145, 0.35)';
  ctx.beginPath();
  ctx.ellipse(240, 12, 8, 4.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // 8. Dimensional glossy cute near-black eye & eyelid with glints
  const ex = 232;
  const ey = -14;
  ctx.save();
  ctx.translate(ex, ey);

  // Soft recessed socket
  ctx.fillStyle = 'rgba(8, 28, 36, 0.35)';
  ctx.beginPath();
  ctx.arc(0, 1, 13.5, 0, Math.PI * 2);
  ctx.fill();

  // Near-black glossy eyeball
  const eyeGrad = ctx.createRadialGradient(-3, -4, 2, 0, 0, 12);
  eyeGrad.addColorStop(0, '#1e3542');
  eyeGrad.addColorStop(0.55, '#0b1820');
  eyeGrad.addColorStop(1, '#040a0e');
  ctx.fillStyle = eyeGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
  ctx.fill();

  // Soft mint-teal lower bounce light
  ctx.fillStyle = 'rgba(130, 245, 225, 0.38)';
  ctx.beginPath();
  ctx.ellipse(1, 6.5, 6.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp glossy glints
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-3.8, -4.2, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(210, 255, 248, 0.9)';
  ctx.beginPath();
  ctx.arc(4.2, 2.8, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Upper sculpted eyelid
  ctx.strokeStyle = '#1b586b';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 12, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.restore();

  // 9. Near pectoral fin (in front, sculpted 3D)
  ctx.save();
  ctx.translate(104, 34 + w(0.35) * 0.4);
  ctx.rotate(flapNear);
  const nearGrad = ctx.createLinearGradient(10, -8, -88, 86);
  nearGrad.addColorStop(0, '#277a8c');
  nearGrad.addColorStop(0.45, '#195466');
  nearGrad.addColorStop(1, '#0e313d');
  ctx.fillStyle = nearGrad;
  ctx.beginPath();
  ctx.moveTo(16, -6);
  ctx.bezierCurveTo(-14, 28, -56, 68, -104, 84);
  ctx.bezierCurveTo(-76, 52, -46, 18, -26, -12);
  ctx.closePath();
  ctx.fill();

  // Near fin rim highlight
  ctx.strokeStyle = 'rgba(155, 255, 238, 0.48)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(12, -2);
  ctx.bezierCurveTo(-18, 30, -56, 66, -98, 81);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function ocean(img) {
  const W = 1280, H = 960;
  let fg = null;

  function buildFg() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, W, H);
    const id = g.getImageData(0, 0, W, H);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      const lum = 0.299 * r + 0.587 * gr + 0.114 * b;
      const warm = (r + gr) * 0.5 - b * 0.42;
      const score = lum * 0.85 + Math.max(0, warm) * 0.9;
      let a = (score - 46) / 34;
      a = a < 0 ? 0 : a > 1 ? 1 : a * a * (3 - 2 * a);
      d[i + 3] = Math.round(a * 255);
    }
    g.putImageData(id, 0, 0);

    // Seal dark interior regions (solar panels, station, robot visor) without hard edges
    const m = document.createElement('canvas');
    m.width = W;
    m.height = H;
    const mg = m.getContext('2d');
    mg.save();
    mg.filter = 'blur(2.5px)';
    mg.fillStyle = '#fff';
    // Left & right solar panels
    mg.beginPath();
    mg.moveTo(334, 160); mg.lineTo(444, 116); mg.lineTo(532, 330); mg.lineTo(420, 374);
    mg.closePath();
    mg.moveTo(450, 112); mg.lineTo(558, 72); mg.lineTo(648, 284); mg.lineTo(538, 326);
    mg.closePath();
    mg.fill();
    // Main station sphere & robot helmet/visor
    mg.beginPath();
    mg.arc(775, 420, 198, 0, Math.PI * 2);
    mg.arc(395, 415, 98, 0, Math.PI * 2);
    mg.fill();
    mg.restore();

    mg.globalCompositeOperation = 'source-in';
    mg.drawImage(img, 0, 0, W, H);
    g.drawImage(m, 0, 0);
    return c;
  }

  const bubbles = Array.from({ length: 18 }, (_, i) => {
    const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const f = s - Math.floor(s);
    const s2 = Math.sin(i * 93.989 + 19.13) * 24634.6345;
    const f2 = s2 - Math.floor(s2);
    return {
      x: 70 + f * (W - 140),
      y0: f2 * H,
      r: 3.2 + (i % 5) * 1.45 + f * 2.1,
      spd: 14 + (i % 6) * 5.2 + f2 * 7,
      wob: 6 + (i % 4) * 3.5,
      freq: 0.45 + f * 0.55,
      ph: f2 * Math.PI * 2,
      al: 0.24 + (i % 3) * 0.08
    };
  });

  return function (ctx, t, S) {
    if (!fg && img && img.complete && img.width) fg = buildFg();
    ctx.save();

    // Distant shark behind foreground occluders
    if (S && S.far && typeof shark === 'function') {
      ctx.save();
      ctx.globalAlpha = 0.62;
      shark(ctx, S.x, S.y, S.dir, S.scale, t);
      ctx.restore();
      if (fg) {
        ctx.save();
        ctx.drawImage(fg, 0, 0);
        ctx.restore();
      }
    }

    // Original-style ocean wash gradient
    const wash = ctx.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, 'rgba(16,110,130,.20)');
    wash.addColorStop(0.55, 'rgba(6,60,96,.26)');
    wash.addColorStop(1, 'rgba(4,38,72,.34)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);

    // Slowly moving mint diagonal dappled light shafts from surface
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const drift = Math.sin(t * (0.11 + i * 0.025) + i * 1.4) * 55;
      const sx = 140 + i * 245 + drift;
      const w = 130 + (i % 3) * 45;
      const ex = sx + 280;
      const sh = ctx.createLinearGradient(sx, 0, ex, H * 0.78);
      const a = 0.055 + 0.022 * Math.sin(t * 0.35 + i * 1.9);
      sh.addColorStop(0, `rgba(155,250,225,${a.toFixed(3)})`);
      sh.addColorStop(0.45, `rgba(110,225,205,${(a * 0.45).toFixed(3)})`);
      sh.addColorStop(1, 'rgba(60,170,175,0)');
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.moveTo(sx - w * 0.5, 0);
      ctx.lineTo(sx + w * 0.5, 0);
      ctx.lineTo(ex + w * 1.15, H * 0.82);
      ctx.lineTo(ex - w * 0.75, H * 0.82);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 18 delicate glass bubbles rising at varying speeds
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      const y = H - ((b.y0 + t * b.spd) % (H + 40)) + 20;
      const x = b.x + Math.sin(t * b.freq + b.ph) * b.wob;
      const rg = ctx.createRadialGradient(
        x - b.r * 0.32, y - b.r * 0.32, b.r * 0.08,
        x, y, b.r
      );
      rg.addColorStop(0, `rgba(235,255,248,${(b.al * 1.35).toFixed(3)})`);
      rg.addColorStop(0.55, `rgba(145,235,220,${(b.al * 0.25).toFixed(3)})`);
      rg.addColorStop(0.88, `rgba(195,250,238,${(b.al * 0.85).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(140,220,215,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255,252,240,${(b.al * 1.6).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x - b.r * 0.35, y - b.r * 0.35, Math.max(0.9, b.r * 0.18), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };
}

function observer(img) {
  const mk = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  };

  const ANG = Math.atan2(348 - 374, 416 - 353);
  const EYES = [
    { x: 353, y: 374, rx: 19, ry: 22 },
    { x: 416, y: 348, rx: 18, ry: 21 }
  ];

  // Cached curved eye sprite with mint crescent & specular glints
  const [eyeC, eg] = mk(56, 64);
  eg.translate(28, 32);
  eg.save();
  eg.beginPath();
  eg.ellipse(0, 0, 17, 20, 0, 0, Math.PI * 2);
  eg.clip();

  const baseG = eg.createRadialGradient(-3, -6, 2, 0, 2, 22);
  baseG.addColorStop(0, '#16394c');
  baseG.addColorStop(0.65, '#0b202f');
  baseG.addColorStop(1, '#06131d');
  eg.fillStyle = baseG;
  eg.fillRect(-20, -24, 40, 48);

  // Soft mint-teal lower crescent glow
  const mintG = eg.createRadialGradient(0, 13, 2, 0, 12, 16);
  mintG.addColorStop(0, 'rgba(168, 244, 226, 0.92)');
  mintG.addColorStop(0.55, 'rgba(104, 212, 196, 0.45)');
  mintG.addColorStop(1, 'rgba(40, 110, 120, 0)');
  eg.fillStyle = mintG;
  eg.beginPath();
  eg.ellipse(0, 11, 14, 10, 0, 0, Math.PI * 2);
  eg.fill();

  // Subtle violet-blue inner reflection
  eg.fillStyle = 'rgba(138, 128, 210, 0.25)';
  eg.beginPath();
  eg.ellipse(0, 5, 13, 4, 0, 0, Math.PI * 2);
  eg.fill();

  // Primary bright teardrop/oval specular glint
  const glintG = eg.createRadialGradient(-2, -9, 1, -2, -8, 8);
  glintG.addColorStop(0, '#ffffff');
  glintG.addColorStop(0.7, 'rgba(226, 255, 248, 0.92)');
  glintG.addColorStop(1, 'rgba(170, 245, 230, 0)');
  eg.fillStyle = glintG;
  eg.beginPath();
  eg.ellipse(-2, -8, 5.5, 7, -0.15, 0, Math.PI * 2);
  eg.fill();

  // Tiny secondary glint
  eg.fillStyle = 'rgba(220, 255, 248, 0.55)';
  eg.beginPath();
  eg.arc(6, -3, 1.7, 0, Math.PI * 2);
  eg.fill();
  eg.restore();

  // Cached soft 3D mint-ceramic foliage frond
  const [frondC, fg] = mk(36, 48);
  fg.translate(18, 44);
  const drawLeaf = (x, y, rx, ry, rot) => {
    fg.save();
    fg.translate(x, y);
    fg.rotate(rot);
    const lg = fg.createLinearGradient(-rx, -ry, rx, ry);
    lg.addColorStop(0, '#c8f0dd');
    lg.addColorStop(0.55, '#7ec8ae');
    lg.addColorStop(1, '#3b7c6e');
    fg.fillStyle = lg;
    fg.beginPath();
    fg.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    fg.fill();
    fg.restore();
  };
  drawLeaf(-5, -14, 4.2, 11, -0.32);
  drawLeaf(5, -12, 3.8, 10, 0.35);
  drawLeaf(0, -22, 4.5, 13, 0.04);

  // Deterministic rare plankton motes
  const motes = Array.from({ length: 14 }, (_, i) => ({
    x: ((i * 197 + 83) % 1180) + 50,
    y: ((i * 131 + 61) % 820) + 60,
    r: 1.4 + (i % 3) * 0.75,
    sp: 0.28 + (i % 5) * 0.09,
    ph: i * 1.73
  }));

  // Cached feathered head-front oval from img (ivory ring inner screen)
  const [faceC, fctx] = mk(180, 160);
  if (img) {
    fctx.save();
    fctx.translate(90, 80);
    fctx.drawImage(img, -375, -357);
    fctx.globalCompositeOperation = 'source-atop';
    fctx.fillStyle = 'rgba(18, 58, 72, 0.08)';
    fctx.fillRect(-90, -80, 180, 160);
    fctx.globalCompositeOperation = 'destination-in';
    fctx.rotate(-0.39);
    fctx.scale(78, 62);
    const fgMask = fctx.createRadialGradient(0, 0, 0.84, 0, 0, 1);
    fgMask.addColorStop(0, 'rgba(0,0,0,1)');
    fgMask.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.fillStyle = fgMask;
    fctx.beginPath();
    fctx.arc(0, 0, 1, 0, Math.PI * 2);
    fctx.fill();
    fctx.restore();
  }

  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

  return function (ctx, t, S) {
    ctx.save();

    // 1. Eye tracking, subtle widening, neck tilt & blink
    const restX = Math.sin(t * 0.7) * 2.0;
    const restY = Math.cos(t * 0.5) * 1.1;
    let tx = restX;
    let ty = restY;
    let widen = 1;
    let neckTilt = 0;

    if (S) {
      const dx = S.x - 385;
      const dy = S.y - 361;
      const dist = Math.hypot(dx, dy) || 1;
      const env = Math.sin(Math.PI * clamp(S.u ?? 0.5, 0, 1));
      const reach = S.far ? 0.55 : 1;
      const gx = clamp((dx / dist) * 8 * reach, -8, 8);
      const gy = clamp((dy / dist) * 5 * reach, -5, 5);
      tx = restX + (gx - restX) * env;
      ty = restY + (gy - restY) * env;
      widen = 1 + (S.far ? 0.03 : 0.07) * env;
      neckTilt = clamp((S.x - 375) / 280, -1, 1) * (2.1 * Math.PI / 180) * env;
    }

    const bPhase = t % 4.6;
    const blink =
      bPhase > 4.32
        ? 0.08 + 0.92 * Math.abs(Math.cos(((bPhase - 4.32) / 0.28) * Math.PI))
        : 1;

    ctx.save();
    ctx.translate(375, 357);
    ctx.rotate(neckTilt);
    ctx.drawImage(faceC, -90, -80);
    ctx.translate(-375, -357);

    for (let i = 0; i < 2; i++) {
      const e = EYES[i];
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(ANG);

      // True cutout mask matching dark visor gradient
      ctx.beginPath();
      ctx.ellipse(0, 0, e.rx, e.ry, 0, 0, Math.PI * 2);
      ctx.clip();

      const vg = ctx.createRadialGradient(-2, -4, 2, 0, 0, e.ry + 4);
      vg.addColorStop(0, '#133144');
      vg.addColorStop(0.7, '#0c2231');
      vg.addColorStop(1, '#081722');
      ctx.fillStyle = vg;
      ctx.fillRect(-e.rx - 2, -e.ry - 2, (e.rx + 2) * 2, (e.ry + 2) * 2);

      // Shifted, widened, blinking eye sprite
      ctx.save();
      const cosA = Math.cos(-ANG);
      const sinA = Math.sin(-ANG);
      const lx = tx * cosA - ty * sinA;
      const ly = tx * sinA + ty * cosA;
      ctx.translate(lx, ly);
      ctx.scale(widen, widen * blink);
      ctx.drawImage(eyeC, -28, -32);
      ctx.restore();

      ctx.restore();
    }

    ctx.restore();

    // 2. Restrained soft light caustic on helmet & chest heart glow
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const cShift = Math.sin(t * 0.9) * 10;
    const helmG = ctx.createRadialGradient(
      345 + cShift,
      275,
      8,
      365 + cShift,
      295,
      95
    );
    helmG.addColorStop(0, 'rgba(215, 255, 245, 0.11)');
    helmG.addColorStop(0.5, 'rgba(150, 235, 220, 0.05)');
    helmG.addColorStop(1, 'rgba(120, 220, 210, 0)');
    ctx.fillStyle = helmG;
    ctx.beginPath();
    ctx.ellipse(368, 298, 92, 68, -0.35, 0, Math.PI * 2);
    ctx.fill();

    const chestA = 0.12 + 0.06 * Math.sin(t * 2.1);
    const chestG = ctx.createRadialGradient(393, 488, 2, 393, 488, 34);
    chestG.addColorStop(0, `rgba(195, 255, 235, ${chestA})`);
    chestG.addColorStop(1, 'rgba(130, 230, 205, 0)');
    ctx.fillStyle = chestG;
    ctx.beginPath();
    ctx.arc(393, 488, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Subtle animated foliage sway at (590, 596) and (310, 666)
    const plants = [
      { x: 590, y: 596, s: 0.95, ph: 0.2 },
      { x: 310, y: 666, s: 0.85, ph: 1.9 }
    ];
    for (let i = 0; i < plants.length; i++) {
      const p = plants[i];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.sin(t * 1.35 + p.ph) * 0.075);
      ctx.scale(p.s, p.s);
      ctx.globalAlpha = 0.72;
      ctx.drawImage(frondC, -18, -44);
      ctx.restore();
    }

    // 4. Rare drifting plankton motes
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      const mx = (m.x + Math.sin(t * m.sp + m.ph) * 22 + t * 4) % 1280;
      const my = (m.y + Math.cos(t * m.sp * 0.8 + m.ph) * 16 - t * 3 + 960) % 960;
      const a = 0.14 + 0.14 * Math.sin(t * 1.6 + m.ph);
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 3.5);
      mg.addColorStop(0, `rgba(210, 255, 240, ${a})`);
      mg.addColorStop(1, 'rgba(130, 225, 210, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, m.r * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
  };
}

function life(ctx, t, S, J, F) {
  function drawFish(x, y, ang, sc, pal, phase, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(sc, sc);
    ctx.globalAlpha = alpha;

    const flutter = Math.sin(phase) * 0.35;
    const finFlutter = Math.sin(phase * 1.3 + 0.8) * 0.28;

    // Soft atmospheric glow
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
    glow.addColorStop(0, pal.glow);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();

    // Tail fin (translucent, fluttering)
    ctx.save();
    ctx.translate(-12, 0);
    ctx.rotate(flutter);
    const tailGrad = ctx.createLinearGradient(0, 0, -14, 0);
    tailGrad.addColorStop(0, pal.fin);
    tailGrad.addColorStop(1, 'rgba(255,255,255,0.12)');
    ctx.fillStyle = tailGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-8, -10, -14, -7);
    ctx.quadraticCurveTo(-9, 0, -14, 7);
    ctx.quadraticCurveTo(-8, 10, 0, 0);
    ctx.fill();
    ctx.restore();

    // Dorsal fin
    ctx.save();
    ctx.translate(-2, -6);
    ctx.rotate(finFlutter * 0.5);
    ctx.fillStyle = pal.fin;
    ctx.beginPath();
    ctx.moveTo(-6, 1);
    ctx.quadraticCurveTo(-1, -8, 5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3D ceramic-like body
    const bodyGrad = ctx.createRadialGradient(4, -3, 1.5, 0, 0, 15);
    bodyGrad.addColorStop(0, pal.hi);
    bodyGrad.addColorStop(0.55, pal.mid);
    bodyGrad.addColorStop(1, pal.deep);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.bezierCurveTo(10, -9, -6, -9, -13, 0);
    ctx.bezierCurveTo(-6, 9, 10, 9, 14, 0);
    ctx.fill();

    // Soft rim highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(11, -2);
    ctx.quadraticCurveTo(1, -6.5, -8, -3);
    ctx.stroke();

    // Pectoral fin
    ctx.save();
    ctx.translate(2, 2);
    ctx.rotate(finFlutter);
    ctx.fillStyle = pal.fin;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-6, 3, -4, 7);
    ctx.quadraticCurveTo(1, 5, 0, 0);
    ctx.fill();
    ctx.restore();

    // Eye with catchlight
    ctx.fillStyle = '#132430';
    ctx.beginPath();
    ctx.arc(8.2, -1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8fffb';
    ctx.beginPath();
    ctx.arc(8.8, -2.1, 0.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawJellyfish(x, y, u, dir) {
    ctx.save();
    ctx.translate(x, y);
    const tilt = Math.sin(u * Math.PI * 4) * 0.08 * dir;
    ctx.rotate(tilt);

    const cycle = t * 2.1;
    const contract = Math.pow(0.5 + 0.5 * Math.sin(cycle), 1.6);
    const r = 70 * (0.86 + 0.14 * (1 - contract));
    const h = 54 * (0.88 + 0.22 * contract);
    const fade = Math.min(1, u * 8) * Math.min(1, (1 - u) * 8);
    ctx.globalAlpha = 0.92 * fade;

    // Atmospheric outer glow
    const aura = ctx.createRadialGradient(0, -10, 10, 0, 10, 130);
    aura.addColorStop(0, 'rgba(130, 245, 225, 0.22)');
    aura.addColorStop(0.5, 'rgba(110, 210, 235, 0.08)');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 10, 130, 0, Math.PI * 2);
    ctx.fill();

    // Trailing wavy filament tendrils
    for (let i = 0; i < 18; i++) {
      const frac = (i / 17) * 2 - 1;
      const bx = frac * (r * 0.86);
      const by = 4 + Math.cos(frac * 1.4) * 5;
      const len = 95 + (i % 4) * 28 + Math.sin(i * 2.1) * 18;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(195, 255, 242, 0.36)' : 'rgba(145, 230, 225, 0.24)';
      ctx.lineWidth = i % 4 === 0 ? 1.3 : 0.75;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      for (let s = 1; s <= 10; s++) {
        const p = s / 10;
        const wx = bx + Math.sin(t * 2.4 - p * 4.5 + i * 0.7) * (8 + p * 14) + frac * p * 10;
        const wy = by + p * len;
        ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }

    // 4 delicate frilled oral arms
    for (let a = 0; a < 4; a++) {
      const ox = (a - 1.5) * 12;
      ctx.strokeStyle = 'rgba(220, 255, 248, 0.42)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ox, 6);
      for (let s = 1; s <= 8; s++) {
        const p = s / 8;
        const ax = ox + Math.sin(t * 2.0 - p * 3.8 + a * 1.3) * (10 + p * 8);
        const ay = 6 + p * 82;
        ctx.lineTo(ax, ay);
      }
      ctx.stroke();
    }

    // Translucent 3D bell dome
    const bellGrad = ctx.createRadialGradient(-r * 0.25, -h * 0.55, 4, 0, -h * 0.2, r * 1.15);
    bellGrad.addColorStop(0, 'rgba(235, 255, 250, 0.62)');
    bellGrad.addColorStop(0.45, 'rgba(150, 238, 222, 0.34)');
    bellGrad.addColorStop(0.85, 'rgba(95, 195, 210, 0.26)');
    bellGrad.addColorStop(1, 'rgba(175, 255, 240, 0.52)');
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.moveTo(-r, 4);
    ctx.bezierCurveTo(-r * 0.96, -h * 1.15, r * 0.96, -h * 1.15, r, 4);
    // Wavy frilled rim
    const lobes = 12;
    for (let i = lobes; i >= 0; i--) {
      const lx = -r + (i / lobes) * (2 * r);
      const ly = 4 + Math.sin(i * Math.PI + t * 4.0) * 4.5 + Math.cos((i / lobes - 0.5) * Math.PI) * 5;
      ctx.lineTo(lx, ly);
    }
    ctx.closePath();
    ctx.fill();

    // Rim luminous edge
    ctx.strokeStyle = 'rgba(210, 255, 246, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 4 internal glowing petal organs
    for (let p = 0; p < 4; p++) {
      const pa = (p / 4) * Math.PI * 2 + 0.4 + Math.sin(t * 0.8) * 0.08;
      const px = Math.cos(pa) * (r * 0.24);
      const py = -h * 0.42 + Math.sin(pa) * (h * 0.14);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(pa);
      const pg = ctx.createRadialGradient(0, 0, 1, 0, 0, 14);
      pg.addColorStop(0, 'rgba(255, 242, 225, 0.85)');
      pg.addColorStop(0.55, 'rgba(165, 255, 232, 0.5)');
      pg.addColorStop(1, 'rgba(120, 230, 220, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Specular ceramic-glass highlight on bell
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -h * 0.56, r * 0.26, h * 0.13, -0.38, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Palettes: mint, peach, pale gold
  const palettes = [
    { hi: '#e8fff7', mid: '#9de3cc', deep: '#4fa394', fin: 'rgba(195,255,238,0.68)', glow: 'rgba(145,245,220,0.22)' },
    { hi: '#fff1e8', mid: '#f5b89d', deep: '#c7765e', fin: 'rgba(255,212,188,0.68)', glow: 'rgba(255,190,160,0.22)' },
    { hi: '#fffbe6', mid: '#f2dc9b', deep: '#bfa054', fin: 'rgba(255,240,185,0.68)', glow: 'rgba(250,225,145,0.22)' }
  ];

    // 1. Main school of 5 tropical fish gliding around x210..480, y535..635
  const baseCx = 345 + Math.sin(t * 0.42) * 82;
  const baseCy = 585 + Math.sin(t * 0.68 + 0.7) * 26;
  const offsets = [
    { dx: 0, dy: 0, sc: 1.05, pal: 0, ph: 0 },
    { dx: -34, dy: -22, sc: 0.88, pal: 1, ph: 1.2 },
    { dx: -28, dy: 24, sc: 0.92, pal: 2, ph: 2.5 },
    { dx: -64, dy: -10, sc: 0.78, pal: 0, ph: 3.7 },
    { dx: -58, dy: 16, sc: 0.82, pal: 1, ph: 4.9 }
  ];

  let react = 0;
  if (S && !S.far) {
    const hd = Math.abs(S.x + S.dir * 45 - baseCx);
    const u = Math.max(0, Math.min(1, (620 - hd) / 250));
    react = u * u * (3 - 2 * u);
  }

  for (let i = 0; i < 5; i++) {
    const o = offsets[i];
    const px = t * 0.42 + o.ph * 0.28;
    const py = t * 0.68 + 0.7 + o.ph * 0.3;
    let fx = 345 + Math.sin(px) * 82 + o.dx + Math.sin(t * 1.1 + o.ph) * 10;
    let fy = 585 + Math.sin(py) * 26 + o.dy + Math.cos(t * 1.3 + o.ph) * 8;
    const vx = Math.cos(px) * 34 + Math.cos(t * 1.1 + o.ph) * 11;
    let vy = Math.cos(py) * 17 - Math.sin(t * 1.3 + o.ph) * 10;

    if (react > 0) {
      const bob = Math.sin(t * 1.4 + o.ph) * 5;
      const targetY = (i < 3 ? [452, 472, 490][i] : (i === 3 ? 784 : 816)) + bob;
      fy = fy * (1 - react) + targetY * react;
      if (i < 3) {
        const targetX = baseCx + (i - 1) * 42;
        fx = fx * (1 - react) + targetX * react;
      }
    }

    fx = Math.max(195, Math.min(495, fx));
    fy = Math.max(380, Math.min(820, fy));
    const rawFlip = Math.tanh(vx * 0.16);
    const flipX = (rawFlip >= 0 ? 1 : -1) * Math.max(0.33, Math.abs(rawFlip));
    const tilt = Math.max(-0.55, Math.min(0.55, Math.atan2(vy, Math.max(22, Math.abs(vx)))));

    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(flipX, 1);
    drawFish(0, 0, tilt, o.sc, palettes[o.pal], t * 8.5 + o.ph, 0.96);
    ctx.restore();
  }

  // 2. Extra small fish school rapid crossing in 6s
  if (F) {
    const u = Math.max(0, Math.min(1, F.u));
    const dir = F.dir >= 0 ? 1 : -1;
    const leadX = dir > 0 ? -40 + u * 1500 : 1320 - u * 1500;
    const leadY = 500 + Math.sin(u * Math.PI * 2.5) * 45;
    const tilt = Math.cos(u * Math.PI * 2.5) * 0.14;
    for (let i = 0; i < 7; i++) {
      const ex = leadX - dir * (i * 22 + (i % 2) * 10);
      const ey = leadY + ((i % 3) - 1) * 18 + Math.sin(t * 6 + i) * 5;
      ctx.save();
      ctx.translate(ex, ey);
      ctx.scale(dir, 1);
      drawFish(0, 0, tilt, 0.62 + (i % 3) * 0.08, palettes[i % 3], t * 14 + i * 1.1, 0.9);
      ctx.restore();
    }
  }

  // 3. Luminescent moon jellyfish rising gracefully y1080..-380 over 14s
  if (J) {
    const u = Math.max(0, Math.min(1, J.u));
    const dir = J.dir >= 0 ? 1 : -1;
    const jx = (dir > 0 ? 130 : 1130) + Math.sin(u * Math.PI * 3) * 26;
    const jy = 1080 - u * 1460;
    drawJellyfish(jx, jy, u, dir);
  }
}

function makeScene(img) {
  const oc = ocean(img);
  const ob = observer(img);
  return (ctx, t, e) => {
    let S = null, J = null, F = null;
    if (e) {
      if (e.kind === 'S') {
        const u = Math.max(0, Math.min(1, e.u));
        const x = e.dir > 0 ? -340 + 1960 * u : 1620 - 1960 * u;
        const y = (e.far ? 168 : 640) + Math.sin(t * 1.4 + u * 6.283) * (e.far ? 10 : 15);
        S = { ...e, scale: e.far ? 0.59 : 0.97, x, y };
      } else if (e.kind === 'J') {
        J = { ...e };
      } else if (e.kind === 'F') {
        F = { ...e };
      }
    }
    ctx.save();
    ctx.drawImage(img, 0, 0);
    oc(ctx, t, S);
    ob(ctx, t, S);
    life(ctx, t, S, J, F);
    if (S && !S.far) shark(ctx, S.x, S.y, S.dir, S.scale, t);
    ctx.restore();
  };
}

function directions(rand=Math.random){let prev=0,n=0;return ()=>{const dir=n>=2?-prev:(rand()<.5?-1:1);n=dir===prev?n+1:1;prev=dir;return dir}}
const sharkSide=directions();
function plan(rand=Math.random){let seq=[],start=2,i=0;return t=>{while(start<=t){const kind='SFJF'[i++%4],d=kind==='S'?8+rand()*4:kind==='J'?14:6;seq.push({kind,start,d,far:rand()<.42,dir:kind==='S'?sharkSide():(rand()<.5?-1:1)});start+=d+3+rand()*10;if(seq.length>8)seq.shift()}const e=seq.at(-1);return e&&t>=e.start&&t<e.start+e.d?{...e,u:(t-e.start)/e.d}:null}}
const choose=plan();let elapsed=0;
let stop=()=>{}, cached, source;
function install(root,art){
 stop();
 const c=root.querySelector('canvas[data-grok-g2]');if(!c||!art?.grok)return;
 let live=true,id=0,obs,last=-1,t=elapsed,shown=false;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function wake(){if(live&&shown&&!id&&!reduce.matches&&!c.closest('.sleeping'))id=requestAnimationFrame(frame)}
 function frame(now){id=0;if(!live||!shown||!c.isConnected||reduce.matches||c.closest('.sleeping'))return;
 if(last<0||now-last>=32){if(last>=0)t=(t+Math.min(60,now-last)/1000);elapsed=t;last=now;paint(t)}wake()}
 let paint;
 stop=()=>{live=false;cancelAnimationFrame(id);obs?.disconnect();reduce.removeEventListener('change',wake)};
 if(!cached||source!==art.grok){source=art.grok;const img=new Image();img.src=source;cached=img.decode().then(()=>makeScene(img))}
 cached.then(draw=>{if(!live||!c.isConnected)return;const g=c.getContext('2d');paint=s=>{g.save();try{draw(g,s,choose(s))}finally{g.restore()}};paint(t);c.style.visibility='visible';
 obs=new IntersectionObserver(([e])=>{shown=e.isIntersecting;last=-1;wake()});obs.observe(c);reduce.addEventListener('change',wake)
 }).catch(()=>{if(live){stop();cached=null;c.style.visibility='hidden'}});
}
window.GrokG2={install,stop:()=>stop()};
})();