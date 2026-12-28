// ديوان: الديوانية + ليلة ديوان — لوحة تسجيل النتيجة بعد كل لعبة
// الألعاب ترسل: window.__dwLast = {game, id, rank:[أسماء من الأول]} ثم حدث 'diwan-end'
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, get, set, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const CFG = {
  apiKey: "AIzaSyAmHBf9ITFqpdMua8HmS8QVjzGzeAU8oF4",
  authDomain: "wllf-krm.firebaseapp.com",
  databaseURL: "https://wllf-krm-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "wllf-krm",
  storageBucket: "wllf-krm.firebasestorage.app",
  messagingSenderId: "739493483068",
  appId: "1:739493483068:web:3e2d762044cd4b74bf6939"
};
const fb = (getApps && getApps().length) ? getApp() : initializeApp(CFG);
const db = getDatabase(fb), auth = getAuth(fb);
let USER = null;
const ready = new Promise(res => { let d = false; onAuthStateChanged(auth, u => { USER = u; if (!d){ d = true; res(); } }); });
const real = () => !!USER && !USER.isAnonymous;
const BASE = new URL('.', import.meta.url).href;

export const GAMES = {
  wllf:    { n: 'ولّف', i: '⚡', u: 'wllf/' },
  letters: { n: 'سباق الحروف', i: '🔤', u: 'letters/' },
  rtb:     { n: 'رتّبها', i: '🏆', u: 'rtb/' },
  hjn:     { n: 'حيوان جماد نبات', i: '🐪', u: 'hjn/' },
  lb:      { n: 'اللبيب', i: '🧠', u: 'lbb/' },
  by:      { n: 'البيرق', i: '🚩', u: 'byq/' },
  sf:      { n: 'صفّها', i: '🧵', u: 'sff/' },
  night:   { n: 'ليلة ديوان', i: '🌙', u: 'night.html' }
};
export const NIGHT_GAMES = ['wllf', 'letters', 'rtb', 'hjn', 'lb', 'by', 'sf'];

const LS = { get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }, del(k){ try{ localStorage.removeItem(k); }catch(e){} } };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AR = n => String(n).replace(/[<>&"']/g, '').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
export const norm = s => String(s || '').trim().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').toLowerCase();

/* ---------- ليلة ديوان (على جهاز المقدّم) ---------- */
export const Night = {
  get(){ const n = LS.get('dn_night', null); return n && Array.isArray(n.names) && Array.isArray(n.games) ? n : null; },
  save(n){ LS.set('dn_night', n); },
  clear(){ LS.del('dn_night'); },
  points(n){
    const p = n.names.map(() => ({ pts: 0, g1: 0, g2: 0 }));
    (n.res || []).forEach(r => { if (!r) return; (r.f || []).forEach(i => { if (p[i]){ p[i].pts += 3; p[i].g1++; } }); (r.s || []).forEach(i => { if (p[i]){ p[i].pts += 1; p[i].g2++; } }); });
    return p;
  },
  standings(n){ const p = Night.points(n); return n.names.map((nm, i) => ({ i, nm, ...p[i] })).sort((a, b) => b.pts - a.pts || b.g1 - a.g1); },
  record(n, gi, f, s){ n.res = n.res || []; n.res[gi] = { f, s, at: Date.now() }; if (gi === n.idx) n.idx = gi + 1; Night.save(n); }
};

/* ---------- الديوانية المفعّلة ---------- */
export const Active = {
  get(){ return LS.get('dw_active', null); },
  set(g, n){ LS.set('dw_active', { g, n }); },
  clear(){ LS.del('dw_active'); }
};
export async function members(g){
  const s = await get(ref(db, `dw/${g}/members`)); const m = s.val() || {};
  return Object.entries(m).map(([uid, v]) => ({ uid, n: (v && v.n) || 'عضو' }));
}
export async function logGame(g, game, w, p){
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const W = {}, P = {}; w.forEach(u => W[u] = true); p.forEach(u => P[u] = true);
  await set(ref(db, `dw/${g}/log/${id}`), { g: game, at: serverTimestamp(), by: USER.uid, w: W, p: Object.keys(P).length ? P : null });
  return id;
}

/* ---------- الواجهة ---------- */
const CSS = `
.dwpill{position:fixed;z-index:100000;top:calc(70px + env(safe-area-inset-top,0px));inset-inline-end:10px;border:0;border-radius:999px;padding:9px 14px;font:800 14px/1 'IBM Plex Sans Arabic','Tajawal',system-ui,sans-serif;
  background:#5b3a22;color:#f4ecdc;box-shadow:0 4px 14px rgba(0,0,0,.3),inset 0 0 0 2px #d9a441;cursor:pointer;animation:dwpop .5s ease}
@keyframes dwpop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
.dwov{position:fixed;inset:0;z-index:100001;background:rgba(20,12,6,.55);display:flex;align-items:flex-end;justify-content:center;animation:dwfade .2s ease}
@keyframes dwfade{from{opacity:0}}
.dwsh{width:100%;max-width:560px;max-height:88dvh;overflow:auto;background:#f4ecdc;color:#3b2414;border-radius:22px 22px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom,0px));
  font:500 16px/1.6 'IBM Plex Sans Arabic','Tajawal',system-ui,sans-serif;direction:rtl;text-align:right;animation:dwup .28s cubic-bezier(.2,.9,.3,1.2)}
@keyframes dwup{from{transform:translateY(100%)}}
.dwsh h3{margin:0 0 4px;font-size:20px;font-weight:800;color:#5b3a22}
.dwsh .sub{font-size:13px;color:#7a6248;margin-bottom:10px}
.dwsec{background:#fffaf0;border:1.5px solid #d6c3a0;border-radius:16px;padding:12px;margin-bottom:12px}
.dwchips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.dwchip{border:0;border-radius:999px;padding:8px 14px;font:700 15px/1.2 inherit;font-family:inherit;background:#e9dcc3;color:#3b2414;cursor:pointer;box-shadow:inset 0 0 0 1.5px #d6c3a0}
.dwchip.s1{background:#d9a441;color:#3b2414;box-shadow:0 2px 0 #9c7a2c}
.dwchip.s2{background:#b7c2cc;color:#1b2733}
.dwchip.sp{background:#5b3a22;color:#f4ecdc}
.dwchip.sw{background:#d9a441;color:#3b2414;box-shadow:0 2px 0 #9c7a2c}
.dwbtn{display:block;width:100%;border:0;border-radius:14px;padding:12px;margin-top:8px;font:800 16px/1.2 inherit;font-family:inherit;background:#a3211f;color:#fff;cursor:pointer;text-align:center;text-decoration:none}
.dwbtn.g{background:transparent;color:#5b3a22;box-shadow:inset 0 0 0 2px #5b3a22}
.dwbtn.b{background:#5b3a22;color:#f4ecdc}
.dwbtn:disabled{opacity:.5}
.dwrow{display:flex;justify-content:space-between;align-items:center;padding:6px 4px;border-bottom:1px dashed #d6c3a0;font-weight:700}
.dwrow:last-child{border-bottom:0}
.dwok{color:#2e7d32;font-weight:800;text-align:center;padding:6px}
.dwhint{font-size:12.5px;color:#7a6248}
`;
let styled = false;
function style(){ if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
function vib(p){ try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} }
function ding(){ try{ const A = new (window.AudioContext || window.webkitAudioContext)(); [784, 1047, 1319].forEach((f, i) => { const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + i * .09; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .25); o.connect(g).connect(A.destination); o.start(t); o.stop(t + .3); }); }catch(e){} }

let pill = null, INFO = null;
const doneIds = () => LS.get('dw_done', []);
function markDone(k){ const a = doneIds().filter(x => x !== k); a.push(k); LS.set('dw_done', a.slice(-200)); }

function showPill(label){
  style(); if (pill && pill.isConnected && pill.textContent === label) return; if (pill) pill.remove();
  pill = document.createElement('button'); pill.className = 'dwpill'; pill.type = 'button'; pill.textContent = label;
  pill.onclick = () => openSheet(INFO);
  document.body.appendChild(pill);
}

async function onEnd(info){
  if (!info || !info.game) return;
  await ready;
  INFO = info;
  const n = Night.get(), a = Active.get();
  const nightOpen = n && n.idx < n.games.length && !doneIds().includes('n:' + info.id);
  const dwOpen = a && real() && !doneIds().includes('d:' + info.id);
  if (!nightOpen && !dwOpen) return;
  showPill(nightOpen ? '🌙 سجّل نتيجة الليلة' : '🏕️ سجّل في الديوانية');
  if (nightOpen && !doneIds().includes('o:' + info.id)){ markDone('o:' + info.id); setTimeout(() => openSheet(info), 900); }
}

export async function openSheet(info, opts = {}){
  style(); await ready;
  info = info || INFO || { game: 'night', id: 'm' + Date.now(), rank: [] };
  const n = Night.get(), a = Active.get();
  const ov = document.createElement('div'); ov.className = 'dwov';
  const sh = document.createElement('div'); sh.className = 'dwsh'; ov.appendChild(sh);
  ov.onclick = e => { if (e.target === ov) close(); };
  const close = () => { ov.remove(); if (opts.onClose) opts.onClose(); };
  document.body.appendChild(ov);
  const g = GAMES[info.game] || { n: 'اللعبة', i: '🎲' };
  const rk = (info.rank || []).map(norm);

  /* --- قسم الليلة --- */
  let nightState = null;
  const gi = opts.gi != null ? opts.gi : (n ? Math.min(n.idx, n.games.length - 1) : 0);
  const showNight = n && (opts.gi != null || n.idx < n.games.length) && !doneIds().includes('n:' + info.id) && !opts.dwOnly;
  if (showNight){
    nightState = n.names.map(() => 0);
    const ex = (n.res || [])[gi];
    if (ex){ (ex.f || []).forEach(i => nightState[i] = 1); (ex.s || []).forEach(i => nightState[i] = 2); }
    else {
      const hits = rk.map(r => n.names.findIndex(nm => norm(nm) === r)).filter(i => i >= 0);
      if (hits[0] != null) nightState[hits[0]] = 1;
      if (hits[1] != null) nightState[hits[1]] = 2;
    }
  }
  /* --- قسم الديوانية --- */
  let mem = null, dwState = null, dwErr = '';
  const showDw = a && real() && !doneIds().includes('d:' + info.id) && !opts.nightOnly;
  if (showDw){
    try{ mem = await members(a.g); dwState = {}; mem.forEach(m => { const r = rk.indexOf(norm(m.n)); dwState[m.uid] = r === 0 ? 2 : r > 0 ? 1 : 0; }); }
    catch(e){ dwErr = 'ما قدرت أجيب أعضاء الديوانية.'; }
  }

  const paint = () => {
    const manual = /^(man|fix)/.test(String(info.id));
    let h = manual ? `<h3>${g.i} نتيجة ${esc(g.n)}</h3><p class="sub">اختر مين فاز.</p>` : `<h3>${g.i} انتهت ${esc(g.n)}!</h3><p class="sub">سجّل مين فاز، ويتحفظ لكم.</p>`;
    if (showNight){
      const lbl = ['', '🥇', '🥈'];
      h += `<div class="dwsec"><b>🌙 ليلة ديوان · اللعبة ${AR(gi + 1)} من ${AR(n.games.length)}</b>
        <p class="dwhint">اضغط مرة = الأول 🥇 (٣ نقاط)، مرتين = الثاني 🥈 (نقطة).</p>
        <div class="dwchips">${n.names.map((nm, i) => `<button class="dwchip ${nightState[i] ? 's' + nightState[i] : ''}" data-n="${i}">${lbl[nightState[i]] || ''} ${esc(nm)}</button>`).join('')}</div>
        <button class="dwbtn" id="dwN" ${nightState.includes(1) ? '' : 'disabled'}>سجّل نتيجة الليلة ✓</button></div>`;
    }
    if (showDw){
      h += `<div class="dwsec"><b>🏕️ ديوانية ${esc(a.n)}</b>
        <p class="dwhint">اضغط مرة = شارك، مرتين = فاز 🏆. اللي ما لعب خلّه فاضي.</p>
        ${dwErr ? `<p class="dwhint" style="color:#a3211f">${dwErr}</p>` : `<div class="dwchips">${mem.map(m => `<button class="dwchip ${dwState[m.uid] === 2 ? 'sw' : dwState[m.uid] === 1 ? 'sp' : ''}" data-u="${esc(m.uid)}">${dwState[m.uid] === 2 ? '🏆 ' : ''}${esc(m.n)}</button>`).join('')}</div>
        <button class="dwbtn b" id="dwD" ${Object.values(dwState).includes(2) ? '' : 'disabled'}>سجّل في الديوانية ✓</button>`}</div>`;
    }
    if (!showNight && !showDw) h += `<p class="dwok">✅ تسجّلت النتيجة</p>`;
    h += `<button class="dwbtn g" id="dwX">إغلاق</button>`;
    sh.innerHTML = h;
    sh.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const i = +b.dataset.n; nightState[i] = (nightState[i] + 1) % 3; if (nightState[i] === 1) nightState.forEach((v, j) => { if (j !== i && v === 1) nightState[j] = 0; }); vib(15); paint(); });
    sh.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const u = b.dataset.u; dwState[u] = (dwState[u] + 1) % 3; vib(15); paint(); });
    const bn = sh.querySelector('#dwN'); if (bn) bn.onclick = () => {
      const f = [], s = []; nightState.forEach((v, i) => { if (v === 1) f.push(i); if (v === 2) s.push(i); });
      const cur = Night.get(); if (!cur) return close();
      Night.record(cur, gi, f, s); markDone('n:' + info.id); ding(); vib([40, 30, 80]);
      const st = Night.standings(cur), last = cur.idx >= cur.games.length;
      sh.innerHTML = `<h3>🌙 تسجّلت!</h3><div class="dwsec">${st.map((r, k) => `<div class="dwrow"><span>${k === 0 ? '👑 ' : ''}${esc(r.nm)}</span><span>${AR(r.pts)} نقطة</span></div>`).join('')}</div>
        ${last ? `<a class="dwbtn" href="${BASE}night.html">🏆 شوف مين رفع كأس الليلة</a>`
          : `<a class="dwbtn" href="${BASE}night.html">اللعبة الجاية: ${GAMES[cur.games[cur.idx]].i} ${esc(GAMES[cur.games[cur.idx]].n)} ←</a>`}
        ${showDw ? '<button class="dwbtn b" id="dwMore">🏕️ سجّل بعد في الديوانية</button>' : ''}<button class="dwbtn g" id="dwX">إغلاق</button>`;
      sh.querySelector('#dwX').onclick = close;
      const mo = sh.querySelector('#dwMore'); if (mo) mo.onclick = () => { close(); openSheet(info, { dwOnly: true }); };
      if (pill && !(showDw)) { pill.remove(); pill = null; }
    };
    const bd = sh.querySelector('#dwD'); if (bd) bd.onclick = async () => {
      bd.disabled = true;
      const w = Object.keys(dwState).filter(u => dwState[u] === 2), p = Object.keys(dwState).filter(u => dwState[u] >= 1);
      try{ await logGame(a.g, info.game, w, p); markDone('d:' + info.id); ding(); vib([40, 30, 80]);
        sh.querySelector('.dwsec:last-of-type').innerHTML = `<p class="dwok">✅ تسجّلت في ديوانية ${esc(a.n)}</p><a class="dwbtn g" href="${BASE}dw.html#g=${a.g}">شوف الترتيب 🏕️</a>`;
        if (pill && (!showNight || doneIds().includes('n:' + info.id))){ pill.remove(); pill = null; }
      }catch(e){ bd.disabled = false; alert('ما قدرت أسجّل، تأكد من النت'); }
    };
    sh.querySelector('#dwX').onclick = close;
  };
  paint();
}

/* ---------- البلاغات (سباق الحروف، اللبيب، البيرق) ---------- */
const WHY = [['answer', 'الجواب غلط'], ['question', 'السؤال فيه خطأ أو مو واضح'], ['choice', 'الخيارات فيها مشكلة'], ['other', 'شي ثاني']];
export async function report(r){
  style(); await ready;
  const ov = document.createElement('div'); ov.className = 'dwov';
  const sh = document.createElement('div'); sh.className = 'dwsh'; ov.appendChild(sh);
  const close = () => ov.remove(); ov.onclick = e => { if (e.target === ov) close(); };
  document.body.appendChild(ov);
  let why = null;
  const reasons = WHY.filter(([k]) => k !== 'choice' || r.choices);
  const paint = () => {
    sh.innerHTML = `<h3>🚩 بلّغ عن خطأ</h3><p class="sub">${esc(r.q || '')}${r.a ? '<br>✅ ' + esc(r.a) : ''}</p>
      <div class="dwsec"><b>وش المشكلة؟</b><div class="dwchips">${reasons.map(([k, l]) => `<button class="dwchip ${why === k ? 'sp' : ''}" data-w="${k}">${l}</button>`).join('')}</div>
      <input id="dwT" maxlength="120" placeholder="${r.ph || 'وش الصح برأيك؟ (اختياري)'}" style="width:100%;font:inherit;padding:10px 12px;border-radius:12px;border:1.5px solid #d6c3a0;background:#fff;color:#3b2414;margin-top:6px">
      <button class="dwbtn" id="dwS" ${why ? '' : 'disabled'}>أرسل البلاغ</button></div><button class="dwbtn g" id="dwX">إلغاء</button>`;
    sh.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const t = sh.querySelector('#dwT').value; why = b.dataset.w; paint(); sh.querySelector('#dwT').value = t; });
    sh.querySelector('#dwX').onclick = close;
    sh.querySelector('#dwS').onclick = async () => {
      const t = sh.querySelector('#dwT').value.trim().slice(0, 120), btn = sh.querySelector('#dwS'); btn.disabled = true;
      const rec = { g: r.g, q: String(r.q || '').slice(0, 300), why, at: serverTimestamp() };
      if (r.a) rec.a = String(r.a).slice(0, 120);
      if (r.ref != null) rec.ref = String(r.ref).slice(0, 60);
      if (t) rec.t = t;
      try{ await set(ref(db, `grep/${r.g}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`), rec); sh.innerHTML = '<p class="dwok" style="font-size:18px">🙏 وصل بلاغك، شكرًا!</p><button class="dwbtn g" id="dwX">إغلاق</button>'; sh.querySelector('#dwX').onclick = close; setTimeout(close, 1600); }
      catch(e){ btn.disabled = false; alert('ما قدرت أرسل البلاغ، تأكد من النت'); }
    };
  };
  paint();
}

window.DW = { openSheet, Night, Active, GAMES, report };
window.addEventListener('diwan-end', e => onEnd(e.detail));
if (window.__dwLast) onEnd(window.__dwLast);
