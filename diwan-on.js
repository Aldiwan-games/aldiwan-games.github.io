// ديوان: عداد المتصلين — كل جوال يفتح لعبة يسجل دخوله، وإذا انقطع أو تغطت الصفحة يتسجل خروجه.
// التسجيل صلاحيته ٥ دقايق ويتجدد والصفحة مفتوحة قدامه. اللي ما يتجدد، صفحة الإدارة ما تحسبه. بدون أسماء ولا إيميلات.
// ?g=اللعبة ، و lazy=1 يعني ينتظر الصفحة تنادي DiwanOn() (عشان ما نفتح اتصال زايد في الصفحات اللي ما تحتاجه)
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, update, onValue, onDisconnect, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
const CFG = {
  apiKey: "AIzaSyAmHBf9ITFqpdMua8HmS8QVjzGzeAU8oF4",
  authDomain: "wllf-krm.firebaseapp.com",
  databaseURL: "https://wllf-krm-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "wllf-krm",
  storageBucket: "wllf-krm.firebasestorage.app",
  messagingSenderId: "739493483068",
  appId: "1:739493483068:web:3e2d762044cd4b74bf6939"
};
const Q = new URL(import.meta.url).searchParams, G = Q.get('g');
const LEASE = 5 * 6e4;
let on = false, db, up = false, cur = null, at = 0;
// نسجل دخول جديد ونقفل القديم بنفس اللحظة، عشان ما ينحسب الجوال مرتين
function beat(){
  if (!up || document.hidden) return;
  const day = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);   // يوم الرياض
  const p = `live/${day}/${push(ref(db, 'live/' + day)).key}`, old = cur;
  const w = { [p]: { g: G, s: serverTimestamp() } };
  if (old) w[old + '/e'] = serverTimestamp();
  cur = p; at = Date.now();
  update(ref(db), w).catch(() => { if (cur === p) cur = null; });
  // بعد التسجيل، لأن السيرفر يفحص الصلاحية وقت الطلب
  onDisconnect(ref(db, p + '/e')).set(serverTimestamp()).catch(() => {});
  if (old) onDisconnect(ref(db, old + '/e')).cancel().catch(() => {});
}
function bye(){
  if (!cur) return;
  const p = cur; cur = null;
  onDisconnect(ref(db, p + '/e')).cancel().catch(() => {});
  update(ref(db), { [p + '/e']: serverTimestamp() }).catch(() => {});
}
function start(){
  if (on || !G) return; on = true;
  try{
    db = getDatabase(getApps().length ? getApp() : initializeApp(CFG));
    onValue(ref(db, '.info/connected'), s => { up = !!s.val(); cur = null; beat(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) bye(); else if (!cur) beat(); });
    addEventListener('pagehide', bye);
    setInterval(() => { if (!cur || Date.now() - at >= LEASE - 5e3) beat(); }, 3e4);
  }catch(e){}
}
window.DiwanOn = start;
if (!Q.get('lazy') || window.__diwanOn) start();
