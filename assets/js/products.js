/* Products pages: live search + category highlighting on the landing page, section highlighting on product pages. */
(function () {
  var q = document.getElementById('productSearch');
  if (q) {
    var rows = Array.prototype.slice.call(document.querySelectorAll('.product-row'));
    var cats = Array.prototype.slice.call(document.querySelectorAll('.pl-cat'));
    var none = document.getElementById('noProducts');
    q.addEventListener('input', function () {
      var t = q.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (r) {
        var ok = !t || r.getAttribute('data-search').indexOf(t) > -1;
        r.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      cats.forEach(function (c) {
        var any = Array.prototype.some.call(c.querySelectorAll('.product-row'), function (r) { return r.style.display !== 'none'; });
        c.style.display = any ? '' : 'none';
      });
      none.style.display = shown ? 'none' : '';
    });
  }
  function spy(linkSel, targetSel, attr) {
    var links = Array.prototype.slice.call(document.querySelectorAll(linkSel));
    var targets = Array.prototype.slice.call(document.querySelectorAll(targetSel));
    if (!links.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute(attr) === e.target.id || a.getAttribute(attr) === '#' + e.target.id); });
        var act = document.querySelector(linkSel + '.active');
        if (act && act.scrollIntoView) { var box = act.parentNode; box.scrollLeft = act.offsetLeft - box.clientWidth / 3; }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }
  spy('.pl-bar a', '.pl-cat', 'data-cat');
  spy('.pn-scroll a', '.p-sec', 'href');
})();
