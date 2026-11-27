/* Мастер Бокс — поведение страницы */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  // ?figma — статичный режим для импорта в Figma (html.to.design): всё видно сразу, без анимаций
  const isStatic = /[?&](figma|static)\b/.test(location.search) || navigator.webdriver === true;
  if (isStatic) document.documentElement.classList.add('static');
  const reduce = isStatic || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Онлайн-смета (как в наброске) ---------- */
  const brand = $('#brand'), sum = $('#sum'), meta = $('#meta'), needle = $('#needle'), note = $('#est-note');
  let cur = $('#svc .on');
  const price = () => Math.round(+cur.dataset.p * +brand.value / 100) * 100;
  function calc() {
    const p = price();
    sum.textContent = p.toLocaleString('ru-RU') + ' ₽';
    meta.textContent = '≈ ' + cur.dataset.t + ' · цена фиксируется в смете';
    const a = -80 + Math.min(1, p / 26000) * 160;
    needle.style.transform = `rotate(${a}deg)`;
  }
  $$('#svc button').forEach(b => b.addEventListener('click', () => {
    cur.classList.remove('on'); cur.setAttribute('aria-pressed', 'false');
    b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
    cur = b; calc();
  }));
  brand.addEventListener('change', calc);
  calc();
  $('#est').addEventListener('submit', e => {
    e.preventDefault();
    note.classList.add('ok');
    note.textContent = `Смета МБ-2611 на ${price().toLocaleString('ru-RU')} ₽ закреплена. Мастер перезвонит за 10 минут.`;
  });

  /* ---------- До / После ---------- */
  const box = $('#ba-box'), after = $('#after'), hdl = $('#hdl'), knob = $('#hdl b');
  let d = false;
  function setP(p) {
    p = Math.max(0, Math.min(100, p));
    after.style.clipPath = `inset(0 0 0 ${p}%)`;
    hdl.style.left = p + '%';
    knob.setAttribute('aria-valuenow', Math.round(p));
  }
  const sx = x => { const r = box.getBoundingClientRect(); setP((x - r.left) / r.width * 100); };
  box.addEventListener('pointerdown', e => { d = true; box.classList.add('drag'); box.setPointerCapture(e.pointerId); sx(e.clientX); });
  box.addEventListener('pointermove', e => { if (d) sx(e.clientX); });
  const stop = () => { d = false; box.classList.remove('drag'); };
  box.addEventListener('pointerup', stop); box.addEventListener('pointercancel', stop);
  knob.addEventListener('keydown', e => {
    const v = +knob.getAttribute('aria-valuenow');
    if (e.key === 'ArrowLeft') { setP(v - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setP(v + 5); e.preventDefault(); }
  });

  /* ---------- Вкладки прайса ---------- */
  const tabs = $$('#ptabs .tab');
  function openTab(t) {
    tabs.forEach(x => {
      const on = x === t;
      x.classList.toggle('on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      const pane = $('#' + x.getAttribute('aria-controls'));
      pane.hidden = !on; pane.classList.toggle('on', on);
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => openTab(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); openTab(n);
    });
  });

  /* ---------- Мобильное меню ---------- */
  const burger = $('.burger'), mnav = $('#mnav');
  function menu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    mnav.setAttribute('aria-hidden', !open);
    $$('a', mnav).forEach(a => a.tabIndex = open ? 0 : -1);
  }
  menu(false);
  burger.addEventListener('click', () => menu(!document.body.classList.contains('menu-open')));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => menu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); } });
  window.matchMedia('(min-width:1101px)').addEventListener('change', e => { if (e.matches) menu(false); });

  /* ---------- Появление блоков ---------- */
  $$('.masters, .revs, .steps, .strip .in').forEach(g => $$(':scope > .rv', g).forEach((el, i) => el.classList.add('d' + Math.min(i, 4))));
  const steps = $('#stepsList');
  if (!('IntersectionObserver' in window) || reduce) {
    $$('.rv').forEach(e => e.classList.add('in')); steps.classList.add('go'); return;
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(e => io.observe(e));
  const so = new IntersectionObserver(es => { if (es[0].isIntersecting) { steps.classList.add('go'); so.disconnect(); } }, { threshold: .4 });
  so.observe(steps);
})();
