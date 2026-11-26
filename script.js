/* Портфолио — поведение страницы */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* тень у шапки после прокрутки */
  const top = $('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* макет ресторана крупно */
  const lb = $('#lightbox'), lbImg = $('img', lb);
  $$('.zoomable').forEach(b => b.addEventListener('click', () => {
    lbImg.src = b.dataset.full;
    if (typeof lb.showModal === 'function') lb.showModal(); else window.open(b.dataset.full, '_blank');
  }));
  $('.lb-close', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

  /* появление блоков */
  if (!('IntersectionObserver' in window) || reduce) {
    $$('.rv').forEach(e => e.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(e => io.observe(e));
  }

  /* лёгкий параллакс композиции в первом экране */
  if (reduce) return;
  const vis = $('.hero-vis');
  if (vis && matchMedia('(hover:hover)').matches) {
    $('.hero').addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $$('.hv', vis).forEach((el, i) => { const k = 8 + i * 7; el.style.translate = `${(x * k).toFixed(1)}px ${(y * k).toFixed(1)}px`; });
    });
  }
})();
