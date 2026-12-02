(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var links = {};
  document.querySelectorAll('.menu a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); links[k].removeAttribute('aria-current'); });
          links[en.target.id].classList.add('active');
          links[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  var box = document.getElementById('console');
  if (!box) return;
  var lines;
  try { lines = JSON.parse(box.getAttribute('data-lines')); } catch (e) { return; }
  box.textContent = '';
  var rows = lines.map(function (text) {
    var p = document.createElement('p');
    var k = document.createElement('span'); k.className = 'k'; k.textContent = text.slice(0, 13);
    var v = document.createElement('span');
    p.appendChild(k); p.appendChild(v); box.appendChild(p);
    return { p: p, v: v, text: text.slice(13) };
  });
  if (reduce) { rows.forEach(function (r) { r.v.textContent = r.text; }); return; }
  var i = 0, c = 0;
  rows[0].p.classList.add('cursor');
  (function tick() {
    var r = rows[i];
    c++;
    r.v.textContent = r.text.slice(0, c);
    if (c >= r.text.length) {
      r.p.classList.remove('cursor');
      i++; c = 0;
      if (i >= rows.length) return;
      rows[i].p.classList.add('cursor');
      return setTimeout(tick, 220);
    }
    setTimeout(tick, 16);
  })();
})();
