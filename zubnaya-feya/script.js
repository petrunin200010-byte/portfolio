/* Зубная фея — поведение страницы */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const goTo = id => $(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  /* ---------- Услуги во вкладках (данные из наброска + фото) ---------- */
  const data = {
    'Лечение': { t: 'Лечение кариеса', img: 'cleaning.jpg', alt: 'Врач лечит зуб пациентке', d: 'Лечим под микроскопом и современной анестезией — вы ничего не почувствуете. Пломбы в цвет зуба, которые не отличить от эмали.', c: ['Без боли', 'Микроскоп', 'Пломба за 1 визит'], p: '3 500', l: [['Лечение кариеса', 'от 3 500 ₽'], ['Лечение каналов', 'от 7 900 ₽'], ['Художественная реставрация', 'от 5 500 ₽'], ['Профгигиена', 'от 4 200 ₽']] },
    'Имплантация': { t: 'Импланты под ключ', img: 'implant.jpg', alt: 'Имплантолог показывает пациенту снимок КТ', d: 'Восстановим один зуб или всю челюсть. Компьютерная томография и план лечения — бесплатно при первом визите.', c: ['Гарантия 5 лет', 'КТ бесплатно', 'Рассрочка 0%'], p: '29 900', l: [['Имплант Osstem (Корея)', 'от 29 900 ₽'], ['Имплант Straumann (Швейцария)', 'от 54 900 ₽'], ['Коронка из циркония', 'от 22 000 ₽'], ['Синус-лифтинг', 'от 25 000 ₽']] },
    'Брекеты': { t: 'Брекеты и элайнеры', img: 'doctor-3.jpg', alt: 'Ортодонт держит модель челюсти с брекетами', d: 'Ровная улыбка в любом возрасте. Прозрачные элайнеры почти незаметны — никто не узнает, что вы выравниваете зубы.', c: ['Взрослым и детям', '3D-план лечения', 'Рассрочка'], p: '45 000', l: [['Металлические брекеты', 'от 45 000 ₽'], ['Керамические брекеты', 'от 65 000 ₽'], ['Элайнеры', 'от 120 000 ₽'], ['Консультация ортодонта', 'бесплатно']] },
    'Отбеливание': { t: 'Отбеливание', img: 'cleaning.jpg', alt: 'Профессиональная чистка перед отбеливанием', d: 'Белоснежная улыбка за один визит. Безопасно для эмали, результат держится до 2 лет.', c: ['За 1 час', 'Безопасно для эмали', 'До 8 тонов'], p: '14 900', l: [['Отбеливание ZOOM 4', 'от 24 900 ₽'], ['Домашнее отбеливание', 'от 14 900 ₽'], ['Профгигиена + Air Flow', 'от 4 200 ₽']] },
    'Детям': { t: 'Детская стоматология', img: 'kids.jpg', alt: 'Девочка с волшебной палочкой смотрит в зеркало у детского врача', d: 'Детский врач, мультики на потолке и подарок после приёма. Лечим молочные зубы без слёз и страха.', c: ['Мультики на потолке', 'Подарок от феи', 'Лечение во сне'], p: '2 500', l: [['Первый осмотр', 'бесплатно'], ['Лечение молочного зуба', 'от 2 500 ₽'], ['Герметизация фиссур', 'от 1 800 ₽'], ['Лечение во сне', 'от 9 900 ₽']] },
    'Хирургия': { t: 'Хирургия', img: 'implant.jpg', alt: 'Хирург планирует операцию по снимку КТ', d: 'Удаление зубов, в том числе зубов мудрости, — аккуратно и без отёков. Отдаём рекомендации и звоним на следующий день.', c: ['Без отёков', 'Звоним после', 'Седация'], p: '2 900', l: [['Удаление зуба', 'от 2 900 ₽'], ['Удаление зуба мудрости', 'от 6 900 ₽'], ['Костная пластика', 'от 18 000 ₽']] }
  };
  const tabs = $('#tabs'), panel = $('#panel');
  function show(k, animate) {
    [...tabs.children].forEach(b => {
      const on = b.dataset.k === k;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    const s = data[k];
    panel.setAttribute('aria-label', k);
    panel.innerHTML = `<div class="big"><div><div class="big-ph"><img src="img/${s.img}" alt="${s.alt}" loading="lazy"></div><h3>${s.t}</h3><p>${s.d}</p><div class="chips">${s.c.map(x => `<span>✓ ${x}</span>`).join('')}</div></div><div class="from"><div><small>стоимость</small><b>от ${s.p} ₽</b></div><a class="btn btn-b" href="#booking" data-service="${k}">Записаться</a></div></div><div class="list">${s.l.map(([a, b]) => `<div class="li">${a}<span>${b}</span></div>`).join('')}<div class="li-note"><span class="ln-ic"><svg width="22" height="22"><use href="#i-sparkles"/></svg></span><div><b>Консультация и план лечения — 0 ₽</b><small>Врач осмотрит, сделает снимок и назовёт точную стоимость.</small><a href="#booking" data-service="Бесплатная консультация">Записаться на консультацию</a></div></div></div>`;
    if (animate) panel.querySelectorAll('.big,.list').forEach(e => { e.classList.remove('fade'); void e.offsetWidth; e.classList.add('fade'); });
  }
  Object.keys(data).forEach(k => {
    const b = document.createElement('button');
    b.className = 'tab'; b.type = 'button'; b.textContent = k; b.dataset.k = k;
    b.setAttribute('role', 'tab');
    b.addEventListener('click', () => show(k, true));
    tabs.appendChild(b);
  });
  tabs.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const list = [...tabs.children], i = list.findIndex(b => b.classList.contains('on'));
    const n = list[(i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
    n.focus(); show(n.dataset.k, true);
  });
  show('Лечение', false);
  panel.classList.add('fade');

  /* ---------- До / После (мышь и палец) ---------- */
  const box = $('#baBox'), after = $('#after'), handle = $('#handle'), knob = $('#handle b');
  let drag = false;
  function setP(p) {
    p = Math.min(100, Math.max(0, p));
    after.style.clipPath = `inset(0 0 0 ${p}%)`;
    handle.style.left = p + '%';
    knob.setAttribute('aria-valuenow', Math.round(p));
  }
  const setX = x => { const r = box.getBoundingClientRect(); setP((x - r.left) / r.width * 100); };
  box.addEventListener('pointerdown', e => { drag = true; box.classList.add('drag'); box.setPointerCapture(e.pointerId); setX(e.clientX); });
  box.addEventListener('pointermove', e => { if (drag) setX(e.clientX); });
  const stop = () => { drag = false; box.classList.remove('drag'); };
  box.addEventListener('pointerup', stop);
  box.addEventListener('pointercancel', stop);
  knob.addEventListener('keydown', e => {
    const v = +knob.getAttribute('aria-valuenow');
    if (e.key === 'ArrowLeft') { setP(v - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setP(v + 5); e.preventDefault(); }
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
  document.addEventListener('click', e => { if (document.body.classList.contains('menu-open') && !mnav.contains(e.target) && !burger.contains(e.target)) menu(false); });
  window.matchMedia('(min-width:1081px)').addEventListener('change', e => { if (e.matches) menu(false); });

  /* ---------- Отзывы ---------- */
  const track = $('#revTrack'), prev = $('#revPrev'), next = $('#revNext'), dotsBox = $('#revDots');
  const cards = $$('.rev', track);
  cards.forEach(() => dotsBox.appendChild(document.createElement('i')));
  const step = () => cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);
  function updRev() {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    let i = Math.round(track.scrollLeft / step());
    if (track.scrollLeft >= max) i = cards.length - 1;
    $$('i', dotsBox).forEach((d, j) => d.classList.toggle('on', j === i));
  }
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(updRev), { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { next.click(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { prev.click(); e.preventDefault(); }
  });
  window.addEventListener('resize', updRev);
  updRev();

  /* ---------- Онлайн-запись ---------- */
  const form = $('#bookForm'), done = $('#done');
  const fService = $('#fService'), fDoctor = $('#fDoctor'), fName = $('#fName'), fPhone = $('#fPhone');
  const daysBox = $('#days'), slotsBox = $('#slots');
  const WD = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const MONF = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const TIMES = ['9:00', '10:30', '12:00', '14:00', '16:30', '18:00', '19:15'];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d; });
  // занятые слоты: сегодня — всё до 16:30 (как в карточке на первом экране), дальше — по два-три в день
  const busy = i => i === 0 ? [0, 1, 2, 3] : [...new Set([(i * 2) % 7, (i * 3 + 1) % 7, i % 3 === 0 ? 6 : (i + 4) % 7])];
  let selDay = 0, selTime = null;

  days.forEach((d, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'day';
    b.innerHTML = `<small>${i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : WD[d.getDay()]}</small><b>${d.getDate()}</b><em>${MON[d.getMonth()]}</em>`;
    b.setAttribute('aria-label', `${i === 0 ? 'Сегодня, ' : i === 1 ? 'Завтра, ' : ''}${d.getDate()} ${MONF[d.getMonth()]}`);
    b.addEventListener('click', () => { selDay = i; renderDays(); renderSlots(); });
    daysBox.appendChild(b);
  });
  function renderDays() {
    $$('.day', daysBox).forEach((b, i) => { b.classList.toggle('on', i === selDay); b.setAttribute('aria-pressed', i === selDay); });
  }
  function renderSlots() {
    const bz = busy(selDay);
    if (selTime !== null && bz.includes(selTime)) selTime = null;
    slotsBox.innerHTML = '';
    TIMES.forEach((t, j) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot';
      const isBusy = bz.includes(j);
      b.disabled = isBusy;
      b.innerHTML = `<span>${t}</span>${isBusy ? '<small>занято</small>' : ''}`;
      b.setAttribute('aria-label', t + (isBusy ? ', занято' : ''));
      b.classList.toggle('on', j === selTime);
      b.setAttribute('aria-pressed', j === selTime);
      b.addEventListener('click', () => { selTime = j; $('#slotErr').textContent = ''; renderSlots(); });
      slotsBox.appendChild(b);
    });
  }
  renderDays(); renderSlots();

  // маска телефона
  const digits = v => { let d = v.replace(/\D/g, ''); if (d[0] === '8' || d[0] === '7') d = d.slice(1); return d.slice(0, 10); };
  fPhone.addEventListener('input', () => {
    const d = digits(fPhone.value);
    let s = '+7';
    if (d.length) s += ' (' + d.slice(0, 3);
    if (d.length >= 3) s += ')';
    if (d.length > 3) s += ' ' + d.slice(3, 6);
    if (d.length > 6) s += '-' + d.slice(6, 8);
    if (d.length > 8) s += '-' + d.slice(8, 10);
    fPhone.value = d.length ? s : '';
    if (d.length === 10) clearErr(fPhone, 'phoneErr');
  });
  fName.addEventListener('input', () => { if (fName.value.trim().length >= 2) clearErr(fName, 'nameErr'); });
  function setErr(inp, id, msg) { inp.classList.add('bad'); inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', id); $('#' + id).textContent = msg; }
  function clearErr(inp, id) { inp.classList.remove('bad'); inp.setAttribute('aria-invalid', 'false'); $('#' + id).textContent = ''; }

  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    if (selTime === null) { $('#slotErr').textContent = 'Выберите свободное время'; first = first || slotsBox.querySelector('.slot:not(:disabled)'); }
    if (fName.value.trim().length < 2) { setErr(fName, 'nameErr', 'Напишите, как к вам обращаться'); first = first || fName; } else clearErr(fName, 'nameErr');
    if (digits(fPhone.value).length !== 10) { setErr(fPhone, 'phoneErr', 'Нужен номер из 10 цифр после +7'); first = first || fPhone; } else clearErr(fPhone, 'phoneErr');
    if (first) { first.focus(); return; }
    const d = days[selDay];
    const dayTxt = selDay === 0 ? 'сегодня' : selDay === 1 ? 'завтра' : `${d.getDate()} ${MONF[d.getMonth()]}`;
    const doc = fDoctor.value === 'Любой свободный врач' ? 'любой свободный' : fDoctor.value;
    $('#doneTxt').textContent = `${fName.value.trim()}, ваша запись: «${fService.value}», ${dayTxt} в ${TIMES[selTime]}, врач — ${doc}. Администратор позвонит на ${fPhone.value} и подтвердит визит.`;
    form.hidden = true;
    done.hidden = false;
    const h = $('h3', done); h.tabIndex = -1; h.focus({ preventScroll: true });
  });
  $('#again').addEventListener('click', () => {
    form.reset(); selDay = 0; selTime = null; renderDays(); renderSlots();
    done.hidden = true; form.hidden = false; fService.focus();
  });

  // кнопки, которые заранее заполняют форму
  document.addEventListener('click', e => {
    const doc = e.target.closest('[data-doctor]');
    const srv = e.target.closest('[data-service]');
    if (!doc && !srv) return;
    if (doc) { fDoctor.value = doc.dataset.doctor; e.preventDefault(); goTo('#booking'); }
    if (srv) {
      const v = srv.dataset.service;
      if ([...fService.options].some(o => o.value === v)) fService.value = v;
      e.preventDefault(); goTo('#booking');
    }
    if (!done.hidden) { done.hidden = true; form.hidden = false; }
  });

  /* ---------- Появление блоков и счётчики (как в наброске) ---------- */
  $$('.docs, .whys, .gal').forEach(g => $$(':scope > .rv', g).forEach((el, i) => el.classList.add('d' + Math.min(i, 4))));
  function count(n) {
    const t = +n.dataset.n, st = performance.now();
    (function f(now) {
      const p = Math.min(1, (now - st) / 1600), v = Math.round(t * (1 - Math.pow(1 - p, 3)));
      n.textContent = v.toLocaleString('ru-RU') + (t > 1000 ? '+' : '');
      if (p < 1) requestAnimationFrame(f);
    })(st);
  }
  if (!('IntersectionObserver' in window) || reduce) {
    $$('.rv').forEach(e => e.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-n]').forEach(count);
      io.unobserve(e.target);
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(e => io.observe(e));
  }

  if (reduce) return;

  /* ---------- Параллакс: мышь в первом экране (из наброска) и прокрутка ---------- */
  const vis = $('.vis'), arch = $('.arch');
  $('.hero').addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
    vis.querySelectorAll('.fl').forEach((c, i) => c.style.translate = `${x * (14 + i * 8)}px ${y * (14 + i * 8)}px`);
    arch.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  const par = $$('[data-par]');
  let ticking = false;
  function parallax() {
    par.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const off = (r.top + r.height / 2 - innerHeight / 2) * +el.dataset.par;
      el.style.translate = `0 ${off.toFixed(1)}px`;
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  parallax();
})();
