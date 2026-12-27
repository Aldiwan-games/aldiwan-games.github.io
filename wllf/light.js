// ولّف: نقطة الضوء — تكشف النتيجة النهائية من الأخير للأول، وبعدها تلحق إصبعك
function WllfLight(root, opt){
  const cv = document.createElement('canvas'), x = cv.getContext('2d'); root.innerHTML = ''; root.appendChild(cv); cv.setAttribute('role', 'img');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, TAU = Math.PI * 2, F = "'Lalezar','IBM Plex Sans Arabic',system-ui,sans-serif", FB = "'IBM Plex Sans Arabic',system-ui,sans-serif";
  let W, H, D, raf = 0, last = 0, T = 0, P = [], seg = [], trail = [], ink = [], sparks = [], rings = [], pops = [], mode = 'idle', t0 = 0, dur = .5, step = -1, flash = 0, zoom = 1, cx = 0, cy = 0, shake = 0, ptr = null, open = null, fast = 1, silkT = 0, leadHot = 0, seen = true;
  const L = { x:0, y:0, vx:0, vy:0, p:1 };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const sil = document.createElement('canvas'); sil.width = 48; sil.height = 60; const sx = sil.getContext('2d'), si = sx.createImageData(48, 60);
  function sprite(c){ const s = document.createElement('canvas'); s.width = s.height = 256; const q = s.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, `rgba(${c},1)`); g.addColorStop(.12, `rgba(${c},.62)`); g.addColorStop(.35, `rgba(${c},.2)`); g.addColorStop(1, `rgba(${c},0)`); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return s; }
  const GOLD = sprite('255,176,48'), WHITE = sprite('255,246,220'), MINT = sprite('49,208,170'), CORAL = sprite('255,93,115');
  const glow = (s, X, Y, r, a) => { if (a <= 0) return; x.globalAlpha = Math.min(1, a); x.drawImage(s, X - r, Y - r, r * 2, r * 2); x.globalAlpha = 1; };
  function size(){ const r = root.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; cv.style.cssText = `width:${W}px;height:${H}px;display:block`; }
  function rr(X, Y, w, h, r){ x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function silk(t){
    for (let j = 0, k = 0; j < 60; j++) for (let i = 0; i < 48; i++, k += 4){
      const u = i / 48, v = j / 60, w = Math.sin(u * 5 + v * 3.2 + t * .35 + Math.sin(v * 4.4 - t * .28) * 1.5), q = Math.pow(.5 + .5 * Math.sin(w * 2.6 + u * 3 - t * .22), 3.2), d = 1 - .55 * Math.abs(v - .45);
      si.data[k] = 17 + q * 92 * d; si.data[k + 1] = 9 + q * 44 * d; si.data[k + 2] = 38 + q * 118 * d; si.data[k + 3] = 255; }
    sx.putImageData(si, 0, 0);
  }
  function burst(X, Y, n, c, sp = 240){ if (still) return; for (let i = 0; i < n; i++){ const a = Math.random() * TAU, v = sp * (.25 + Math.random()); sparks.push({ x:X, y:Y, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 40, l:.5 + Math.random() * .7, m:1.1, c, s:.8 + Math.random() * 1.5 }); } if (sparks.length > 260) sparks.splice(0, sparks.length - 260); }
  const ring = (X, Y, R, c, w = 5, d = .9) => rings.push({ x:X, y:Y, R, c, w, t:0, d });
  function curve(q, k, t){ const a = q[Math.max(0, k - 1)], b = q[k], c = q[k + 1], d = q[Math.min(q.length - 1, k + 2)], f = (A, B, C, E) => .5 * (2 * B + (C - A) * t + (2 * A - 5 * B + 4 * C - E) * t * t + (3 * B - A - 3 * C + E) * t * t * t); return [f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]; }
  function hit(p, i, quick){
    p.lit = 1; p.on = 1; p.kick = quick ? 0 : 1; p.cnt = quick ? 1 : 0; if (quick) return; const X = p.x, Y = p.y, top = i === 0;
    if (p.state === 'no' || p.state === 'none'){ ring(X, Y, 70, '255,93,115', 3, .6); burst(X, Y, 8, '255,93,115', 130); p.rot = .05; }
    else { ring(X, Y, top ? 330 : 115, '255,170,50', top ? 11 : 6, top ? 1.3 : .85); burst(L.x, L.y, top ? 80 : 26, '255,205,110', top ? 430 : 240); p.rot = (i % 2 ? 1 : -1) * .13; if (p.pts) pops.push({ p, t:0, s:(p.state === 'fast' ? '⚡ +' : '+') + p.pts }); }
    if (top){ flash = .85; shake = 1; leadHot = 1; ring(X, Y, 210, '255,240,200', 4, 1); }
    opt.onHit && opt.onHit(i);
    P.forEach(o => { if (o === p) return; const dx = o.x - X, dy = o.y - Y, m = Math.hypot(dx, dy) || 1, f = (top ? 520 : 190) / (1 + m / 90); o.vx += dx / m * f; o.vy += dy / m * f; });
  }
  function layout(){
    const n = P.length, a = 78, b = H - 40, gap = n > 1 ? (b - a) / (n - 1) : 0;
    P.forEach((p, i) => { p.h = i === 0 ? 62 : Math.min(46, Math.max(34, gap - 14)); p.fs = i === 0 ? 27 : Math.min(20, p.h * .44); x.font = `${p.fs}px ${F}`; const nw = Math.min(W * .34, x.measureText(p.name).width); x.font = `${p.fs}px ${F}`; p.w = Math.min(W - 40, nw + x.measureText(String(p.score)).width + p.h * .8 + 52);
      p.tx = i === 0 ? W / 2 : W / 2 + (i % 2 ? 1 : -1) * Math.max(0, Math.min(W * .15, (W - p.w) / 2 - 12)); p.ty = a + gap * i; });
  }
  function start(){
    const n = P.length, q = [[W + 60, H + 10]];
    for (let i = n - 1; i >= 0; i--){ const s = i % 2 ? -1 : 1, p = P[i]; q.push(i === 0 ? [p.tx, p.ty - p.h / 2 - 6] : [p.tx + s * p.w * .36, p.ty - p.h / 2 - 5]); }
    seg = q; dur = clamp(3 / n, .36, .62); step = 0; mode = 'wait'; t0 = T; trail = []; ink = []; L.x = q[0][0]; L.y = q[0][1]; L.p = 1; fast = 1;
  }
  function finish(){ P.forEach((p, i) => { if (!p.on) hit(p, i, i > 0); }); step = seg.length; mode = 'play'; t0 = T; const e = seg[seg.length - 1]; L.x = e[0]; L.y = e[1]; }
  const at = (X, Y) => P.find(p => Math.abs(X - p.x) < p.w / 2 + 6 && Math.abs(Y - p.y) < p.h / 2 + 7);
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.style.touchAction = 'none';
  root.onpointerdown = e => { const [X, Y] = pos(e); if (mode !== 'play'){ fast = 3.2; return; } e.preventDefault(); try{ root.setPointerCapture(e.pointerId); }catch(_){} ptr = { x:X, y:Y, sx:X, sy:Y, t:performance.now() }; ring(X, Y, 90, '255,190,90', 4, .7); burst(X, Y, 10, '255,205,110', 150); P.forEach(o => { const dx = o.x - X, dy = o.y - Y, m = Math.hypot(dx, dy) || 1, f = 200 / (1 + m / 60); o.vx += dx / m * f; o.vy += dy / m * f; }); };
  root.onpointermove = e => { if (ptr) [ptr.x, ptr.y] = pos(e); };
  root.onpointerup = root.onpointercancel = e => { if (!ptr) return; if (e.type === 'pointerup' && Math.hypot(ptr.x - ptr.sx, ptr.y - ptr.sy) < 9 && performance.now() - ptr.t < 450){ const p = at(ptr.x, ptr.y); open = p && open !== p ? p : null; if (open){ p.kick = 1; p.rot = .08; ring(p.x, p.y, 120, '255,170,50', 5, .8); burst(p.x, p.y, 24, '255,205,110'); } } ptr = null; };
  function tick(now){
    raf = 0; if (!root.isConnected) return; const rdt = Math.min(.034, (now - last) / 1000) || .016; last = now; const dt = rdt * (mode === 'play' ? 1 : fast); T += dt;
    if (mode === 'wait' && T - t0 > .55){ mode = 'run'; t0 = T; }
    if (mode === 'run'){
      let k = (T - t0) / dur; const n = seg.length - 1;
      while (step < n && k >= step + 1){ const i = n - 1 - step, e = seg[step + 1]; L.x = e[0]; L.y = e[1]; hit(P[i], i); step++; }
      if (step >= n){ mode = 'play'; t0 = T; opt.onDone && opt.onDone(); } else { const f = k - step, a = curve(seg, step, io(clamp(f, 0, 1))); L.vx = (a[0] - L.x) / dt; L.vy = (a[1] - L.y) / dt; L.x = a[0]; L.y = a[1]; ink.push([L.x, L.y, 1]); }
    } else if (mode === 'play'){
      const a = P[0], o = open || a, g = T * 1.5, gx = ptr ? ptr.x : o.x + Math.cos(g) * (o.w / 2 + 14), gy = ptr ? ptr.y - 4 : o.y + Math.sin(g) * ((o.hh || o.h) / 2 + 12), k = ptr ? 190 : 46, c = ptr ? 20 : 11;
      L.vx += ((gx - L.x) * k - L.vx * c) * dt; L.vy += ((gy - L.y) * k - L.vy * c) * dt; L.x += L.vx * dt; L.y += L.vy * dt;
    }
    trail.push([L.x, L.y]); if (trail.length > 20) trail.shift(); ink.forEach(i => i[2] -= dt * (mode === 'play' ? .32 : .08)); while (ink.length && ink[0][2] <= 0) ink.shift();
    flash = Math.max(0, flash - dt * 1.9); shake = Math.max(0, shake - dt * 2.4); leadHot = Math.max(0, leadHot - dt * .5);
    const z = mode === 'run' ? 1.13 : 1; zoom += (z - zoom) * Math.min(1, dt * 3.2); const fx = mode === 'run' ? (L.x - W / 2) * .3 : ptr ? (W / 2 - ptr.x) * -.05 : 0, fy = mode === 'run' ? (L.y - H / 2) * .25 : ptr ? (ptr.y - H / 2) * .05 : 0; cx += (fx - cx) * Math.min(1, dt * 4); cy += (fy - cy) * Math.min(1, dt * 4);
    P.forEach((p, i) => { let ax = (p.tx - p.x) * 95, ay = (p.ty - p.y) * 95; if (mode === 'play' && ptr){ const dx = p.x - L.x, dy = p.y - L.y, m = Math.hypot(dx, dy * 1.6) || 1; if (m < 130){ ax += dx / m * (130 - m) * 9; ay += dy / m * (130 - m) * 6; } }
      p.vx = (p.vx + ax * dt) * Math.exp(-9 * dt); p.vy = (p.vy + ay * dt) * Math.exp(-9 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.kick = Math.max(0, p.kick - dt * 1.9); p.rv = ((p.rv || 0) - p.rot * 170 * dt) * Math.exp(-7 * dt); p.rot += p.rv * dt; if (p.on) p.cnt = Math.min(1, p.cnt + dt * 1.9);
      const near = clamp(1 - Math.hypot(p.x - L.x, (p.y - L.y) * 1.5) / 150, 0, 1); p.near += (near - p.near) * Math.min(1, dt * 9); const oh = open === p ? 34 : 0; p.eh += (oh - p.eh) * Math.min(1, dt * 11); p.hh = p.h + p.eh; });
    if (seen || mode !== 'play') draw(); raf = requestAnimationFrame(tick);
  }
  function pill(p, i){
    const top = i === 0, on = p.on, s = 1 + Math.sin(p.kick * 9) * p.kick * .13 + (top && on ? .015 * Math.sin(T * 2.4) : 0), w = Math.max(p.w, p.eh > 2 ? Math.min(W - 30, p.w + p.eh * 1.6) : 0), h = p.hh, hot = Math.max(p.kick, p.near * .75), bad = on && (p.state === 'no' || p.state === 'none');
    if (on){ x.globalCompositeOperation = 'lighter'; glow(bad ? CORAL : GOLD, p.x, p.y, w * .62, (top ? .3 : .07) + hot * .42); x.globalCompositeOperation = 'source-over'; }
    x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.scale(s, 2 - s); rr(-w / 2, -h / 2, w, h, Math.min(h / 2, 27));
    const g = x.createLinearGradient(0, -h / 2, 0, h / 2); if (top && on){ g.addColorStop(0, '#FFD98A'); g.addColorStop(.5, '#FFB627'); g.addColorStop(1, '#E08A12'); } else { const a = on ? .3 : .12; g.addColorStop(0, `rgba(255,220,170,${a})`); g.addColorStop(1, `rgba(120,80,190,${a})`); }
    x.fillStyle = 'rgba(20,10,42,.62)'; x.fill(); x.fillStyle = g; x.fill();
    if (hot > .02){ x.fillStyle = `rgba(255,246,220,${p.kick * p.kick * .8})`; x.fill(); }
    x.lineWidth = p.me ? 2.6 : 1.4; x.strokeStyle = !on ? 'rgba(200,180,240,.22)' : bad ? `rgba(255,130,145,${.5 + hot * .5})` : `rgba(255,232,190,${.5 + hot * .5})`; if (p.me && on) x.strokeStyle = '#FFF3DC'; x.stroke();
    // لمعة تلحق الضوء على حد الكبسولة
    if (on && p.near > .05){ x.save(); x.clip(); x.globalCompositeOperation = 'lighter'; glow(WHITE, clamp(L.x - p.x, -w / 2, w / 2), clamp(L.y - p.y, -h / 2, h / 2), 62, p.near * .5); x.restore(); }
    const ink2 = top && on && p.kick < .6 ? '#2A1206' : on ? '#FFF6E3' : 'rgba(210,195,240,.42)', y = -p.eh / 2 + 1; x.fillStyle = ink2; x.textBaseline = 'middle'; x.direction = 'rtl';
    x.font = `${p.fs * .82}px ${F}`; x.textAlign = 'center'; x.globalAlpha = on ? .75 : .5; x.fillText(i + 1, w / 2 - h * .06 - 16, y); x.globalAlpha = 1;
    if (!on){ for (let d = 0; d < 3; d++){ x.globalAlpha = .25 + .3 * (.5 + .5 * Math.sin(T * 5 - d * .8 - i)); x.beginPath(); x.arc((1 - d) * 13, y, 3.2, 0, TAU); x.fill(); } x.globalAlpha = 1; x.restore(); return; }
    x.font = `${p.fs}px ${F}`; x.textAlign = 'right'; let nm = p.name; const mx = w - 62 - x.measureText(String(p.score)).width; while (nm.length > 2 && x.measureText(nm + '…').width > mx + 8) nm = nm.slice(0, -1); x.fillText(nm === p.name ? nm : nm + '…', w / 2 - 34, y);
    const e = 1 - Math.pow(1 - p.cnt, 3), sc = on ? Math.round(mix(p.from, p.score, e)) : p.from; x.textAlign = 'left'; x.direction = 'ltr'; x.fillText(sc, -w / 2 + 17, y);
    if (p.eh > 5 && p.path){ const k = p.path.length, dx = Math.min(17, (w - 40) / Math.max(1, k)); x.globalAlpha = clamp(p.eh / 34, 0, 1); p.path.forEach((c, j) => { const X = (k - 1) * dx / 2 - j * dx, a = clamp((p.eh / 34) * (k + 3) - j, 0, 1) * 5.2; x.save(); x.translate(X, h / 2 - 17); x.rotate(Math.PI / 4); x.fillStyle = top ? { fast:'#2A1206', ok:'#0b6b55', no:'#b5142f' }[c] || 'rgba(42,18,6,.3)' : { fast:'#FFB627', ok:'#31D0AA', no:'#FF5D73' }[c] || 'rgba(255,243,220,.3)'; x.fillRect(-a, -a, a * 2, a * 2); if (c === 'fast'){ x.strokeStyle = x.fillStyle; x.lineWidth = 1.4; x.strokeRect(-a - 2.6, -a - 2.6, a * 2 + 5.2, a * 2 + 5.2); } x.restore(); }); x.globalAlpha = 1; }
    x.restore();
    if (top && on){ const c = Math.min(1, p.cnt * 1.6), cy0 = p.y - p.hh / 2 - 15 - (1 - c) * 46 + Math.sin(T * 2.2) * 2; x.globalAlpha = c; x.font = '30px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('👑', p.x, cy0); x.globalAlpha = 1; }
  }
  function draw(){
    x.setTransform(D, 0, 0, D, 0, 0); x.globalCompositeOperation = 'source-over'; if (!silkT || T - silkT > .05){ silk(T); silkT = T; }
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(sil, -20 - cx * .35, -20 - cy * .35, W + 40, H + 40); const dk = mode === 'play' ? .34 : .66; x.fillStyle = `rgba(12,5,28,${dk})`; x.fillRect(0, 0, W, H);
    x.save(); const q = shake * shake * 7; x.translate(W / 2 + (Math.random() - .5) * q, H / 2 + (Math.random() - .5) * q); x.scale(zoom, zoom); x.translate(-W / 2 - cx, -H / 2 - cy);
    x.globalCompositeOperation = 'lighter'; x.fillStyle = '#FFC56B';
    for (let Y = 8; Y < H; Y += 15) for (let X = 8; X < W; X += 15){ let a = clamp(1 - Math.hypot(X - L.x, Y - L.y) / 135, 0, 1); a *= a * .85; for (const r of rings){ const d = Math.abs(Math.hypot(X - r.x, Y - r.y) - r.R * r.e); if (d < 24) a += (1 - d / 24) * (1 - r.t / r.d) * .55; } if (a > .03){ x.globalAlpha = Math.min(1, a); const s = 1 + a * 1.7; x.fillRect(X - s / 2, Y - s / 2, s, s); } } x.globalAlpha = 1;
    if (ink.length > 2){ x.lineCap = 'round'; for (let i = 1; i < ink.length; i++){ x.globalAlpha = clamp(ink[i][2], 0, 1) * .55; x.strokeStyle = '#FFAE35'; x.lineWidth = 2; x.beginPath(); x.moveTo(ink[i - 1][0], ink[i - 1][1]); x.lineTo(ink[i][0], ink[i][1]); x.stroke(); } x.globalAlpha = 1; }
    for (const r of rings){ r.t += .016; const u = clamp(r.t / r.d, 0, 1); r.e = 1 - Math.pow(1 - u, 3); const a = (1 - u); x.strokeStyle = `rgba(${r.c},${a * .28})`; x.lineWidth = r.w * 2.6 * (1 - u * .6); x.beginPath(); x.arc(r.x, r.y, r.R * r.e + 1, 0, TAU); x.stroke(); x.strokeStyle = `rgba(${r.c},${a * .9})`; x.lineWidth = Math.max(.6, r.w * .5 * (1 - u)); x.stroke(); } rings = rings.filter(r => r.t < r.d);
    x.globalCompositeOperation = 'source-over'; for (let i = P.length - 1; i >= 0; i--) if (P[i] !== open) pill(P[i], i); if (open) pill(open, P.indexOf(open));
    x.globalCompositeOperation = 'lighter';
    for (const s of sparks){ s.l -= .016; s.vy += 300 * .016; s.vx *= .975; s.x += s.vx * .016; s.y += s.vy * .016; const a = clamp(s.l / s.m, 0, 1); x.strokeStyle = `rgba(${s.c},${a})`; x.lineWidth = s.s; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x - s.vx * .024, s.y - s.vy * .024); x.stroke(); } sparks = sparks.filter(s => s.l > 0);
    x.lineCap = 'round'; for (let i = 1; i < trail.length; i++){ const u = i / trail.length; x.strokeStyle = `rgba(255,${170 + 70 * u | 0},${70 + 140 * u | 0},${u * .8})`; x.lineWidth = u * 6; x.beginPath(); x.moveTo(trail[i - 1][0], trail[i - 1][1]); x.lineTo(trail[i][0], trail[i][1]); x.stroke(); }
    const b = 1 + .1 * Math.sin(T * 9) + (ptr ? .35 : 0); glow(GOLD, L.x, L.y, 105 * b, .85); glow(WHITE, L.x, L.y, 30 * b, 1); x.globalAlpha = .5; x.drawImage(WHITE, L.x - 85 * b, L.y - 2.5, 170 * b, 5); x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over'; for (const o of pops){ o.t += .016; const u = o.t / 1.25, a = clamp(o.t * 8, 0, 1) * clamp((1 - u) * 3, 0, 1); x.globalAlpha = a; x.font = `19px ${F}`; x.textAlign = 'center'; x.direction = 'ltr'; const Y = o.p.y - o.p.h / 2 - 4 - 20 * (1 - Math.pow(1 - u, 3)), X = o.p.x - o.p.w * .3, w = x.measureText(o.s).width + 18; x.fillStyle = '#0b7a61'; rr(X - w / 2, Y - 13, w, 26, 13); x.fill(); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(o.s, X, Y + 1); x.globalAlpha = 1; } pops = pops.filter(o => o.t < 1.25);
    x.restore(); if (flash > 0){ x.globalCompositeOperation = 'lighter'; const a = P[0]; glow(GOLD, a.x, a.y, W * 1.15, flash); glow(WHITE, a.x, a.y, W * .6, flash * flash * .8); x.globalCompositeOperation = 'source-over'; }
  }
  const api = {
    // list مرتبة من الأول: {id,name,score,pts,state,path:[fast|ok|no|none]}
    show(list, max = 7){
      size(); open = null; ptr = null; let v = list.slice(0, max); const old = Object.fromEntries(P.map(p => [p.id, p]));
      P = v.map((q, i) => { const o = old[q.id]; return { ...q, me:q.id === opt.me, from:q.from != null ? q.from : q.score - (q.pts || 0), x:o ? o.x : W / 2, y:o ? o.y : H + 40, vx:0, vy:0, rot:0, rv:0, kick:0, near:0, eh:0, cnt:0, on:0 }; }); layout(); P.forEach((p, i) => { if (!old[p.id]){ p.x = p.tx; p.y = p.ty + 60; } });
      cv.setAttribute('aria-label', 'الترتيب: ' + list.map((p, i) => `${i + 1} ${p.name} ${p.score}`).join('، ')); sparks = []; rings = []; pops = [];
      if (still){ P.forEach(p => { p.x = p.tx; p.y = p.ty; p.on = 1; p.cnt = 1; }); mode = 'play'; L.x = P[0].x; L.y = P[0].y - P[0].h / 2 - 8; draw(); opt.onDone && opt.onDone(); return; }
      start(); if (!raf){ last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    skip:finish, stop(){ cancelAnimationFrame(raf); raf = 0; }, get mode(){ return mode; }, _P:() => P
  };
  addEventListener('resize', () => { if (P.length && root.isConnected){ size(); layout(); } });
  try{ new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }).observe(root); }catch(e){}
  return api;
}
