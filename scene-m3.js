(()=>{
'use strict';


function skyLayer() {
  const p1 = new Path2D('M141 363 C155 208 275 83 461 100 L452 434 Z');
  const p2 = new Path2D('M523 119 Q621 148 700 243 L744 505 L511 451 Z');

  const mkCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };

  // Deterministic painterly sky grain
  const nCan = mkCanvas(128, 128);
  const nCtx = nCan.getContext('2d');
  let seed = 42197;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 2400; i++) {
    const x = rnd() * 128;
    const y = rnd() * 128;
    nCtx.fillStyle = rnd() > 0.5 ? 'rgba(255,248,236,0.045)' : 'rgba(65,102,155,0.045)';
    nCtx.fillRect(x, y, 2, 2);
  }

  // Volumetric cumulus sprite builder
  const makeCloud = (w, h, puffs, blur) => {
    const c = mkCanvas(w, h);
    const g = c.getContext('2d');
    const drawPuffs = (dx, dy, c0, c1, scale = 1) => {
      for (const [px, py, rx, ry] of puffs) {
        g.save();
        g.translate(px + dx, py + dy);
        g.scale(rx * scale, ry * scale);
        const grad = g.createRadialGradient(0, 0, 0.1, 0, 0, 1);
        grad.addColorStop(0, c0);
        grad.addColorStop(0.65, c1);
        grad.addColorStop(1, 'rgba(247,239,226,0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(0, 0, 1, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    };
    g.filter = `blur(${blur}px)`;
    drawPuffs(0, 10, 'rgba(204,185,173,0.85)', 'rgba(204,185,173,0.35)', 1.02);
    drawPuffs(0, 2, 'rgba(235,220,203,0.92)', 'rgba(235,220,203,0.45)', 0.96);
    drawPuffs(-4, -8, 'rgba(251,244,232,0.98)', 'rgba(245,235,220,0.55)', 0.88);
    g.filter = 'none';
    return c;
  };

  // Primary cloud: ~168x90 radius -> 380x220 sprite
  const cloud1 = makeCloud(380, 220, [
    [190, 108, 72, 54],
    [132, 122, 58, 44],
    [248, 126, 62, 42],
    [92, 138, 44, 30],
    [296, 140, 46, 28],
    [168, 86, 52, 42],
    [222, 98, 48, 38]
  ], 3.5);

  // Secondary smaller cloud layer
  const cloud2 = makeCloud(240, 140, [
    [120, 72, 48, 34],
    [82, 82, 38, 26],
    [158, 82, 40, 26],
    [114, 58, 34, 26]
  ], 2.5);

  let noisePat = null;
  let skyGrad = null;

  return function (ctx, t) {
    ctx.save();
    ctx.translate(820, 120);
    ctx.scale(1 / 3, 1 / 3);

    if (!skyGrad) {
      skyGrad = ctx.createLinearGradient(0, 85, 0, 505);
      skyGrad.addColorStop(0, '#6694cb');
      skyGrad.addColorStop(0.55, '#7da8d9');
      skyGrad.addColorStop(1, '#98bfe4');
      noisePat = ctx.createPattern(nCan, 'repeat');
    }

    const u = (((t % 10) + 10) % 10) / 10;
    const x1Start = 240 + u * 410;
    const x2Start = 660 + u * 310;

    const drawPane = (path) => {
      ctx.save();
      ctx.clip(path);

      // Opaque warm blue sky + grain
      ctx.fillStyle = skyGrad;
      ctx.fillRect(120, 80, 650, 440);
      ctx.fillStyle = noisePat;
      ctx.fillRect(120, 80, 650, 440);

      // Second layer smaller clouds (period 310)
      let x2 = x2Start;
      while (x2 > 20) x2 -= 310;
      for (; x2 < 880; x2 += 310) {
        ctx.drawImage(cloud2, x2 - 120, 403 - 70);
      }

      // Primary cumulus clouds (period 410)
      let x1 = x1Start;
      while (x1 > -60) x1 -= 410;
      for (; x1 < 960; x1 += 410) {
        ctx.drawImage(cloud1, x1 - 190, 285 - 110);
      }

      ctx.restore();
    };

    drawPane(p1);
    drawPane(p2);

    ctx.restore();
  };
}

function makeScene(img) {
  const W = 1280, H = 960, TAU = Math.PI * 2;
  const mk = (w = W, h = H) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return [c, c.getContext('2d')];
  };
  const P = d => new Path2D(d);
  const headPath = P('M432 366 Q434 347 447 335 L435 315 A12 12 0 1 1 445 309 L455 328 L473 315 Q457 317 466 300 C500 258 593 291 577 327 L572 326 L583 342 Q603 353 589 385 Q586 437 500 436 Q460 435 440 417 Q409 408 432 366Z');
  const brushPath = P('M490 436 Q505 446 518 466 Q530 472 527 482 L543 497 L537 497 L524 487 Q515 504 483 493 Q463 477 483 459 L503 462 Z');
  const panes = [
    P('M868 239 Q883 149 973 154 L970 265Z'),
    P('M996 161 Q1034 174 1051 204 L1065 287 L991 269Z')
  ];

  const [baseC, base] = mk();
  base.drawImage(img, 0, 0, W, H);

  const sampleRGB = (cx, cy) => {
    const d = base.getImageData(cx - 1, cy - 1, 3, 3).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < 36; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    return `${(r / 9) | 0},${(g / 9) | 0},${(b / 9) | 0}`;
  };
  const eyeColL = sampleRGB(518, 370);
  const eyeColR = sampleRGB(548, 362);

const repair = (path, x0, y0, w, h) => {
  const [, mc] = mk(w, h);
  mc.translate(-x0, -y0);
  mc.fillStyle = mc.strokeStyle = '#fff';
  mc.lineWidth = 3;
  mc.lineCap = 'round';
  mc.lineJoin = 'round';
  mc.fill(path);
  mc.stroke(path);
  const m = mc.getImageData(0, 0, w, h).data;
  const id = base.getImageData(x0, y0, w, h);
  const d = id.data, n = w * h;
  const state = new Uint8Array(n);
  const r = new Float32Array(n), g = new Float32Array(n), b = new Float32Array(n);
  const red = new Int32Array(n), black = new Int32Array(n), q = new Int32Array(n);
  let nr = 0, nb = 0, qh = 0, qt = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x, a = p * 4;
      if (x > 0 && x < w - 1 && y > 0 && y < h - 1 && m[a + 3] >= 64) {
        if ((x + y) & 1) black[nb++] = p;
        else red[nr++] = p;
      } else {
        state[p] = 2;
        r[p] = d[a]; g[p] = d[a + 1]; b[p] = d[a + 2];
      }
    }
  }

  const seed = (idx, len) => {
    for (let k = 0; k < len; k++) {
      const p = idx[k];
      let sr = 0, sg = 0, sb = 0, c = 0;
      if (state[p - 1] === 2) { sr += r[p - 1]; sg += g[p - 1]; sb += b[p - 1]; c++; }
      if (state[p + 1] === 2) { sr += r[p + 1]; sg += g[p + 1]; sb += b[p + 1]; c++; }
      if (state[p - w] === 2) { sr += r[p - w]; sg += g[p - w]; sb += b[p - w]; c++; }
      if (state[p + w] === 2) { sr += r[p + w]; sg += g[p + w]; sb += b[p + w]; c++; }
      if (c) { r[p] = sr / c; g[p] = sg / c; b[p] = sb / c; state[p] = 1; q[qt++] = p; }
    }
  };
  seed(red, nr);
  seed(black, nb);

  const push = v => {
    if (state[v]) return;
    let sr = 0, sg = 0, sb = 0, c = 0;
    if (state[v - 1]) { sr += r[v - 1]; sg += g[v - 1]; sb += b[v - 1]; c++; }
    if (state[v + 1]) { sr += r[v + 1]; sg += g[v + 1]; sb += b[v + 1]; c++; }
    if (state[v - w]) { sr += r[v - w]; sg += g[v - w]; sb += b[v - w]; c++; }
    if (state[v + w]) { sr += r[v + w]; sg += g[v + w]; sb += b[v + w]; c++; }
    r[v] = sr / c; g[v] = sg / c; b[v] = sb / c;
    state[v] = 1;
    q[qt++] = v;
  };
  while (qh < qt) {
    const u = q[qh++];
    push(u - 1); push(u + 1); push(u - w); push(u + w);
  }

  const step = (idx, len) => {
    for (let k = 0; k < len; k++) {
      const i = idx[k];
      r[i] = 0.25 * (r[i - 1] + r[i + 1] + r[i - w] + r[i + w]);
      g[i] = 0.25 * (g[i - 1] + g[i + 1] + g[i - w] + g[i + w]);
      b[i] = 0.25 * (b[i - 1] + b[i + 1] + b[i - w] + b[i + w]);
    }
  };
  for (let pass = 0; pass < 100; pass++) {
    step(red, nr);
    step(black, nb);
  }

  for (let k = 0; k < qt; k++) {
    const i = q[k], a = i * 4;
    d[a] = r[i]; d[a + 1] = g[i]; d[a + 2] = b[i]; d[a + 3] = 255;
  }
  base.putImageData(id, x0, y0);
};

  repair(headPath, 398, 258, 220, 200);
  repair(brushPath, 450, 415, 116, 108);

  const [headC, headCtx] = mk(186, 166);
  headCtx.save();
  headCtx.translate(-416, -276);
  headCtx.clip(headPath);
  headCtx.drawImage(img, 0, 0, W, H);
  headCtx.restore();

  const [brushC, brushCtx] = mk(80, 74);
  brushCtx.save();
  brushCtx.translate(-468, -434);
  brushCtx.clip(brushPath);
  brushCtx.drawImage(img, 0, 0, W, H);
  brushCtx.restore();

  const ss = (a, b, x) => {
    const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

  const strokes = [
    [0, 0, 0, 4.2, 2.2, -0.025, 1.2],
    [0.5, -2.5, 0.015, 4.5, -0.8, -0.015, -1.0],
    [-1.2, 1.8, -0.01, 3.2, 3.8, 0.02, 0.9]
  ];
  const strokePose = (k, s) => {
    const [x0, y0, r0, x1, y1, r1, ay] = strokes[k];
    return [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + ay * Math.sin(s * Math.PI), r0 + (r1 - r0) * s];
  };
  const tipAt = ([bx, by, br]) => [
    514 + bx + 29 * Math.cos(br) - 17 * Math.sin(br),
    480 + by + 29 * Math.sin(br) + 17 * Math.cos(br)
  ];
  const clouds=skyLayer();
  return function (ctx, t) {
    const p = ((t % 10) + 10) % 10;
    const u = p / 10;
    ctx.drawImage(baseC, 0, 0);

    clouds(ctx,t);
    const bow = ss(0.2, 1.5, p) * (1 - ss(7.4, 9.0, p));
    ctx.save();
    ctx.translate(508 + bow * 1, 405 + bow * 6);
    ctx.rotate(bow * 0.051);
    ctx.drawImage(headC, -92, -129);
    if (bow > 0.02) {
      ctx.globalAlpha = bow;
      for (const [ex, ey, rgb] of [[1, -23, eyeColL], [51, -33, eyeColR]]) {
        const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 14);
        g.addColorStop(0, `rgba(${rgb},1)`);
        g.addColorStop(0.55, `rgba(${rgb},0.92)`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ex, ey, 14, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = '#e8eef5';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(1, -25, 6.5, 0.15, Math.PI - 0.35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(51, -35, 6.5, 0.15, Math.PI - 0.35);
      ctx.stroke();
    }
    ctx.restore();

    const prog = [ss(1.6, 3.1, p), ss(3.6, 5.1, p), ss(5.6, 7.1, p)];
    const inkAlpha = (1 - ss(8.0, 9.5, p)) * 0.42;
    if (inkAlpha > 0.01 && prog[0] > 0.01) {
      ctx.save();
      ctx.globalAlpha = inkAlpha;
      ctx.strokeStyle = '#4e5d6f';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let k = 0; k < 3; k++) {
        if (prog[k] <= 0.01) continue;
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
          const [tx, ty] = tipAt(strokePose(k, (i / 10) * prog[k]));
          i ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    let bPose = [0, 0, 0];
    if (p >= 1.6 && p < 3.1) bPose = strokePose(0, prog[0]);
    else if (p >= 3.1 && p < 3.6) bPose = lerp(strokePose(0, 1), strokePose(1, 0), ss(3.1, 3.6, p));
    else if (p >= 3.6 && p < 5.1) bPose = strokePose(1, prog[1]);
    else if (p >= 5.1 && p < 5.6) bPose = lerp(strokePose(1, 1), strokePose(2, 0), ss(5.1, 5.6, p));
    else if (p >= 5.6 && p < 7.1) bPose = strokePose(2, prog[2]);
    else if (p >= 7.1 && p < 7.8) bPose = lerp(strokePose(2, 1), [0, 0, 0], ss(7.1, 7.8, p));

    ctx.save();
    ctx.translate(514 + bPose[0], 480 + bPose[1]);
    ctx.rotate(bPose[2]);
    ctx.drawImage(brushC, -46, -46);
    ctx.restore();
  };
}
function upgrade(img, drawM1) {
  const mk = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };
  const ss = (a, b, x) => {
    const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

  // 1. Static patch for floor books & robot removal (origin 450, 676)
  const ox = 450, oy = 676, fixC = mk(120, 95), fx = fixC.getContext('2d');
  fx.drawImage(img, ox, oy, 120, 95, 0, 0, 120, 95);

  // Clone adjacent rug texture behind robot/books
  const cloneRug = (sx, sy, dx, dy, r) => {
    fx.save();
    fx.beginPath();
    fx.ellipse(dx - ox, dy - oy, r, r * 0.75, 0, 0, 7);
    fx.clip();
    fx.drawImage(img, sx - r, sy - r * 0.75, r * 2, r * 1.5, dx - ox - r, dy - oy - r * 0.75, r * 2, r * 1.5);
    fx.restore();
  };
  // Extend wood desk leg straight down to y730
  fx.drawImage(img, 491, 680, 25, 21, 491 - ox, 700 - oy, 25, 21);
  fx.drawImage(img, 491, 680, 25, 11, 491 - ox, 720 - oy, 25, 11);

  // Clone warm rug to right of leg (x516..543, y705..735), feathered at top and right
  const rw = 28, rh = 31, rc = document.createElement('canvas');
  rc.width = rw;
  rc.height = rh;
  const rg = rc.getContext('2d');
  rg.drawImage(img, 548, 706, rw, 35, 0, 0, rw, rh);
  rg.globalCompositeOperation = 'destination-in';
  const tg = rg.createLinearGradient(0, 0, 0, 3);
  tg.addColorStop(0, 'rgba(0,0,0,0)');
  tg.addColorStop(1, 'rgba(0,0,0,1)');
  rg.fillStyle = tg;
  rg.fillRect(0, 0, rw, rh);
  const rgt = rg.createLinearGradient(rw - 5, 0, rw, 0);
  rgt.addColorStop(0, 'rgba(0,0,0,1)');
  rgt.addColorStop(1, 'rgba(0,0,0,0)');
  rg.fillStyle = rgt;
  rg.fillRect(0, 0, rw, rh);
  fx.drawImage(rc, 516 - ox, 705 - oy);

  // Reconstruct top kraft book parallelogram
  const pts = [[475, 736], [520, 718], [560, 736], [514, 758]];
  const cx = 517.25, cy = 737.25;
  fx.save();
  fx.beginPath();
  pts.forEach((p, i) => (i ? fx.lineTo(p[0] - ox, p[1] - oy) : fx.moveTo(p[0] - ox, p[1] - oy)));
  fx.closePath();
  fx.clip();

  const bkG = fx.createLinearGradient(475 - ox, 730 - oy, 556 - ox, 745 - oy);
  bkG.addColorStop(0, '#9e8160');
  bkG.addColorStop(0.45, '#c2a785');
  bkG.addColorStop(1, '#dcc5a6');
  fx.fillStyle = bkG;
  fx.fillRect(470 - ox, 715 - oy, 95, 48);

  // Fine seeded paper noise
  const r1 = rng(4219);
  for (let i = 0; i < 420; i++) {
    fx.fillStyle = r1() > 0.5 ? 'rgba(255,245,230,0.09)' : 'rgba(65,45,25,0.08)';
    fx.fillRect(474 - ox + r1() * 88, 717 - oy + r1() * 42, 1.2, 1.2);
  }

  // Thin gold inset decorative stamped double border
  const drawInset = (k, lw) => {
    fx.beginPath();
    pts.forEach((p, i) => {
      const px = cx + (p[0] - cx) * k - ox;
      const py = cy + (p[1] - cy) * k - oy;
      i ? fx.lineTo(px, py) : fx.moveTo(px, py);
    });
    fx.closePath();
    fx.lineWidth = lw;
    fx.strokeStyle = 'rgba(198,162,92,0.72)';
    fx.stroke();
  };
  drawInset(0.84, 1);
  drawInset(0.75, 0.7);

  // Tiny gilded leaf sprig
  fx.save();
  fx.translate(cx - ox, cy - oy);
  fx.rotate(-0.35);
  fx.strokeStyle = 'rgba(205,170,96,0.8)';
  fx.lineWidth = 0.9;
  fx.beginPath();
  fx.moveTo(-8, 2);
  fx.quadraticCurveTo(0, -1, 9, -2);
  fx.stroke();
  fx.fillStyle = 'rgba(205,170,96,0.78)';
  [[-4, 0, -0.5], [1, -1.5, 0.4], [5, -1, -0.4], [1, 1.5, -0.6]].forEach(([lx, ly, la]) => {
    fx.beginPath();
    fx.ellipse(lx, ly, 2.4, 1.1, la, 0, 7);
    fx.fill();
  });
  fx.restore();
  fx.restore();

  // 2. Watercolor painting on easel (3 cached washes, 150x190, 14px margin)
  const W = 150, H = 190, M = 14;
  const washes = [mk(W, H), mk(W, H), mk(W, H)];
  const r2 = rng(8831);
  const washBlob = (g, x, y, rx, ry, col, a) => {
    g.save();
    g.globalAlpha = a;
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(x, y, rx, ry, (r2() - 0.5) * 0.5, 0, 7);
    g.fill();
    g.restore();
  };

  // Wash 1: Sky, peach sun, layered hazy muted blue mountains
  const g1 = washes[0].getContext('2d');
  g1.save();
  g1.beginPath();
  g1.rect(M, M, W - 2 * M, H - 2 * M);
  g1.clip();
  const sky = g1.createLinearGradient(0, M, 0, 115);
  sky.addColorStop(0, 'rgba(186,208,226,0.55)');
  sky.addColorStop(0.65, 'rgba(232,216,204,0.45)');
  sky.addColorStop(1, 'rgba(244,205,178,0.4)');
  g1.fillStyle = sky;
  g1.fillRect(M, M, W - 2 * M, 102);

  // Peach sun
  const sunG = g1.createRadialGradient(92, 50, 2, 92, 50, 22);
  sunG.addColorStop(0, 'rgba(246,184,142,0.85)');
  sunG.addColorStop(0.5, 'rgba(248,200,165,0.45)');
  sunG.addColorStop(1, 'rgba(248,200,165,0)');
  g1.fillStyle = sunG;
  g1.beginPath();
  g1.arc(92, 50, 22, 0, 7);
  g1.fill();

  // Layered hazy blue mountain silhouettes
  const mtn = (ptsM, col, a) => {
    g1.save();
    g1.globalAlpha = a;
    g1.fillStyle = col;
    g1.beginPath();
    g1.moveTo(M, 125);
    ptsM.forEach(([x, y]) => g1.lineTo(x, y));
    g1.lineTo(W - M, 125);
    g1.closePath();
    g1.fill();
    g1.restore();
  };
  mtn([[14, 86], [38, 68], [62, 80], [88, 62], [116, 76], [136, 70]], '#9bb0c4', 0.55);
  mtn([[14, 96], [46, 82], [75, 92], [104, 74], [136, 88]], '#7c94ab', 0.65);
  mtn([[14, 108], [52, 94], [84, 102], [118, 88], [136, 100]], '#607a94', 0.72);
  g1.restore();

  // Wash 2: Lake & reflections
  const g2 = washes[1].getContext('2d');
  g2.save();
  g2.beginPath();
  g2.rect(M, M, W - 2 * M, H - 2 * M);
  g2.clip();
  const lk = g2.createLinearGradient(0, 114, 0, H - M);
  lk.addColorStop(0, 'rgba(138,166,188,0.65)');
  lk.addColorStop(1, 'rgba(98,128,152,0.78)');
  g2.fillStyle = lk;
  g2.fillRect(M, 114, W - 2 * M, H - M - 114);
  for (let i = 0; i < 16; i++) {
    const ry = 118 + i * 3.4;
    washBlob(g2, 92 + (r2() - 0.5) * 14, ry, 14 - i * 0.4, 1.4, '#f2bfa0', 0.28);
    washBlob(g2, 50 + (r2() - 0.5) * 28, ry + 1, 18, 1.3, '#58728a', 0.22);
  }
  g2.restore();

  // Wash 3: Tiny white village church, green cypress, organic flecks
  const g3 = washes[2].getContext('2d');
  g3.save();
  g3.beginPath();
  g3.rect(M, M, W - 2 * M, H - 2 * M);
  g3.clip();
  // Shoreline
  washBlob(g3, 52, 115, 36, 6, '#5c7258', 0.65);
  washBlob(g3, 106, 116, 30, 5, '#4e644c', 0.6);
  // White church
  g3.fillStyle = 'rgba(244,240,232,0.92)';
  g3.fillRect(54, 102, 16, 12);
  g3.fillRect(60, 92, 6, 12);
  // Slate roof & spire
  g3.fillStyle = 'rgba(72,88,104,0.92)';
  g3.beginPath();
  g3.moveTo(52, 102);
  g3.lineTo(62, 97);
  g3.lineTo(72, 102);
  g3.closePath();
  g3.fill();
  g3.beginPath();
  g3.moveTo(59, 92);
  g3.lineTo(63, 81);
  g3.lineTo(67, 92);
  g3.closePath();
  g3.fill();
  // Green cypresses
  [[44, 108, 4, 12], [49, 110, 3.5, 9], [76, 107, 4.2, 13], [82, 110, 3.2, 9]].forEach(([cxp, cyp, rx, ry]) => {
    washBlob(g3, cxp, cyp, rx, ry, '#3c5c3a', 0.85);
  });
  // Organic watercolor flecks
  for (let i = 0; i < 45; i++) {
    washBlob(g3, M + r2() * (W - 2 * M), M + r2() * (H - 2 * M), 1 + r2() * 2.5, 0.8 + r2() * 2, r2() > 0.5 ? '#5b768e' : '#8da3b5', 0.14);
  }
  g3.restore();

  return (ctx, t) => {
    drawM1(ctx, t);
    ctx.drawImage(fixC, ox, oy);

    const tn = ((t % 10) + 10) % 10;
    const fade = 1 - ss(8.8, 9.95, tn);
    const alphas = [
      ss(1.6, 3.1, tn) * fade,
      ss(3.6, 5.1, tn) * fade,
      ss(5.6, 7.1, tn) * fade
    ];

    if (alphas[0] > 0.002) {
      ctx.save();
      ctx.transform(151 / 150, 36 / 150, -26 / 190, 187 / 190, 800, 303);
      for (let i = 0; i < 3; i++) {
        if (alphas[i] > 0.002) {
          ctx.globalAlpha = alphas[i];
          ctx.drawImage(washes[i], 0, 0);
        }
      }
      ctx.restore();
    }

    // Antenna warm light breathe at 7.6 - 8.9s
    if (tn >= 7.6 && tn <= 8.9) {
      const p = Math.sin((Math.PI * (tn - 7.6)) / 1.3);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ag = ctx.createRadialGradient(435, 304, 1, 435, 304, 24);
      ag.addColorStop(0, `rgba(255,230,165,${0.75 * p})`);
      ag.addColorStop(0.4, `rgba(255,195,105,${0.35 * p})`);
      ag.addColorStop(1, 'rgba(255,180,90,0)');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(435, 304, 24, 0, 7);
      ctx.fill();
      ctx.restore();
    }
  };
}

let stop=()=>{}, cached, source;
function install(root,art){
 stop();
 const c=root.querySelector('canvas[data-muse-m3]');if(!c||!art?.muse)return;
 let live=true,id=0,obs,last=-1,t=0,shown=false;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function wake(){if(live&&shown&&!id&&!reduce.matches&&!c.closest('.sleeping'))id=requestAnimationFrame(frame)}
 function frame(now){id=0;if(!live||!shown||!c.isConnected||reduce.matches||c.closest('.sleeping'))return;
 if(last<0||now-last>=32){if(last>=0)t=(t+Math.min(60,now-last)/1000)%10;last=now;paint(t)}wake()}
 let paint;
 stop=()=>{live=false;cancelAnimationFrame(id);obs?.disconnect();reduce.removeEventListener('change',wake)};
 if(!cached||source!==art.muse){source=art.muse;const img=new Image();img.src=source;cached=img.decode().then(()=>upgrade(img,makeScene(img)))}
 cached.then(draw=>{if(!live||!c.isConnected)return;const g=c.getContext('2d');paint=s=>{g.save();try{draw(g,s)}finally{g.restore()}};paint(0);c.style.visibility='visible';
 obs=new IntersectionObserver(([e])=>{shown=e.isIntersecting;last=-1;wake()});obs.observe(c);reduce.addEventListener('change',wake)
 }).catch(()=>{if(live){stop();cached=null;c.style.visibility='hidden'}});
}
window.MuseM3={install,stop:()=>stop()};
})();
