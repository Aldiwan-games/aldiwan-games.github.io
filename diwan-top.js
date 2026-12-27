// ديوان: ترتيب رأس الصفحة على الآيفون — يغطي خلف الساعة والبطارية، ويرجّع الصفحة لفوق بعد ما يتسكر الكيبورد
(function(){
  var c = document.createElement('div'); c.id = 'diwanTop'; c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;left:0;right:0;top:-120px;height:calc(120px + env(safe-area-inset-top,0px));z-index:99990;pointer-events:none;background:' + ((document.currentScript && document.currentScript.dataset.c) || getComputedStyle(document.body).backgroundColor);
  document.body.appendChild(c);
  var typing = function(){ var a = document.activeElement; return !!a && /^(INPUT|TEXTAREA)$/.test(a.tagName); };
  var from = 0;
  addEventListener('focusin', function(e){ if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) from = scrollY; });
  addEventListener('focusout', function(){ setTimeout(function(){ if (!typing() && from < 5 && scrollY > 0 && scrollY < 130) scrollTo(0, 0); }, 300); });
})();
