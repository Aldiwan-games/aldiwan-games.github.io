// ديوان: عداد المتصلين — كل جوال يفتح لعبة يسجل دخوله، وإذا انقطع يتسجل خروجه لحاله. بدون أسماء ولا إيميلات.
// ?g=اللعبة ، و lazy=1 يعني ينتظر الصفحة تنادي DiwanOn() (عشان ما نفتح اتصال زايد في الصفحات اللي ما تحتاجه)
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, set, onValue, onDisconnect, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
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
let on = false;
function start(){
  if (on || !G) return; on = true;
  try{
    const db = getDatabase(getApps().length ? getApp() : initializeApp(CFG));
    onValue(ref(db, '.info/connected'), s => {
      if (!s.val()) return;
      const day = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);   // يوم الرياض
      const r = push(ref(db, 'live/' + day));
      set(r, { g: G, s: serverTimestamp() }).catch(() => {});
      onDisconnect(ref(db, `live/${day}/${r.key}/e`)).set(serverTimestamp()).catch(() => {});
    });
  }catch(e){}
}
window.DiwanOn = start;
if (!Q.get('lazy') || window.__diwanOn) start();
