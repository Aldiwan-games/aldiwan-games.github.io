/* ديوان: روليت توزيع اللاعبين على الفرق — اللبيب والبيرق ورتّبها وصفّها وسباق الحروف
   DiwanRoulette.open({ game, teams:[{n,c}], list:()=>[{id,n}] (اختياري: لاعبين داخلين بجوالاتهم), onDone(groups) }) */
(function(){
  // لكل لعبة ألوانها: الخلفية، البطاقة، الخط، الخط الخافت، الزر، خط الزر، ثم ألوان خانات العجلة [لون، خط]
  var P = {
    lbb:     { bg:'#3e0a0f', card:'#6e1a20', ink:'#F6EBD3', mut:'#d9b9a6', ac:'#E2B655', ai:'#3e0a0f', sl:[['#E2B655','#3e0a0f'],['#8a2a2f','#F6EBD3'],['#F6EBD3','#5a1016']] },
    byq:     { bg:'#F6EBD3', card:'#FBF4E4', ink:'#3A1F10', mut:'#7a5a41', ac:'#C2531B', ai:'#ffffff', sl:[['#C2531B','#ffffff'],['#FBF4E4','#5B2A12'],['#5B2A12','#F6EBD3']] },
    rtb:     { bg:'#0d1b33', card:'#16294a', ink:'#FFF3DC', mut:'#a9bbd8', ac:'#F5C542', ai:'#0d1b33', sl:[['#F5C542','#0d1b33'],['#21406e','#FFF3DC'],['#FFF3DC','#0d1b33']] },
    sff:     { bg:'#1d120c', card:'#322116', ink:'#f5e9d3', mut:'#c2a688', ac:'#e2b04a', ai:'#2a1808', sl:[['#b3261e','#ffffff'],['#efe2c6','#2a1808'],['#573c28','#f5e9d3']] },
    letters: { bg:'#15102f', card:'#231c4d', ink:'#FFF6E5', mut:'#b3acdf', ac:'#FFC94A', ai:'#15102f', sl:[['#FFC94A','#15102f'],['#342a6b','#FFF6E5'],['#FFF6E5','#15102f']] }
  };
  var MAX = 40, KEY = 'dw_roster';
  var AR = function(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var css = `
  .rl{position:fixed;inset:0;z-index:100000;background:var(--b);color:var(--i);direction:rtl;display:flex;flex-direction:column;font:400 17px/1.5 'IBM Plex Sans Arabic',system-ui,sans-serif;
    padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0)}
  .rl *{box-sizing:border-box} .rl button,.rl input{font:inherit;color:inherit;margin:0} .rl button{border:0;cursor:pointer;background:none}
  .rl :focus-visible{outline:3px solid var(--a);outline-offset:2px}
  .rl-top{display:flex;align-items:center;justify-content:space-between;padding:10px 14px 6px;flex:none;width:100%;max-width:620px;margin:0 auto}
  .rl-top h2{font:400 26px/1.2 'Lalezar','IBM Plex Sans Arabic',sans-serif;margin:0}
  .rl-top button{width:44px;height:44px;border-radius:50%;background:var(--c);font-weight:700;font-size:18px}
  .rl-main{flex:1;min-height:0;overflow:hidden auto;-webkit-overflow-scrolling:touch;padding:6px 14px 14px;width:100%;max-width:620px;margin:0 auto}
  .rl-foot{flex:none;padding:8px 14px 14px;display:grid;gap:8px;width:100%;max-width:620px;margin:0 auto}
  .rl .go{background:var(--a);color:var(--ai);font-weight:700;font-size:20px;border-radius:16px;padding:12px;width:100%}
  .rl .go:disabled{opacity:.4;cursor:not-allowed}
  .rl .gh{border-radius:14px;padding:10px;font-weight:700;font-size:16px;box-shadow:inset 0 0 0 2px var(--c2);width:100%}
  .rl .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .rl .rl-mut{color:var(--m);font-size:15px;margin:0}
  .rl form{display:flex;gap:8px;margin:10px 0 0}
  .rl input{flex:1;min-width:0;font-size:18px;padding:10px 12px;border-radius:12px;border:2px solid var(--c2);background:var(--c)}
  .rl form button{background:var(--a);color:var(--ai);font-weight:700;border-radius:12px;padding:0 20px}
  .rl .err{min-height:24px;font-size:15px;font-weight:700;margin:4px 0;color:var(--i)}
  .rl .who{display:flex;flex-wrap:wrap;gap:8px}
  .rl .nm{display:flex;align-items:center;background:var(--c);border-radius:12px;box-shadow:inset 0 0 0 2px var(--a);overflow:hidden;max-width:100%}
  .rl .nm .t{padding:8px 14px;min-height:44px;font-weight:700;overflow-wrap:anywhere;text-align:start}
  .rl .nm .x{width:40px;min-height:44px;color:var(--m);font-size:15px}
  .rl .nm.off{box-shadow:inset 0 0 0 2px var(--c2)} .rl .nm.off .t{opacity:.55;text-decoration:line-through;font-weight:400}
  .rl-play{display:flex;flex-direction:column;align-items:center;gap:10px;min-height:100%}
  .rl-w{position:relative;width:min(78vw,40vh,330px);aspect-ratio:1;flex:none;margin-top:12px}
  .rl-w canvas{width:100%;height:100%;display:block;will-change:transform}
  .rl-w svg{position:absolute;top:-14px;left:50%;width:34px;height:42px;margin-left:-17px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}
  .rl-now{font:400 27px/1.25 'Lalezar','IBM Plex Sans Arabic',sans-serif;text-align:center;min-height:36px;overflow-wrap:anywhere}
  .rl-now.rl-hit{animation:rlhit .35s cubic-bezier(.2,1.7,.4,1)}
  @keyframes rlhit{from{transform:scale(.7)}}
  .rl-ts{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;align-items:start}
  .rl-t{background:var(--c);border-radius:14px;padding:10px;box-shadow:inset 0 5px 0 var(--tc),inset 0 0 0 2px var(--c2);min-height:74px;min-width:0}
  .rl-t.rl-tn{box-shadow:inset 0 5px 0 var(--tc),inset 0 0 0 3px var(--a)}
  .rl-t h3{font:400 19px/1.2 'Lalezar','IBM Plex Sans Arabic',sans-serif;margin:4px 0 6px;display:flex;justify-content:space-between;gap:6px;overflow-wrap:anywhere}
  .rl-t h3 span:last-child{flex:none} .rl-t ul{list-style:none;margin:0;padding:0} .rl-t li{font-weight:700;padding:2px 0;overflow-wrap:anywhere}
  .rl-t li.rl-new{animation:rlin .4s cubic-bezier(.2,1.6,.4,1)}
  @keyframes rlin{from{transform:translateY(-16px) scale(.8);opacity:0}}
  @media (orientation:landscape) and (max-height:620px){
    .rl-top{max-width:none;padding-bottom:0} .rl-main,.rl-foot{max-width:none}
    .rl-play{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto 1fr;column-gap:24px;align-items:start}
    .rl-w{width:min(44vw,calc(100vh - 150px));grid-row:1/3}
  }
  @media (prefers-reduced-motion:reduce){.rl-now.rl-hit,.rl-t li.rl-new{animation:none}}`;

  /* ---- صوت خفيف: تكة العجلة ونغمة الوقوف ---- */
  var AC = null;
  function tone(f, d, v, w){
    try{
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime + (w || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .02);
    }catch(e){}
  }
  var vib = function(p){ try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} };

  // عشوائية عادلة
  function rnd(n){
    try{ var a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; }
    catch(e){ return Math.floor(Math.random() * n); }
  }
  function el(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (tag === 'button') e.type = 'button'; return e; }
  function load(){ try{ var v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v.filter(function(x){ return x && typeof x.n === 'string' && x.n; }).slice(0, MAX) : []; }catch(e){ return []; } }
  function store(a){ try{ localStorage.setItem(KEY, JSON.stringify(a.map(function(x){ return { n:x.n, off:!!x.off }; }))); }catch(e){} }

  /* ---- رسم العجلة: خانات الأسماء وحولها إطار سدو ---- */
  function draw(cv, names, p){
    var D = Math.min(3, window.devicePixelRatio || 1), S = (cv.clientWidth || 300) * D, c = cv.getContext('2d'), R = S / 2, n = names.length, s = 2 * Math.PI / n;
    cv.width = cv.height = S; c.translate(R, R);
    var rim = R * .9, i, a;
    c.fillStyle = p.ai === '#ffffff' ? '#5B2A12' : p.ai; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    var N = 44, st = 2 * Math.PI / N;
    for (i = 0; i < N; i++){
      a = i * st; c.fillStyle = i % 2 ? '#F6EBD3' : p.sl[0][0]; c.beginPath();
      c.moveTo(Math.cos(a) * rim * 1.01, Math.sin(a) * rim * 1.01); c.lineTo(Math.cos(a + st / 2) * R * .975, Math.sin(a + st / 2) * R * .975); c.lineTo(Math.cos(a + st) * rim * 1.01, Math.sin(a + st) * rim * 1.01); c.fill();
    }
    for (i = 0; i < n; i++){
      var col = p.sl[n % 2 && i === n - 1 && n > 1 ? 2 : i % 2];
      a = i * s - Math.PI / 2; c.fillStyle = col[0]; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, rim, a, a + s); c.closePath(); c.fill();
      c.save(); c.rotate(a + s / 2); c.fillStyle = col[1]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl';
      var f = Math.min(R * .17, n > 2 ? rim * .72 * s * .62 : R), t = names[i], w = rim * .6;
      c.font = '700 ' + f + "px 'IBM Plex Sans Arabic',sans-serif";
      var m = c.measureText(t).width; if (m > w){ f = Math.max(f * w / m, R * .06); c.font = '700 ' + f + "px 'IBM Plex Sans Arabic',sans-serif"; }
      if (n === 1){ c.rotate(Math.PI / 2); c.fillText(t, 0, -rim * .5); } else { c.translate(rim * .6, 0); c.rotate(Math.PI); c.fillText(t, 0, 0); }
      c.restore();
    }
    // السرّة: معيّن سدو
    [[.2, p.ai === '#ffffff' ? '#5B2A12' : p.ai], [.14, '#F6EBD3'], [.08, '#a3211f']].forEach(function(q, k){
      c.fillStyle = q[1]; c.beginPath(); if (!k) c.arc(0, 0, R * q[0], 0, 7); else { var r = R * q[0]; c.moveTo(0, -r); c.lineTo(r, 0); c.lineTo(0, r); c.lineTo(-r, 0); } c.closePath(); c.fill();
    });
  }

  var cur = null;
  function open(o){
    if (cur) cur();
    var p = P[o.game] || P.lbb, live = typeof o.list === 'function', back = document.activeElement;
    if (!document.getElementById('rl-css')){ var sc = el('style'); sc.id = 'rl-css'; sc.textContent = css; document.head.appendChild(sc); }
    var box = el('div', 'rl'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'روليت توزيع الفرق');
    var c2 = o.game === 'byq' ? '#dcc493' : 'rgba(255,255,255,.2)';
    [['b', p.bg], ['c', p.card], ['c2', c2], ['i', p.ink], ['m', p.mut], ['a', p.ac], ['ai', p.ai]].forEach(function(x){ box.style.setProperty('--' + x[0], x[1]); });
    var top = el('div', 'rl-top'), h = el('h2', '', '🎡 روليت الفرق'), x = el('button', '', '✕'); x.setAttribute('aria-label', 'إغلاق'); top.append(h, x);
    var main = el('div', 'rl-main'), foot = el('div', 'rl-foot'); box.append(top, main, foot);
    var html = document.documentElement, ov = html.style.overflow; html.style.overflow = 'hidden'; document.body.appendChild(box);

    var T = o.teams, run = 0, until = 0, gone = [], poll = 0, raf = 0, tmo = 0, off = {}, ros = live ? [] : load(), redraw = null;
    function close(){ run++; clearInterval(poll); cancelAnimationFrame(raf); clearTimeout(tmo); removeEventListener('keydown', esc); removeEventListener('resize', rs); html.style.overflow = ov; box.remove(); cur = null; shield(); try{ back && back.isConnected && back.focus({ preventScroll:true }); }catch(e){} }
    // ضغطتين ورا بعض: الضغطة الثانية ما تروح للزر اللي طلع مكانه، لا هنا ولا في اللعبة بعد ما نقفل
    function hold(){ until = Date.now() + 450; }
    function shield(){ var s = el('div'); s.style.cssText = 'position:fixed;inset:0;z-index:100000'; document.body.appendChild(s); setTimeout(function(){ s.remove(); }, 450); }
    box.addEventListener('click', function(e){ if (Date.now() < until && e.target.closest('.rl-foot')){ e.preventDefault(); e.stopPropagation(); } }, true);
    function esc(e){
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      var f = Array.from(box.querySelectorAll('button,input')).filter(function(q){ return !q.disabled; }), a = document.activeElement, i = f.indexOf(a);
      if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    }
    function rs(){ if (redraw) redraw(); }
    addEventListener('keydown', esc); addEventListener('resize', rs); x.onclick = close; cur = close;

    var all = function(){ return live ? o.list().map(function(q){ return { id:q.id, n:q.n, off:!!off[q.id] }; }) : ros; };
    var present = function(){ return all().filter(function(q){ return !q.off; }); };

    /* ---- ١: الأسماء ---- */
    function names(){
      hold(); run++; redraw = null; clearInterval(poll); main.textContent = ''; foot.textContent = '';
      var p1 = el('p', 'rl-mut', live ? 'اللي داخلين الغرفة. اضغط على الاسم لو ما بيلعب.' : 'اكتب أسماء الحاضرين. وإذا غاب أحد اضغط على اسمه، ويبقى محفوظ للمرة الجاية.');
      main.append(p1);
      var err = el('p', 'err'); err.setAttribute('role', 'status');
      if (!live){
        var f = el('form'), inp = el('input'), add = el('button', '', 'أضف'); add.type = 'submit';
        inp.placeholder = 'اسم اللاعب'; inp.autocomplete = 'off'; inp.enterKeyHint = 'done'; inp.setAttribute('aria-label', 'اسم اللاعب'); f.append(inp, add); main.append(f);
        inp.oninput = function(){ label(); };
        f.onsubmit = function(e){ e.preventDefault(); addNames(); inp.focus(); };
        var addNames = function(){
          var bad = '', k = 0;
          inp.value.split(/[،,\n]/).forEach(function(v){
            v = v.replace(/\s+/g, ' ').trim(); v = Array.from(v).slice(0, 16).join('').trim(); if (!v) return;
            if (ros.some(function(q){ return q.n === v; })) bad = '«' + v + '» موجود، زِد عليه حرف يميّزه';
            else if (ros.length >= MAX) bad = 'وصلت الحد: ' + AR(MAX) + ' اسم';
            else { ros.push({ n:v, off:false }); k++; }
          });
          if (k || !bad) inp.value = ''; store(ros); paint(); err.textContent = bad;
        };
      }
      main.append(err);
      var who = el('div', 'who'); main.append(who);
      var go = el('button', 'go'), sig = ''; foot.append(go);
      function paint(){
        var a = all(); sig = JSON.stringify(a); who.textContent = '';
        a.forEach(function(q, i){
          var d = el('div', 'nm' + (q.off ? ' off' : '')), t = el('button', 't', q.n); t.setAttribute('aria-pressed', String(!q.off));
          t.onclick = function(){ if (live) off[q.id] = !q.off; else { q.off = !q.off; store(ros); } paint(); };
          d.append(t);
          if (!live){ var r = el('button', 'x', '✕'); r.setAttribute('aria-label', 'احذف ' + q.n); r.onclick = function(){ ros.splice(i, 1); store(ros); paint(); }; d.append(r); }
          who.append(d);
        });
        label();
      }
      function label(){
        var k = present().length, more = !live && inp.value.trim();   // كتب اسم وما ضغط «أضف»: الزر يضيفه
        go.disabled = k < T.length && !more;
        go.textContent = more ? 'أضف ودوّر الروليت' : k < T.length ? 'تحتاجون ' + (T.length === 2 ? 'لاعبين اثنين' : AR(T.length) + ' لاعبين') + ' على الأقل' : 'دوّر الروليت (' + AR(k) + ')';
      }
      go.onclick = function(){ if (!live && inp.value.trim()){ addNames(); if (err.textContent) return; } if (present().length < T.length){ err.textContent = 'باقي أسماء، تحتاجون ' + AR(T.length) + ' على الأقل'; return; } gone = all().filter(function(q){ return q.off; }).map(function(q){ return q.id; }); spin(present().map(function(q){ return { id:q.id, n:q.n }; })); };
      paint();
      if (live) poll = setInterval(function(){ if (JSON.stringify(all()) !== sig) paint(); }, 700);
    }

    /* ---- ٢: الدوران ---- */
    function spin(people){
      var me = ++run, left = people.slice(), G = T.map(function(){ return []; }), turn = rnd(T.length), ang = 0, over = false;
      hold(); clearInterval(poll); main.textContent = ''; foot.textContent = '';
      var play = el('div', 'rl-play'), w = el('div', 'rl-w'), cv = el('canvas'), now = el('div', 'rl-now'), ts = el('div', 'rl-ts');
      now.setAttribute('aria-live', 'polite'); cv.setAttribute('aria-hidden', 'true');
      w.append(cv); w.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 34 42" aria-hidden="true"><path d="M17 42L3 15 17 1l14 14z" fill="#a3211f" stroke="#F6EBD3" stroke-width="2.5" stroke-linejoin="round"/><path d="M17 8l7 7-7 7-7-7z" fill="#F6EBD3"/></svg>');
      play.append(w, now, ts); main.append(play); main.scrollTop = 0;
      var cards = T.map(function(t){ var d = el('div', 'rl-t'), hh = el('h3'), b = el('span', '', t.n), k = el('span', '', AR(0)), u = el('ul'); d.style.setProperty('--tc', t.c); hh.append(b, k); d.append(hh, u); ts.append(d); return { d:d, k:k, u:u }; });
      var skip = el('button', 'gh', '⏭️ وزّع الباقي مرة وحدة'); foot.append(skip);
      var shown = people.slice(); redraw = function(){ draw(cv, shown.map(function(q){ return q.n; }), p); };   // المرسوم يبقى لين تبدأ اللفة الجاية
      redraw(); if (document.fonts && document.fonts.load) document.fonts.load("700 20px 'IBM Plex Sans Arabic'", 'ا').then(function(){ if (me === run && redraw) redraw(); }).catch(function(){});
      function give(i, anim){
        var q = left.splice(i, 1)[0], t = turn; G[t].push(q); turn = (turn + 1) % T.length;
        cards[t].u.append(el('li', anim ? 'rl-new' : '', q.n)); cards[t].k.textContent = AR(G[t].length); return [q, t];
      }
      function mark(t){ cards.forEach(function(q, i){ q.d.classList.toggle('rl-tn', i === t); }); }
      function next(){
        if (over || me !== run) return;
        if (!left.length) return done();
        shown = left.slice(); redraw(); mark(turn); now.classList.remove('rl-hit'); now.textContent = 'مين مع ' + T[turn].n + '؟';
        var n = left.length, s = 360 / n, i = rnd(n), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
        var goal = -(i * s + s / 2) + (n > 1 ? (rnd(61) - 30) / 100 * s : 0), from = ang, to = from + (n > 1 ? 1080 : 360) + (((goal - from) % 360) + 360) % 360, dur = calm ? 1 : n > 1 ? 2000 : 900, t0 = performance.now(), last = Math.floor(from / s), lt = 0;
        (function step(ts2){
          if (over || me !== run) return;
          var k = Math.max(0, Math.min(1, ((ts2 || t0) - t0) / dur)); ang = from + (to - from) * (1 - Math.pow(1 - k, 3)); cv.style.transform = 'rotate(' + ang + 'deg)';
          var b = Math.floor(ang / s); if (b !== last && ts2 - lt > 45){ tone(900, .03, .07); lt = ts2; } last = b;
          if (k < 1){ raf = requestAnimationFrame(step); return; }
          ang %= 360; var r = give(i, true);
          now.textContent = r[0].n + ' مع ' + T[r[1]].n; void now.offsetWidth; now.classList.add('rl-hit');
          tone(660, .16, .16); tone(990, .2, .16, .08); vib(40); tmo = setTimeout(next, left.length ? 850 : 700);
        })(t0);
      }
      skip.onclick = function(){ over = true; cancelAnimationFrame(raf); clearTimeout(tmo); while (left.length) give(rnd(left.length)); done(); };
      function done(){
        hold(); mark(-1); redraw = null; w.remove(); now.classList.remove('rl-hit'); now.textContent = 'هذي فرقكم!'; play.style.marginTop = '8px';
        [523, 659, 784].forEach(function(f, i){ tone(f, .2, .16, i * .09); }); vib([40, 30, 80]);
        foot.textContent = ''; var ok = el('button', 'go', 'اعتمد الفرق'), two = el('div', 'two'), re = el('button', 'gh', '🎡 أعد القرعة'), ed = el('button', 'gh', '✏️ عدّل الأسماء');
        two.append(re, ed); foot.append(ok, two);
        re.onclick = function(){ spin(people); }; ed.onclick = names;
        ok.onclick = async function(){ ok.disabled = re.disabled = ed.disabled = true; var good = true; try{ good = (await Promise.race([Promise.resolve(o.onDone(G, gone)), new Promise(function(r){ setTimeout(r, 8000, false); })])) !== false; }catch(e){ good = false; } if (me !== run) return; if (good) return close(); ok.disabled = re.disabled = ed.disabled = false; now.textContent = 'ما انحفظت، تأكد من النت واضغط مرة ثانية'; };
      }
      next();
    }
    names(); x.focus({ preventScroll:true });
  }

  /* ---- أسماء كل فريق في شاشة الانتظار (للألعاب اللي ما يدخلها اللاعب بجواله) ---- */
  var mem = {};
  function save(k, G){ var v = G.map(function(g){ return g.map(function(q){ return q.n; }); }); mem[k] = v; try{ sessionStorage.setItem('rl_' + k, JSON.stringify(v)); }catch(e){} }
  function read(k){ if (!mem[k]) try{ mem[k] = JSON.parse(sessionStorage.getItem('rl_' + k)); }catch(e){} return mem[k] || null; }
  function clear(k){ delete mem[k]; try{ sessionStorage.removeItem('rl_' + k); }catch(e){} }
  function row(k, t){ var v = read(k), g = v && v[t]; if (!g || !g.length) return ''; var d = el('div', 'rl-on', '👥 ' + g.join('، ')); d.style.cssText = 'font-size:15px;line-height:1.7;margin-top:4px;overflow-wrap:anywhere'; return d.outerHTML; }
  window.DiwanRoulette = { open:open, save:save, clear:clear, row:row };
})();
