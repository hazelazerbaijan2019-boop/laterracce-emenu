/* La Terracce e-menyusu. Data menu.js-dən gəlir (../build.py) */
(function () {
  'use strict';
  var M = window.MENU, V = '?v=8';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var calm = !document.documentElement.classList.contains('mv');
  var money = function (v) { return (Number.isInteger(v) ? v : v.toFixed(2)) + ' ₼'; };
  var fold = function (s) { return String(s).toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9а-я]+/g, ' ').trim(); };
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';
  var dish = function (f, s) { return 'img/d/' + f + (s ? '-s' : '') + '.webp' + V; };

  /* ---------- menyu ---------- */
  var ALL = [];
  function add(i) { return '<button class="add" type="button" data-add="' + i + '" aria-label="Siyahıma əlavə et: ' + esc(ALL[i].n) + '">' + PLUS + '</button>'; }
  function card(i) {
    var o = ALL[i];
    return '<article class="c' + (o.b ? ' big' : '') + (o.f ? '' : ' nf') + '"><button class="t" type="button" data-i="' + i + '">' +
      (o.f ? '<span class="ph"><img src="' + dish(o.f, 1) + '" srcset="' + dish(o.f, 1) + ' 620w,' + dish(o.f) + ' 1200w" sizes="' + (o.b ? '(min-width:900px) 52vw,92vw' : '(min-width:900px) 210px,240px') + '" alt="" loading="lazy" decoding="async"></span>' : '') +
      '<span class="m"><span class="n">' + esc(o.n) + '</span>' + (o.d ? '<span class="d">' + esc(o.d) + '</span>' : '') + '<span class="pr">' + money(o.p) + '</span></span></button>' + add(i) + '</article>';
  }
  /* iri foto, dörd sıra, yenə iri foto */
  function flow(a) {
    var b = a.filter(function (i) { return ALL[i].b; }), r = a.filter(function (i) { return !ALL[i].b; }), out = [], k = 0;
    while (b.length || k < r.length) { if (b.length) out.push(b.shift()); out = out.concat(b.length ? r.slice(k, k + 4) : r.slice(k)); k = b.length ? k + 4 : r.length; }
    return out;
  }
  /* zalın döşəməsi: dama xanaları fotonu bölmənin rənginə keçirir */
  function floor(cls, up) {
    var P = [[2, 7], [1, 3, 5, 7, 9], [0, 2, 4, 6, 8]], h = '';
    if (up) P = [[1, 3, 5, 7, 9], [0, 4, 8]];
    P.forEach(function (row, r) { h += '<u>' + row.map(function (c) { return '<b style="--c:' + c + '"></b>'; }).join('') + '</u>'; });
    return '<i class="floor ' + cls + '" aria-hidden="true">' + h + '</i>';
  }
  function setBlock() {
    return '<section class="set" id="z-set"><div class="se-im"><img src="img/h/set.webp' + V + '" alt="Dörd nəfərlik kabab süfrəsi" loading="lazy" decoding="async"></div><div class="se-t"><h2>Dörd nəfərlik setlər</h2>' + M.set.map(function (s) {
      var i = ALL.push({ n: s.n, p: s.p, d: s.d, z: 'Setlər', g: [] }) - 1;
      return '<article class="se"><h3>' + esc(s.n.split(',')[0]) + '</h3><p class="se-p">' + money(s.p) + '</p><ul>' + s.c.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><button class="btn wh" type="button" data-add="' + i + '">Siyahıma əlavə et</button></article>';
    }).join('') + '<p class="se-n">Setlər yalnız həftəiçi günlər üçündür.</p></div></section>';
  }
  var prev = 'k';
  $('#menu').innerHTML = M.z.map(function (z) {
    var min = Infinity, n = 0, body = z.s.map(function (s) {
      var idx = s.l.map(function (o) { min = Math.min(min, o.p); n++; o.z = z.t; return ALL.push(o) - 1; });
      idx = flow(idx); idx.forEach(function (i) { ALL[i].g = idx; });
      return (s.t ? '<h3 class="sub">' + esc(s.t) + '</h3>' : '') + '<div class="cs">' + idx.map(card).join('') + '</div>';
    }).join('');
    var h = '<section class="z ' + z.bg + '" id="z-' + z.id + '"><div class="hall"><div class="hs"><img src="img/h/' + z.id + '.webp' + V + '" alt="" loading="lazy" decoding="async">' + floor('ft ' + prev, 1) + floor('fb') + '<i class="edge"></i><h2>' + esc(z.t) + '</h2><p>' + n + (z.id === 'icki' ? ' içki, ' : ' yemək, ') + money(min) + '-dan</p></div></div><div class="body">' + body + '</div></section>';
    prev = z.bg; if (z.id === 'kabab') { h += setBlock(); prev = 'r'; }
    return h;
  }).join('');
  $('#elaqe .hs').insertAdjacentHTML('beforeend', floor('ft ' + prev, 1) + floor('fb'));
  $('#halls').innerHTML = M.z.map(function (z) { return '<a href="#z-' + z.id + '"><img src="img/h/' + z.id + '-s.webp' + V + '" alt="" width="420" height="525"><span>' + esc(z.t) + '</span></a>'; }).join('');
  $('#tabs').innerHTML = '<b class="pill"></b>' + M.z.map(function (z) { return '<a href="#z-' + z.id + '">' + esc(z.tab) + '</a>' + (z.id === 'kabab' ? '<a href="#z-set">Setlər</a>' : ''); }).join('');

  /* ---------- siyahı ---------- */
  var L = []; try { L = JSON.parse(localStorage.getItem('laterracce')) || []; } catch (e) {}
  /* qiymət həmişə menyudan götürülür, köhnə siyahıda köhnə qiymət qalmasın */
  L = L.filter(function (x) { var o = ALL.filter(function (a) { return a.n === x.n; })[0]; if (o) x.p = o.p; return o && x.q > 0; });
  var toastT, total = function () { return L.reduce(function (a, x) { return a + x.q * x.p; }, 0); };
  function save() {
    try { localStorage.setItem('laterracce', JSON.stringify(L)); } catch (e) {}
    var n = L.reduce(function (a, x) { return a + x.q; }, 0), c = $('#cnt');
    $('#dList').hidden = !n; document.body.classList.toggle('has', !!n); c.textContent = n; $('#sum').textContent = money(total());
    c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
  }
  function put(i, q) {
    var o = ALL[i], x = L.filter(function (y) { return y.n === o.n; })[0]; if (x) x.q += q; else L.push({ n: o.n, p: o.p, q: q });
    save(); if (navigator.vibrate) navigator.vibrate(8);
    var t = $('#toast'); t.textContent = 'Siyahınıza əlavə olundu'; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 1500);
  }
  function drawList() {
    $('#liIn').innerHTML = '<div class="li-h"><h2>Siyahım</h2><button type="button" class="x" data-x aria-label="Bağla">×</button></div>' + (!L.length ? '<p class="none">Hələ boşdur. Yeməyin yanındakı + düyməsinə toxunun.</p>' :
      L.map(function (x, k) { return '<div class="li"><span class="m"><span class="n">' + esc(x.n) + '</span><small>' + money(x.p) + '</small></span><span class="qt"><button type="button" data-q="-1" data-k="' + k + '" aria-label="Azalt">−</button><span>' + x.q + '</span><button type="button" data-q="1" data-k="' + k + '" aria-label="Artır">+</button></span></div>'; }).join('') +
      '<p class="sum"><span>Cəmi</span>' + money(total()) + '</p><p class="tell">Bu ekranı ofisianta göstərin.</p><button type="button" class="clr" data-clr>Siyahını təmizlə</button>');
  }
  $('#list').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.q) { var x = L[+t.dataset.k]; x.q += +t.dataset.q; if (x.q < 1) L.splice(+t.dataset.k, 1); save(); drawList(); }
    if ('clr' in t.dataset) { L = []; save(); drawList(); }
  });

  /* ---------- pəncərələr: telefonun geri düyməsi bağlayır ---------- */
  var lenis = !calm && window.Lenis ? new Lenis({ lerp: .1, autoRaf: true }) : null;
  var cur = null, after = null, closing = false; /* closing: iki sürətli toxunuş saytdan çıxarmasın */
  function openD(d) { if (cur) { cur.close(); cur = d; } else { cur = d; history.pushState({ d: 1 }, ''); } document.documentElement.style.overflow = 'hidden'; if (lenis) lenis.stop(); d.showModal(); }
  function closeD(fn) { if (!cur) return fn && fn(); if (closing) return; closing = true; after = fn || null; history.back(); }
  addEventListener('popstate', function () { closing = false; if (cur) { cur.close(); cur = null; } document.documentElement.style.overflow = ''; if (lenis) lenis.start(); var f = after; after = null; if (f) requestAnimationFrame(f); });
  $$('dialog').forEach(function (d) {
    d.addEventListener('cancel', function (e) { e.preventDefault(); closeD(); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) closeD(); });
  });

  /* ---------- yemək ---------- */
  var st = { i: 0, q: 1 };
  function fill(i, dir) {
    var o = ALL[i], g = o.g, k = g.indexOf(i), a = g[k - 1], b = g[k + 1]; st = { i: i, q: 1 };
    $('#shIn').innerHTML = '<button type="button" class="x" data-x aria-label="Bağla">×</button><div id="shM">' + (o.f ? '<div class="s-im' + (o.z === 'İçkilər' ? ' dr' : '') + '"><img src="' + dish(o.f) + '" alt="' + esc(o.n) + '"></div>' : '') +
      '<div class="s-b' + (o.f ? '' : ' s-n') + '"><h2>' + esc(o.n) + '</h2>' + (o.d ? '<p class="d">' + esc(o.d) + '</p>' : '') + '<p class="pr">' + money(o.p) + '</p></div>' +
      '<div class="s-nv">' + (a != null ? '<button type="button" data-to="' + a + '">← ' + esc(ALL[a].n) + '</button>' : '') + (b != null ? '<button type="button" data-to="' + b + '">' + esc(ALL[b].n) + ' →</button>' : '') + '</div></div>' +
      '<div class="s-f"><span class="qt"><button type="button" data-n="-1" aria-label="Azalt">−</button><span id="sQ">1</span><button type="button" data-n="1" aria-label="Artır">+</button></span><button type="button" class="btn" data-put></button></div>';
    $('#shIn').scrollTop = 0; upd();
    if (dir && !calm) $('#shM').animate([{ transform: 'translateX(' + dir * 60 + 'px)', opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function upd() { $('#sQ').textContent = st.q; $('#sheet [data-put]').textContent = 'Əlavə et, ' + money(ALL[st.i].p * st.q); }
  function step(d) { var g = ALL[st.i].g, j = g[g.indexOf(st.i) + d]; if (j != null) fill(j, d); }
  $('#sheet').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return; var D = t.dataset;
    if (D.n) { st.q = Math.max(1, st.q + +D.n); upd(); }
    else if (D.to) step(ALL[st.i].g.indexOf(+D.to) - ALL[st.i].g.indexOf(st.i));
    else if ('put' in D) { put(st.i, st.q); fly($('#shIn img')); closeD(); }
  });
  (function () { var x0, y0, el = $('#shIn'); el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1); }, { passive: true }); })();
  addEventListener('keydown', function (e) { if (cur && cur.id === 'sheet' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1); });

  /* ---------- axtarış və keçid ---------- */
  function hits(v) {
    var w = fold(v).split(' ').filter(Boolean); if (!w.length) return null;
    return ALL.map(function (o, i) { return i; }).filter(function (i) { var t = ' ' + fold(DIL.all(ALL[i].n) + ' ' + DIL.all(ALL[i].d) + ' ' + DIL.all(ALL[i].z)); return w.every(function (x) { return t.indexOf(' ' + x) > -1 || x.length > 3 && t.indexOf(x) > -1; }); })
      .sort(function (a, b) { var r = function (i) { var k = (' ' + fold(DIL.tr(ALL[i].n))).indexOf(' ' + w[0]); return k < 0 ? 999 : k; }; return r(a) - r(b); });
  }
  function drawNav() {
    var r = hits($('#q').value);
    $('#navB').innerHTML = !r ? '<div class="nv">' + $$('#tabs a').map(function (a) { return '<a href="' + a.getAttribute('href') + '">' + esc((M.z.filter(function (z) { return '#z-' + z.id === a.getAttribute('href'); })[0] || { t: 'Setlər' }).t) + '</a>'; }).join('') + '<a href="#elaqe">Masa sifarişi və ünvan</a></div>' :
      !r.length ? '<p class="none">«' + esc($('#q').value) + '» tapılmadı. Başqa sözlə yoxlayın: plov, quzu, pasta.</p>' :
      '<div class="res">' + r.map(function (i) { var o = ALL[i]; return '<button class="t" type="button" data-ri="' + i + '">' + (o.f ? '<img src="' + dish(o.f, 1) + '" alt="" loading="lazy">' : '') + '<span class="m"><span class="n">' + esc(o.n) + '</span><small>' + esc(o.z) + '</small></span><span class="pr">' + money(o.p) + '</span></button>'; }).join('') + '</div>';
  }
  function jump(id) {
    var el = document.getElementById(id); if (!el) return;
    var at = function () { return el.getBoundingClientRect().top + scrollY - (id === 'zallar' || id === 'bas' ? 0 : $('#bar').offsetHeight - 1); }, y = at(), far = innerHeight * .9;
    if (!lenis) return scrollTo({ top: y, behavior: 'instant' });
    if (Math.abs(y - scrollY) > far) lenis.scrollTo(y > scrollY ? y - far : y + far, { immediate: true, force: true });
    requestAnimationFrame(function () { lenis.scrollTo(at(), { duration: .95, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, force: true }); });
  }
  $('#q').addEventListener('input', drawNav); $('#qf').addEventListener('submit', function (e) { e.preventDefault(); $('#q').blur(); });
  $('#navB').addEventListener('click', function (e) { var r = e.target.closest('[data-ri]'); if (r) { fill(+r.dataset.ri); openD($('#sheet')); } });
  $('#dQ').addEventListener('click', function () { $('#q').value = ''; drawNav(); openD($('#nav')); $('#q').focus(); });
  $('#dList').addEventListener('click', function () { drawList(); openD($('#list')); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); var id = a.getAttribute('href').slice(1); return cur ? closeD(function () { jump(id); }) : jump(id); }
    var p = e.target.closest('[data-add]'); if (p) { put(+p.dataset.add, 1); return fly($('img', p.closest('article'))); }
    var t = e.target.closest('#menu [data-i]'); if (t) { fill(+t.dataset.i); openD($('#sheet')); }
  });
  var tabs = $('#tabs'), pill = $('.pill');
  function mark(a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
  addEventListener('resize', function () { var a = $('[aria-current]', tabs); if (a) mark(a); }); /* dil dəyişəndə adların eni dəyişir */
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { var a = $('a[href="#' + x.target.id + '"]', tabs); if (a) x.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    var a = $('[aria-current]', tabs); pill.style.opacity = a ? 1 : 0; if (!a) return;
    mark(a);
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: a.offsetLeft - 12, behavior: calm ? 'instant' : 'smooth' });
  }, { rootMargin: '-30% 0px -69% 0px' });
  $$('#menu>section').forEach(function (x) { io.observe(x); });

  /* ---------- hərəkət ---------- */
  function fly(im) {
    if (calm || !im) return;
    var a = im.getBoundingClientRect(), z = Math.min(a.width, a.height, 150), d = $('#dList').getBoundingClientRect(), n = new Image();
    n.src = im.currentSrc || im.src; n.className = 'fly'; n.alt = ''; n.style.cssText = 'width:' + z + 'px;height:' + z + 'px;left:' + (a.left + (a.width - z) / 2) + 'px;top:' + (a.top + (a.height - z) / 2) + 'px';
    document.body.appendChild(n);
    var x = d.left + 110 - (a.left + a.width / 2), y = innerHeight - 44 - (a.top + a.height / 2);
    n.animate([{ transform: 'none' }, { transform: 'translate(' + x * .35 + 'px,' + (y * .35 - 90) + 'px) scale(.8)', offset: .4 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(.16)' }], { duration: 700, easing: 'cubic-bezier(.45,.05,.6,1)' }).onfinish = function () { n.remove(); };
  }
  if (!calm) {
    var hi = $('.hi'); (hi.decode ? hi.decode() : Promise.resolve()).then(window.acil, window.acil);
    var ly = scrollY, lt = 0, fast = false; /* sürətli sürüşdürmədə kartlar animasiyasız açılır */
    addEventListener('scroll', function (e) { var dt = e.timeStamp - lt; if (dt > 60) { fast = dt < 400 && Math.abs(scrollY - ly) / dt > 1.6; lt = e.timeStamp; ly = scrollY; } }, { passive: true });
    var up = new IntersectionObserver(function (en) {
      var n = 0; en.forEach(function (x) { if (!x.isIntersecting && x.boundingClientRect.top > 0) return; var t = x.target; up.unobserve(t); if (fast) return t.classList.remove('wait'); t.style.setProperty('--dl', Math.min(n++, 5) * .07 + 's'); t.classList.add('go'); t.classList.remove('wait'); setTimeout(function () { t.classList.remove('go'); }, 1400); });
    }, { rootMargin: '0px 0px -2% 0px' });
    $$('.c,.sub,.hs h2,.hs p,.se,.set h2,.e>*,#halls a').forEach(function (x) { x.classList.add('wait'); up.observe(x); });
  }
  if (L.length) save();
  history.scrollRestoration = 'manual'; if (location.hash) jump(location.hash.slice(1));
  window.__P = { ALL: ALL, hits: hits, L: function () { return L; } };
})();
