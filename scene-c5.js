(()=>{
'use strict';

function waterfallSvg(){
 const falls=[["left","M396 308 C404 292 440 290 450 306 C447 400 445 540 449 636 C450 670 442 690 423 694 C406 690 396 672 394 638 C391 530 392 410 396 308 Z",400,444,304,686,2],["mid-upper","M706 338 C724 320 770 320 786 340 C791 384 788 426 776 454 C752 466 724 466 708 452 C700 416 701 374 706 338 Z",710,782,334,450,-6],["mid-lower","M682 442 C700 430 728 436 736 456 C734 500 726 544 700 576 C674 604 632 620 600 616 C616 594 640 576 654 548 C666 524 670 486 682 442 Z",662,728,450,600,-38],["lower","M586 636 C602 614 650 612 666 634 C660 682 659 728 663 764 C642 778 602 778 588 764 C584 722 583 678 586 636 Z",592,658,630,760,0]];
 const layers=[{sp:15,w:9,dash:"52 20",dur:.85,c:"#b79cff",op:.2,blur:"url(#wf-soft)"},{sp:10,w:4.6,dash:"34 38",dur:.62,c:"#e6dcff",op:.42,blur:"url(#wf-fine)"},{sp:8,w:2.4,dash:"20 16",dur:.5,c:"#ffffff",op:.62,blur:""}];
 const dc=["#ffffff","#cfe8ff","#e6dcff"];let out='<svg class="full" viewBox="0 0 1280 960" aria-hidden="true"><defs>';
 for(const f of falls)out+='<clipPath id="wf-'+f[0]+'"><path d="'+f[1]+'"/></clipPath>';
 out+='<filter id="wf-soft" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="1.8"/></filter><filter id="wf-fine" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="0.6"/></filter><linearGradient id="wf-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="45%" stop-color="#cdbcf5" stop-opacity="0.16"/><stop offset="100%" stop-color="#9fd8ff" stop-opacity="0.3"/></linearGradient><radialGradient id="wf-mist" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#f2ecff" stop-opacity="0.55"/><stop offset="60%" stop-color="#d9c8ff" stop-opacity="0.22"/><stop offset="100%" stop-color="#d9c8ff" stop-opacity="0"/></radialGradient></defs>';
 for(const f of falls){const h=f[5]-f[4];out+='<g clip-path="url(#wf-'+f[0]+')"><path d="'+f[1]+'" fill="url(#wf-sheen)" fill-opacity="0.35" class="anim-waterfall-sheen"/>';
  layers.forEach((L,li)=>{out+='<g class="anim-waterfall-flow" style="animation-duration:'+L.dur+'s"'+(L.blur?' filter="'+L.blur+'"':'')+'>';
   for(let x=f[2]+li*3,i=0;x<=f[3];x+=L.sp,i++){const wig=((i*37+li*11)%9)-4;out+='<path d="M '+x+' '+(f[4]-90)+' C '+(x+wig)+' '+(f[4]+h*.33)+', '+(x-wig)+' '+(f[4]+h*.66)+', '+(x+f[6]*.4)+' '+(f[5]+30)+'" fill="none" stroke="'+L.c+'" stroke-width="'+L.w+'" stroke-linecap="round" stroke-dasharray="'+L.dash+'" stroke-dashoffset="'+((i*29+li*17)%72)+'" opacity="'+(L.op*(0.7+((i*13)%5)*0.12))+'"/>';}
   out+='</g>';});
  for(let i=0;i<11;i++){const dur=h/215+((i*17)%10)/22,rx=2+((i*7)%3)*.9;out+='<ellipse class="anim-waterfall-drop" cx="'+(f[2]+4+((i*29)%Math.max(8,f[3]-f[2]-8)))+'" cy="'+(f[4]+8)+'" rx="'+rx+'" ry="'+(rx*2.4)+'" fill="'+dc[i%3]+'" style="animation-duration:'+dur+'s;animation-delay:'+(-(((i*37)%100)/100)*dur)+'s;--fall-dx:'+(f[6]+((i%3)-1)*4)+'px;--fall-dy:'+(h-16)+'px"/>';}
  out+='</g>';}
 out+='<ellipse cx="423" cy="301" rx="30" ry="7" fill="#ffffff" fill-opacity="0.22" class="anim-waterfall-sheen"/><ellipse cx="746" cy="331" rx="42" ry="8" fill="#ffffff" fill-opacity="0.22" class="anim-waterfall-sheen" style="animation-delay:-0.7s"/><ellipse cx="626" cy="627" rx="40" ry="8" fill="#ffffff" fill-opacity="0.22" class="anim-waterfall-sheen" style="animation-delay:-1.3s"/><ellipse cx="423" cy="688" rx="44" ry="17" fill="url(#wf-mist)" class="anim-waterfall-mist"/><ellipse cx="656" cy="602" rx="40" ry="15" fill="url(#wf-mist)" class="anim-waterfall-mist" style="animation-delay:-1.1s"/><ellipse cx="626" cy="766" rx="72" ry="25" fill="url(#wf-mist)" class="anim-waterfall-mist" style="animation-delay:-0.5s"/><ellipse cx="423" cy="696" rx="36" ry="10" fill="none" stroke="#e6dcff" stroke-width="2" class="anim-waterfall-ripple"/><ellipse cx="423" cy="696" rx="36" ry="10" fill="none" stroke="#cfe8ff" stroke-width="1.6" class="anim-waterfall-ripple" style="animation-delay:-1.3s"/><ellipse cx="626" cy="786" rx="88" ry="21" fill="none" stroke="#e6dcff" stroke-width="2.2" class="anim-waterfall-ripple" style="animation-delay:-0.6s"/><ellipse cx="626" cy="786" rx="88" ry="21" fill="none" stroke="#cfe8ff" stroke-width="1.8" class="anim-waterfall-ripple" style="animation-delay:-1.9s"/></svg>';
 return out;}
function repair(img) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width;
  c.height = img.naturalHeight || img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  ctx.save();
  ctx.translate(600, 200);

  // 1. Cover robot (x120..195, y251..346) with neighboring waterfall (x77..116, y250..347)
  const p = document.createElement('canvas');
  p.width = 76;
  p.height = 97;
  const pCtx = p.getContext('2d');
  pCtx.drawImage(img, 677, 450, 39, 97, 0, 0, 39, 97);
  pCtx.drawImage(img, 677, 450, 39, 97, 37, 0, 39, 97);
  const pm = document.createElement('canvas');
  pm.width = 76;
  pm.height = 97;
  const pmCtx = pm.getContext('2d');
  pmCtx.filter = 'blur(3px)';
  pmCtx.fillStyle = '#000';
  pmCtx.fillRect(4, 4, 68, 89);
  pCtx.globalCompositeOperation = 'destination-in';
  pCtx.drawImage(pm, 0, 0);
  ctx.drawImage(p, 120, 250);

  // 2. Clone intact top 3 steps (x182..307, y168..280) with 1px feathered Path2D clip
  const s = document.createElement('canvas');
  s.width = 125;
  s.height = 112;
  const sCtx = s.getContext('2d');
  sCtx.drawImage(img, 782, 368, 125, 112, 0, 0, 125, 112);
  const sm = document.createElement('canvas');
  sm.width = 125;
  sm.height = 112;
  const smCtx = sm.getContext('2d');
  smCtx.translate(-182, -168);
  smCtx.filter = 'blur(1px)';
  smCtx.fillStyle = '#000';
  smCtx.fill(new Path2D('M212 169 L305 175 L306 219 L296 229 L295 246 L281 254 L283 273 L260 281 L183 264 L183 243 L193 237 L193 220 L203 214 L203 195 L212 189Z'));
  sCtx.globalCompositeOperation = 'destination-in';
  sCtx.drawImage(sm, 0, 0);

  ctx.save();
  ctx.transform(0.99, 0.13, -0.19, 0.86, 4, 78.2);
  ctx.drawImage(s, 182, 168);
  ctx.restore();

  // 3. Restore top existing peach step in front
  ctx.save();
  ctx.clip(new Path2D('M180 236 L265 246 L289 253 L287 275 L259 282 L182 264Z'));
  ctx.drawImage(img, -600, -200);
  ctx.restore();

    // 4. Restore lowest blue book, fill gap wedge, and mask spine debris
  ctx.save();
  ctx.clip(new Path2D('M120 342 L220 356 L220 364 L120 352Z'));
  ctx.drawImage(img, -600, -200);
  ctx.restore();

  ctx.save();
  const wedge = new Path2D('M134 328 L209 354 L182 358 L122 340Z');
  const g = ctx.createLinearGradient(162, 328, 154, 358);
  g.addColorStop(0, '#2d2a54');
  g.addColorStop(0.55, '#4c4b82');
  g.addColorStop(1, '#6f6fad');
  ctx.fillStyle = g;
  ctx.fill(wedge);
  ctx.restore();

  ctx.save();
  ctx.clip(new Path2D('M123 340 L155 349 L155 360 L123 352Z'));
  ctx.drawImage(img, 752, 547, 32, 16, 123, 340, 32, 16);
  ctx.restore();

 ctx.restore();return c;}

function magic(img) {
  const T = 20;
  const PI2 = Math.PI * 2;

  function hash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function smoothstep(a, b, x) {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  function drawStar5(ctx, x, y, rOuter, rInner, rot) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
      const r = i % 2 === 0 ? rOuter : rInner;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawGlow(ctx, x, y, r, r0, g0, b0, a0) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${r0},${g0},${b0},${a0})`);
    g.addColorStop(0.45, `rgba(${r0},${g0},${b0},${a0 * 0.42})`);
    g.addColorStop(1, `rgba(${r0},${g0},${b0},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, PI2);
    ctx.fill();
  }

  function evalChain(pts, u) {
    const n = pts.length - 1;
    const s = Math.max(0, Math.min(n - 0.0001, u * n));
    const i = Math.floor(s);
    const f = s - i;
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const len = Math.hypot(dx, dy) || 1;
    return {
      x: p0[0] + dx * f,
      y: p0[1] + dy * f,
      tx: dx / len,
      ty: dy / len
    };
  }

  const leftStream = [
    [420, 316], [404, 365], [396, 430], [395, 515], [396, 605], [390, 685], [384, 735]
  ];
  const rightStream = [
    [742, 346], [768, 410], [755, 485], [716, 560], [668, 635], [642, 705], [635, 775]
  ];

  const skyStars = [];
  for (let i = 0; i < 42; i++) {
    const x = 60 + hash(i * 3.1) * 1160;
    const y = 30 + hash(i * 5.7) * 390;
    if (x > 330 && x < 860 && y > 100) continue;
    skyStars.push({
      x,
      y,
      r: 0.9 + hash(i * 7.3) * 1.7,
      phase: hash(i * 11.9) * PI2,
      speed: 1 + Math.floor(hash(i * 13.7) * 3)
    });
  }

  const crystals = [
    [345, 726, 46, 210, 175, 255],
    [435, 710, 38, 225, 185, 255],
    [608, 774, 52, 235, 195, 255],
    [684, 770, 44, 200, 165, 255],
    [885, 716, 54, 195, 160, 255],
    [965, 675, 42, 215, 175, 255],
    [470, 290, 34, 255, 230, 190],
    [465, 680, 32, 255, 225, 185],
    [845, 665, 32, 255, 225, 185],
    [925, 635, 34, 255, 230, 190]
  ];

  const leaves = [
    [365, 265, 6, 0.4], [372, 282, 5, 1.2], [516, 385, 5, 2.1],
    [548, 445, 6, 0.8], [976, 470, 6, 1.7], [984, 492, 5, 2.8]
  ];

  function drawStreamFX(ctx, pts, width, count, tau, seed) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < count; i++) {
      const lane = (hash(seed + i * 2.3) - 0.5) * width;
      const speed = 1 + Math.floor(hash(seed + i * 4.1) * 2);
      const u = (tau * speed / T + hash(seed + i * 7.7)) % 1;
      const p = evalChain(pts, u);
      const nx = -p.ty;
      const ny = p.tx;
      const gx = p.x + nx * lane;
      const gy = p.y + ny * lane;
      const len = 12 + hash(seed + i * 9.3) * 18;
      const fade = Math.sin(u * Math.PI);
      const alpha = (0.24 + 0.32 * hash(seed + i * 5.9)) * fade;

      const grad = ctx.createLinearGradient(
        gx - p.tx * len, gy - p.ty * len,
        gx + p.tx * len, gy + p.ty * len
      );
      grad.addColorStop(0, "rgba(225,205,255,0)");
      grad.addColorStop(0.5, `rgba(255,242,225,${alpha})`);
      grad.addColorStop(1, "rgba(225,205,255,0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4 + hash(seed + i * 3.7) * 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(gx - p.tx * len, gy - p.ty * len);
      ctx.lineTo(gx + p.tx * len, gy + p.ty * len);
      ctx.stroke();

      if (i % 3 === 0) {
        const sp = 0.5 + 0.5 * Math.sin(tau * PI2 * 2 / T + i);
        drawGlow(ctx, gx, gy, 4.5, 255, 240, 220, alpha * 0.65 * sp);
      }
    }
    ctx.restore();
  }

  function drawSpray(ctx, x, y, tau, seed) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 10; i++) {
      const u = (tau * 2 / T + hash(seed + i * 3.1)) % 1;
      const ang = -Math.PI * (0.15 + 0.7 * hash(seed + i * 5.3));
      const dist = u * (14 + hash(seed + i * 8.7) * 16);
      const px = x + Math.cos(ang) * dist;
      const py = y + Math.sin(ang) * dist + u * u * 10;
      const a = Math.sin(u * Math.PI) * 0.55;
      drawGlow(ctx, px, py, 3.2, 255, 245, 230, a);
    }
    ctx.restore();
  }

  function drawPendant(ctx, ax, ay, len, swayAmp, phase, tau, maskR) {
    const bg = ctx.createRadialGradient(ax, ay + len * 0.6, 2, ax, ay + len * 0.6, maskR);
    bg.addColorStop(0, "rgba(10,22,60,0.94)");
    bg.addColorStop(0.75, "rgba(10,22,60,0.75)");
    bg.addColorStop(1, "rgba(10,22,60,0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(ax, ay + len * 0.6, maskR, 0, PI2);
    ctx.fill();

    const ang = Math.sin(tau * PI2 / T + phase) * swayAmp;
    const sx = ax + Math.sin(ang) * len;
    const sy = ay + Math.cos(ang) * len;

    ctx.strokeStyle = "rgba(225,215,245,0.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    drawGlow(ctx, sx, sy, 13, 255, 230, 185, 0.28);
    ctx.fillStyle = "#f4e5d2";
    drawStar5(ctx, sx, sy, 7.2, 3.4, ang * 0.6);
    ctx.fill();
  }

  return function (ctx, t) {
    const tau = ((t % T) + T) % T;
    const p = tau / T;

    ctx.save();

    // 1. Subtle twinkling sky
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < skyStars.length; i++) {
      const s = skyStars[i];
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(tau * PI2 * s.speed / T + s.phase));
      drawGlow(ctx, s.x, s.y, s.r * 3.2, 235, 225, 255, 0.28 * tw);
      ctx.fillStyle = `rgba(255,248,235,${0.55 * tw})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 0.65, 0, PI2);
      ctx.fill();
    }
    ctx.restore();

    // 2. One fine shooting star
    if (tau >= 13.4 && tau <= 15.1) {
      const u = (tau - 13.4) / 1.7;
      const sx = 310 + u * 230;
      const sy = 78 + u * 72;
      const fade = Math.sin(u * Math.PI);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createLinearGradient(sx - 55, sy - 17, sx, sy);
      g.addColorStop(0, "rgba(255,240,210,0)");
      g.addColorStop(1, `rgba(255,245,225,${0.75 * fade})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx - 55, sy - 17);
      ctx.lineTo(sx, sy);
      ctx.stroke();
      drawGlow(ctx, sx, sy, 5, 255, 245, 220, 0.6 * fade);
      ctx.restore();
    }

    // 3. Star pendants swaying subtly
    drawPendant(ctx, 275, 402, 43, 0.09, 0.2, tau, 28);
    drawPendant(ctx, 928, 272, 54, 0.075, 1.4, tau, 30);
    drawPendant(ctx, 975, 268, 47, 0.085, 2.7, tau, 26);

    // 4. Gentle crystal & lantern lights
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < crystals.length; i++) {
      const c = crystals[i];
      const pulse = 0.65 + 0.35 * Math.sin(tau * PI2 / T + i * 0.9);
      drawGlow(ctx, c[0], c[1], c[2], c[3], c[4], c[5], 0.22 * pulse);
    }
    ctx.restore();

    // 5. Both waterfalls + spray
    drawSpray(ctx, 384, 735, tau, 5.1);
    drawSpray(ctx, 635, 775, tau, 9.7);

    // 6. Tiny moving leaves
    ctx.save();
    for (let i = 0; i < leaves.length; i++) {
      const lf = leaves[i];
      const ang = Math.sin(tau * PI2 * 2 / T + lf[3]) * 0.18;
      ctx.save();
      ctx.translate(lf[0], lf[1]);
      ctx.rotate(ang);
      ctx.fillStyle = "rgba(165,195,135,0.42)";
      ctx.beginPath();
      ctx.ellipse(lf[2] * 0.6, 0, lf[2], lf[2] * 0.48, 0, 0, PI2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

        // 7. Top reader: gaze, blink, tablet page turn, emerging gold star
    const starActive = tau >= 4.2 && tau <= 11.2;
    const starU = starActive ? (tau - 4.2) / 7.0 : 0;

    // Gaze: rests on tablet page, follows rising star up-right, returns to page
    let gazeX = 1.2;
    let gazeY = 2.0;
    if (starActive) {
      const look = Math.sin(starU * Math.PI);
      gazeX += look * 4.2;
      gazeY -= look * 5.8;
    }

    // Smooth blinks
    const b1 = smoothstep(2.1, 2.24, tau) * (1 - smoothstep(2.24, 2.44, tau));
    const b2 = smoothstep(12.2, 12.34, tau) * (1 - smoothstep(12.34, 12.54, tau));
    const blink = Math.max(b1, b2);
    const eyeOpen = 1 - blink * 0.92;

    // Mask static eye glow strictly inside gold glasses, then redraw small glowing eyes
    const eyes = [[603, 172], [655, 164]];
    for (let i = 0; i < eyes.length; i++) {
      const ex = eyes[i][0];
      const ey = eyes[i][1];

      const mask = ctx.createRadialGradient(ex, ey, 2, ex, ey, 15.5);
      mask.addColorStop(0, "rgba(25,30,64,0.96)");
      mask.addColorStop(0.62, "rgba(25,30,64,0.82)");
      mask.addColorStop(1, "rgba(25,30,64,0)");
      ctx.fillStyle = mask;
      ctx.beginPath();
      ctx.arc(ex, ey, 15.5, 0, PI2);
      ctx.fill();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const gx = ex + gazeX;
      const gy = ey + gazeY;
      drawGlow(ctx, gx, gy, 11.5 * (0.4 + 0.6 * eyeOpen), 200, 170, 255, 0.55 * eyeOpen);
      ctx.fillStyle = `rgba(255,246,255,${0.92 * eyeOpen})`;
      ctx.beginPath();
      ctx.ellipse(gx, gy, 4.0, 5.4 * eyeOpen, -0.1, 0, PI2);
      ctx.fill();
      ctx.restore();
    }

    // Tablet glowing page turn clipped strictly inside tablet screen path
    const turnU = (tau >= 3.0 && tau <= 4.4) ? (tau - 3.0) / 1.4 : 0;
    if (turnU > 0 && turnU < 1) {
      const fade = Math.sin(turnU * Math.PI);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(637, 216);
      ctx.lineTo(689, 206);
      ctx.lineTo(675, 235);
      ctx.lineTo(626, 245);
      ctx.closePath();
      ctx.clip();

      ctx.globalCompositeOperation = "lighter";
      const px = 682 - turnU * 52;
      const py = 222 + turnU * 10;
      const pg = ctx.createLinearGradient(px - 12, py - 14, px + 12, py + 14);
      pg.addColorStop(0, "rgba(255,245,230,0)");
      pg.addColorStop(0.5, `rgba(255,248,235,${0.55 * fade})`);
      pg.addColorStop(1, "rgba(255,245,230,0)");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(px, py, 10, 16, -0.22, 0, PI2);
      ctx.fill();
      ctx.restore();
    }

    // Warm gold star emerges from tablet page and arcs into sky at right
    if (starActive) {
      const sx = 656 + starU * 304;
      const sy = 225 - Math.sin(starU * Math.PI * 0.82) * 155 - starU * 50;
      const fade = smoothstep(0, 0.12, starU) * (1 - smoothstep(0.82, 1, starU));

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let k = 1; k <= 6; k++) {
        const tu = Math.max(0, starU - k * 0.025);
        const tx = 656 + tu * 304;
        const ty = 225 - Math.sin(tu * Math.PI * 0.82) * 155 - tu * 50;
        drawGlow(ctx, tx, ty, 8 - k * 0.8, 255, 210, 120, 0.22 * fade * (1 - k / 7));
      }
      drawGlow(ctx, sx, sy, 20, 255, 215, 130, 0.55 * fade);
      ctx.fillStyle = `rgba(255,236,175,${0.95 * fade})`;
      drawStar5(ctx, sx, sy, 7.5, 3.4, starU * 2.5);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  };
}

function walker(ctx, t) {
  const STEPS = [
    [691, 612], [720, 590], [751, 570], [780, 554], [802, 531],
    [822, 509], [832, 486], [836, 458], [844, 434], [851, 405],
    [857, 379], [859, 353], [856, 327], [849, 299]
  ];
  const CLIMB_SEQ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  const DOWN_SEQ = [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const smooth = (u) => {
    u = clamp(u, 0, 1);
    return u * u * (3 - 2 * u);
  };
  const rad = (d) => (d * Math.PI) / 180;

  t = ((t % 20) + 20) % 20;

  let lx, ly, rx, ry, bodyYaw, headYaw, blink = 0, lean = 0, armSwing = 0;
  let lLift = 0, rLift = 0;
  let midX, midY;

  const evalWaddle = (seq, uTotal, dir) => {
    const n = seq.length - 1;
    const f = clamp(uTotal, 0, 1) * n;
    const i = Math.min(n - 1, Math.floor(f));
    const u = f - i;
    const p0 = STEPS[seq[i]];
    const p1 = STEPS[seq[i + 1]];

    const leadLeft = i % 2 === 0;
    const uLead = smooth(clamp(u / 0.65, 0, 1));
    const uFollow = smooth(clamp((u - 0.25) / 0.65, 0, 1));

    const leadLift = Math.sin(clamp(u / 0.65, 0, 1) * Math.PI) * 10;
    const followLift = Math.sin(clamp((u - 0.25) / 0.65, 0, 1) * Math.PI) * 9;

    const lU = leadLeft ? uLead : uFollow;
    const rU = leadLeft ? uFollow : uLead;
    lLift = leadLeft ? leadLift : followLift;
    rLift = leadLeft ? followLift : leadLift;

    lx = lerp(p0[0], p1[0], lU) - 6.5;
    ly = lerp(p0[1], p1[1], lU) - lLift;
    rx = lerp(p0[0], p1[0], rU) + 6.5;
    ry = lerp(p0[1], p1[1], rU) - rLift;

    const bodyU = smooth(clamp(u / 0.9, 0, 1));
    midX = lerp(p0[0], p1[0], bodyU);
    midY = lerp(p0[1], p1[1], bodyU);

    armSwing = (leadLeft ? -1 : 1) * Math.sin(clamp(u / 0.9, 0, 1) * Math.PI) * 0.32 * dir;
  };

  const easeWalk = (u) => {
    const h = 1 / 26;
    if (u < h) return smooth(u / h) * h;
    if (u > 1 - h) return 1 - smooth((1 - u) / h) * h;
    return u;
  };

  if (t < 8) {
    const u = easeWalk(t / 8);
    evalWaddle(CLIMB_SEQ, u, 1);
    bodyYaw = lerp(65, 155, smooth(clamp((u - 0.15) / 0.75, 0, 1)));
    headYaw = lerp(65, 155, smooth(clamp((u - 0.10) / 0.75, 0, 1)));
    lean = u < 0.1 ? lerp(0.04, 0.14, smooth(u / 0.1)) : (u > 0.9 ? lerp(0.14, 0.02, smooth((u - 0.9) / 0.1)) : 0.14);
  } else if (t < 10) {
    const u = (t - 8) / 2;
    const top = STEPS[13];
    const pu = (u * 4) % 1;
    const isLeft = Math.floor(u * 4) % 2 === 0;
    const lift = Math.sin(pu * Math.PI) * 4;
    lx = top[0] - 6.5; ly = top[1] - (isLeft ? lift : 0);
    rx = top[0] + 6.5; ry = top[1] - (!isLeft ? lift : 0);
    lLift = isLeft ? lift : 0;
    rLift = !isLeft ? lift : 0;
    midX = top[0]; midY = top[1];
    bodyYaw = u < 0.5 ? lerp(155, 270, smooth(u / 0.5)) : lerp(270, 360, smooth((u - 0.5) / 0.5));
    headYaw = bodyYaw;
    blink = u > 0.42 && u < 0.55 ? Math.sin(((u - 0.42) / 0.13) * Math.PI) : 0;
    lean = 0.02;
  } else if (t < 18) {
    const u = easeWalk((t - 10) / 8);
    evalWaddle(DOWN_SEQ, u, -1);
    bodyYaw = lerp(0, -55, smooth(clamp((t - 12.9) / 2.1, 0, 1)));
    headYaw = bodyYaw;
    lean = u < 0.1 ? lerp(0.02, -0.06, smooth(u / 0.1)) : (u > 0.9 ? lerp(-0.06, 0.04, smooth((u - 0.9) / 0.1)) : -0.06);
  } else {
    const bot = STEPS[0];
    midX = bot[0]; midY = bot[1];
    lx = bot[0] - 6.5; ly = bot[1];
    rx = bot[0] + 6.5; ry = bot[1];
    if (t < 18.25) {
      bodyYaw = -55;
    } else if (t < 18.95) {
      const pu = (t - 18.25) / 0.7;
      const isLeft = pu < 0.5;
      const lift = Math.sin(((pu * 2) % 1) * Math.PI) * 4.5;
      ly -= isLeft ? lift : 0; ry -= !isLeft ? lift : 0;
      lLift = isLeft ? lift : 0; rLift = !isLeft ? lift : 0;
      bodyYaw = lerp(-55, 0, smooth(pu));
    } else if (t < 19.3) {
      const bu = (t - 18.95) / 0.35;
      bodyYaw = 0;
      blink = bu > 0.15 && bu < 0.85 ? Math.sin(((bu - 0.15) / 0.7) * Math.PI) : 0;
    } else {
      const pu = (t - 19.3) / 0.7;
      const isLeft = pu < 0.5;
      const lift = Math.sin(((pu * 2) % 1) * Math.PI) * 4.5;
      ly -= isLeft ? lift : 0; ry -= !isLeft ? lift : 0;
      lLift = isLeft ? lift : 0; rLift = !isLeft ? lift : 0;
      bodyYaw = lerp(0, 65, smooth(pu));
    }
    headYaw = bodyYaw;
    lean = 0.04;
  }

  ctx.save();

  const drawShadow = (x, y, lift) => {
    const s = clamp(1 - lift / 22, 0.42, 1);
    const alpha = clamp(0.46 * (1 - lift / 16), 0.14, 0.46);
    ctx.save();
    ctx.translate(x, y + 2);
    ctx.scale(s, s * 0.42);
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 11);
    g.addColorStop(0, `rgba(22, 16, 48, ${alpha.toFixed(3)})`);
    g.addColorStop(1, "rgba(22, 16, 48, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawShadow(lx, ly + lLift, lLift);
  drawShadow(rx, ry + rLift, rLift);

  const bRad = rad(bodyYaw);
  const hRad = rad(headYaw);
  const bSin = Math.sin(bRad), bCos = Math.cos(bRad);
  const hSin = Math.sin(hRad), hCos = Math.cos(hRad);

  const bob = (lLift + rLift) * 0.42 + Math.min(1.5, Math.abs(lLift - rLift) * 0.08);
  const hipY = midY - 10 - bob;
  const hipX = midX;
  const torsoY = hipY - 16;
  const torsoX = hipX + bSin * lean * 12;
  const headY = torsoY - 26;
  const headX = torsoX + hSin * lean * 6;

  const drawLeg = (hipOx, hipOz, fx, fy, lift) => {
    const hx = hipX + hipOx * bCos + hipOz * bSin * 2;
    const bx = hx + clamp(fx - hx, -2, 2);
    fy = clamp(torsoY + 24 - lift * 0.4, torsoY + 20, torsoY + 25);

    ctx.save();
    ctx.translate(bx, fy - 4);
    const bg = ctx.createLinearGradient(-2, -6, 2, 6);
    bg.addColorStop(0, "#fcf9ff");
    bg.addColorStop(0.55, "#d8c6f4");
    bg.addColorStop(1, "#8b70bf");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(bSin * 2.5, 0, 8, 6, clamp(bSin * 0.35, -0.35, 0.35), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const drawArm = (side) => {
    const ox = side * 13 * bCos;
    const oz = side * bSin;
    const sx = torsoX + ox;
    const sy = torsoY - 3;
    const swing = armSwing * side;
    const ex = sx + bSin * (swing * 12 + 3) + side * 4 * bCos;
    const ey = sy + 13 - Math.abs(swing) * 3;

    ctx.lineCap = "round";
    ctx.strokeStyle = "#9a81cc";
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + side * 3 * bCos, sy + 7, ex, ey);
    ctx.stroke();

    const hg = ctx.createRadialGradient(ex - 1, ey - 1, 1, ex, ey, 5.5);
    hg.addColorStop(0, "#fcf9ff");
    hg.addColorStop(1, "#b89ee6");
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(ex, ey, 4.8, 0, Math.PI * 2);
    ctx.fill();
    return oz;
  };

  if (bSin < 0) {
    drawLeg(-7, -1, lx, ly, lLift);
    drawLeg(7, 1, rx, ry, rLift);
  } else {
    drawLeg(7, 1, rx, ry, rLift);
    drawLeg(-7, -1, lx, ly, lLift);
  }

  const backArmSide = bSin >= 0 ? 1 : -1;
  const frontArmSide = -backArmSide;
  drawArm(backArmSide);

  // Torso
  ctx.save();
  ctx.translate(torsoX, torsoY);
  const torsoW = 11.5 + 4.5 * Math.abs(bCos);
  const tg = ctx.createRadialGradient(-4 + bSin * 4, -8, 3, 0, 0, 22);
  tg.addColorStop(0, "#fbf8ff");
  tg.addColorStop(0.55, "#cbb8ee");
  tg.addColorStop(1, "#856ab8");
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.ellipse(0, 0, torsoW, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  if (bCos > 0.1) {
    ctx.save();
    ctx.translate(bSin * 12, 2);
    ctx.scale(bCos, 1);
    ctx.fillStyle = "#785da8";
    ctx.beginPath();
    ctx.roundRect(-6.5, -5, 13, 10, 4.5);
    ctx.fill();
    ctx.fillStyle = "#fff6e5";
    for (let d = -3; d <= 3; d += 3) {
      ctx.beginPath();
      ctx.arc(d, 0, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();

  drawArm(frontArmSide);

  // Head
  ctx.save();
  ctx.translate(headX, headY);

  // Antenna
  const antX = -hSin * 2;
  ctx.strokeStyle = "#d5c5f2";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -19);
  ctx.lineTo(antX, -29);
  ctx.stroke();

  const ag = ctx.createRadialGradient(antX - 1.5, -31.5, 1, antX, -30, 5.5);
  ag.addColorStop(0, "#ffffff");
  ag.addColorStop(0.45, "#e5b8ff");
  ag.addColorStop(1, "#9a6fe0");
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.arc(antX, -30, 5, 0, Math.PI * 2);
  ctx.fill();

  // Head shell
  const hg = ctx.createRadialGradient(-7, -9, 4, 0, 0, 27);
  hg.addColorStop(0, "#ffffff");
  hg.addColorStop(0.45, "#ede4fa");
  hg.addColorStop(0.85, "#bfa9e8");
  hg.addColorStop(1, "#8268b8");
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.ellipse(0, 0, 23, 20.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Visor & glowing eyes with gold rims
  if (hCos > 0.04) {
    ctx.save();
    ctx.translate(hSin * 17, 1);
    ctx.scale(hCos, 1);

    const vg = ctx.createLinearGradient(0, -11, 0, 11);
    vg.addColorStop(0, "#1c2244");
    vg.addColorStop(1, "#0b0e20");
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.roundRect(-15, -10.5, 30, 21, 9);
    ctx.fill();

    ctx.strokeStyle = "#e6be70";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    const eyeH = Math.max(0.6, 4.2 * (1 - blink));
    for (const ex of [-6.2, 6.2]) {
      ctx.fillStyle = "#f2caff";
      ctx.shadowColor = "#d99bff";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.ellipse(ex, 0, 3.2, eyeH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = "#f0c975";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ex, 0, 5.2, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }


  ctx.restore();

  ctx.restore();
}

let cancel=()=>{},source,cache;
function install(root,art){
 cancel();const host=root.querySelector('[data-codex-c5]');if(!host||!art?.chatgpt)return;
 let live=true,id=0,obs,visible=false,time=0,last=-1;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const layer='<canvas width="1280" height="960" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>';
 host.innerHTML=layer+waterfallSvg()+layer;
 const [bg,bot]=host.querySelectorAll('canvas'),g=bg.getContext('2d'),r=bot.getContext('2d');
 const animations=host.querySelector('svg').getAnimations({subtree:true});for(const a of animations)a.pause();
 let paint;
 function wake(){if(live&&visible&&paint&&!id&&!reduce.matches&&!host.closest('.sleeping'))id=requestAnimationFrame(loop)}
 function loop(now){id=0;if(!live||!visible||!host.isConnected||reduce.matches||host.closest('.sleeping'))return;
 if(last<0||now-last>=32){if(last>=0)time=(time+Math.min(60,now-last)/1000)%20;last=now;paint(time)}wake()}
 cancel=()=>{live=false;cancelAnimationFrame(id);obs?.disconnect();reduce.removeEventListener('change',wake);for(const a of animations)a.cancel()};
 if(!cache||source!==art.chatgpt){source=art.chatgpt;const img=new Image();img.src=source;cache=img.decode().then(()=>{const base=repair(img);return {base,fx:magic(base)}})}
 cache.then(({base,fx})=>{if(!live||!host.isConnected)return;
 paint=t=>{g.drawImage(base,0,0);fx(g,t);r.clearRect(0,0,1280,960);walker(r,t);for(const a of animations)a.currentTime=t*1000};
 paint(0);host.style.visibility='visible';obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=-1;wake()});obs.observe(host);reduce.addEventListener('change',wake)
 }).catch(()=>{if(live){cancel();cache=null;host.style.visibility='hidden'}})
}
window.CodexC5={install,stop:()=>cancel()};
})();
