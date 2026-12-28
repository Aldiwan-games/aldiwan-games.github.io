// ديوان: الدفع عن طريق ستريم. ما فيه مفاتيح هنا، المفاتيح كلها في السيرفر
import { getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export const PAY = {
  api: "https://diwan-pay.aldiwan-games.workers.dev",      // رابط السيرفر في Cloudflare
  on: false     // true = الاشتراك مفتوح للكل. قبلها التجربة عن طريق ‎subscribe.html?g=wllf&test=1
};
const user = () => { const u = getApps().length ? getAuth(getApp()).currentUser : null; return u && !u.isAnonymous ? u : null; };
export async function payCall(path, body){
  const u = user(); if (!PAY.api || !u) throw new Error("login");
  const opt = { method: "POST", cache: "no-store", headers: { "Content-Type": "application/json", Authorization: "Bearer " + await u.getIdToken() }, body: JSON.stringify(body) };
  let r, j;
  for (let i = 0; ; i++){       // لو انقطع النت لحظة نعيد المحاولة، والسيرفر يرجّع نفس رابط الدفع
    try { r = await fetch(PAY.api + path, opt); j = await r.json(); break; }
    catch(e){ if (i >= 2) throw new Error("net"); await new Promise(z => setTimeout(z, 1500)); }
  }
  if (!r.ok) throw new Error(j.error || "server");
  return j;
}
// أول لعبة بالنسخة المدفوعة: تنحفظ مرة وحدة بس (سياسة الاسترجاع)
window.DiwanPlayed = async game => {
  try {
    const u = user(); if (!u || !PAY.api) return;
    const k = `diwan_first_${game}_${u.uid}`; if (localStorage.getItem(k)) return;
    if ((await payCall("/played", { game })).ok) localStorage.setItem(k, "1");
  } catch(e){}
};
