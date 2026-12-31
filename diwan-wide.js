// ديوان: ترتيب الألعاب والجوال بالعرض (عكس الشاشة على التلفزيون) — رتّبها وسباق الحروف وصفّها
(function(){
  var MQ = matchMedia('(orientation:landscape) and (min-aspect-ratio:3/2)'), app = document.getElementById('app'), dock = document.getElementById('dock'), again = null, tm = 0;
  function scr(n){ var b = document.body; if (n) b.dataset.scr = n; else delete b.dataset.scr; b.classList.toggle('wfix', !!n && n !== 'form' && n !== 'team'); }
  // أكبر خط يدخل في مكانه بدون ما ينقص
  function fit(){
    if (!MQ.matches) return;
    app.querySelectorAll('[data-fit]').forEach(function(e){
      for (var f = +e.dataset.fit || 13; f >= 4; f -= .5){ e.style.setProperty('--qf', f); if (e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth + 1) break; }
    });
  }
  new MutationObserver(function(ms){ if (ms.some(function(m){ return !(m.target.closest && m.target.closest('.timer,#bigtime')); })) fit(); }).observe(app, { childList:true, subtree:true });
  new MutationObserver(function(){ document.body.classList.toggle('nodock', dock.hidden); fit(); }).observe(dock, { attributes:true, attributeFilter:['hidden'] });
  document.body.classList.toggle('nodock', dock.hidden);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  // النهاية مرسومة على قد مكانها، فلو انلف الجوال نعيد رسمها
  addEventListener('resize', function(){ fit(); clearTimeout(tm); tm = setTimeout(function(){
    var f = document.getElementById('fin') || document.getElementById('rug'), c = f && f.querySelector('canvas');
    if (c && again && (Math.abs(c.offsetWidth - f.clientWidth) > 8 || (MQ.matches && Math.abs(c.offsetHeight - f.clientHeight) > 8))) again();
  }, 300); });
  // ضغطتين ورا بعض: الزر الجديد يطلع مكان القديم، فنتجاهل الضغط لحظة بعد ما تتغير الأزرار
  var until = 0;
  dock.addEventListener('click', function(e){ var b = e.target.closest('button'); if (b && !b.form && Date.now() < until){ e.stopPropagation(); e.preventDefault(); } }, true);
  window.DiwanWide = { hold:function(ms){ until = Date.now() + (ms || 650); }, scr:scr, fit:fit, onEnd:function(fn){ again = fn; } };
})();
