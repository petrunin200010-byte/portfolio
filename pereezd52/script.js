/* Переезд52 — поведение страницы */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Калькулятор: (машина + грузчики × 600) × часы ---------- */
  const st = { car: 1200, men: 2, hrs: 3 };
  const lim = { men: [0, 6], hrs: [2, 10] };
  const MAN = 600;
  const sum = $('#sum');
  const rub = n => n.toLocaleString('ru-RU') + ' ₽';
  const total = () => (st.car + st.men * MAN) * st.hrs;

  function upd(flash) {
    $('#men').textContent = st.men;
    $('#hrs').textContent = st.hrs;
    sum.textContent = rub(total());
    $$('#car button').forEach(b => {
      const on = +b.dataset.v === st.car;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    if (flash) { sum.classList.remove('flash'); void sum.offsetWidth; sum.classList.add('flash'); }
  }

  $$('#car button').forEach(b => b.addEventListener('click', () => { st.car = +b.dataset.v; upd(true); }));
  $$('.step button').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.t;
    st[k] = Math.min(lim[k][1], Math.max(lim[k][0], st[k] + +b.dataset.d));
    upd(true);
  }));

  /* Кнопки «Посчитать» в тарифах переносят машину и бригаду в путевой лист */
  $$('[data-car]').forEach(b => b.addEventListener('click', () => {
    st.car = +b.dataset.car;
    st.men = +b.dataset.men;
    upd(true);
    $('#calc').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => $('#from').focus({ preventScroll: true }), reduce ? 0 : 700);
  }));

  /* Отправка путевого листа: проверяем адреса, подтверждаем цену */
  const form = $('#calc');
  const note = $('#bill-note');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let firstBad = null;
    [['from', 'Укажите, откуда забрать вещи'], ['to', 'Укажите, куда везём']].forEach(([id, msg]) => {
      const inp = $('#' + id), err = $('#' + id + '-err');
      const bad = inp.value.trim().length < 3;
      inp.classList.toggle('bad', bad);
      inp.setAttribute('aria-invalid', bad);
      if (bad) inp.setAttribute('aria-describedby', id + '-err'); else inp.removeAttribute('aria-describedby');
      err.textContent = bad ? msg : '';
      if (bad && !firstBad) firstBad = inp;
    });
    if (firstBad) { firstBad.focus(); return; }
    note.classList.add('ok');
    note.textContent = 'Цена ' + rub(total()) + ' закреплена в листе № 52-0471. Диспетчер перезвонит за 5 минут.';
  });
  $$('.in').forEach(inp => inp.addEventListener('input', () => {
    if (inp.classList.contains('bad') && inp.value.trim().length >= 3) {
      inp.classList.remove('bad');
      inp.setAttribute('aria-invalid', 'false');
      $('#' + inp.id + '-err').textContent = '';
    }
  }));

  upd(false);

  /* ---------- Мобильное меню ---------- */
  const burger = $('.burger');
  const mnav = $('#mnav');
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
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); }
  });
  window.matchMedia('(min-width:1101px)').addEventListener('change', e => { if (e.matches) menu(false); });

  /* ---------- Аккордеон ---------- */
  $$('.qa .q').forEach(q => q.addEventListener('click', () => {
    const item = q.closest('.qa');
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    q.setAttribute('aria-expanded', open);
  }));

  /* ---------- Появление блоков и маршрут ---------- */
  const route = $('#route');
  const stops = $$('.stop', route);
  function runRoute() {
    route.classList.add('go');
    stops.forEach((s, i) => setTimeout(() => s.classList.add('on'), reduce ? 0 : 250 + i * 850));
  }

  if (!('IntersectionObserver' in window) || reduce) {
    $$('.rv').forEach(el => el.classList.add('shown'));
    runRoute();
    return;
  }

  // небольшая задержка для соседних элементов одной группы
  $$('.fleet, .notes, .bento, .why').forEach(g => $$(':scope > .rv', g).forEach((el, i) => el.classList.add('d' + Math.min(i, 3))));

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('shown');
    io.unobserve(en.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.rv').forEach(el => io.observe(el));

  const ro = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    setTimeout(runRoute, 350);
    ro.disconnect();
  }), { threshold: 0.45 });
  ro.observe(route);
})();
