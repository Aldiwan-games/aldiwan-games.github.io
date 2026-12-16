// ديوان: الوضع الفاتح والداكن — يحفظ اختيار اللاعب على جهازه
(function(){
  var KEY = "diwan-theme", root = document.documentElement;
  function saved(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function system(){ try { return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch(e){ return "light"; } }
  function apply(t){
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#1c130e" : "#5b3a22");
    var b = document.getElementById("themeBtn");
    if (b){ b.textContent = t === "dark" ? "☀️" : "🌙"; b.setAttribute("aria-label", t === "dark" ? "الوضع الفاتح" : "الوضع الداكن"); }
  }
  apply(saved() || system());
  // إذا ما اختار اللاعب بنفسه، يتبع وضع جواله لو تغيّر
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){ if (!saved()) apply(system()); }); } catch(e){}
  function addBtn(){
    if (document.getElementById("themeBtn")) return;
    var b = document.createElement("button");
    b.id = "themeBtn"; b.type = "button";
    b.addEventListener("click", function(){
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, t); } catch(e){}
      apply(t);
    });
    document.body.appendChild(b);
    apply(root.getAttribute("data-theme"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addBtn); else addBtn();
})();
