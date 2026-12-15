/* You Gym – interações (sem dependências) */
(function () {
  'use strict';

  /* ---------- Horário de funcionamento ----------
     Minutos desde 00h. Dia: 0 = domingo ... 6 = sábado.
     Para alterar horários, mude aqui E no HTML (seção #contato e rodapé). */
  var HOURS = {
    0: [8 * 60, 12 * 60],          // domingo 8h–12h
    1: [5 * 60, 23 * 60 + 30],     // segunda 5h–23h30
    2: [5 * 60, 23 * 60 + 30],
    3: [5 * 60, 23 * 60 + 30],
    4: [5 * 60, 23 * 60 + 30],
    5: [5 * 60, 23 * 60 + 30],     // sexta
    6: [8 * 60, 14 * 60]           // sábado 8h–14h
  };
  var DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + 'h' + (m ? String(m).padStart(2, '0') : '');
  }

  // Hora atual em Guaramirim (America/Sao_Paulo), independente do fuso do visitante
  function nowInGym() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      return { day: day, min: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function openStatus() {
    var n = nowInGym();
    var today = HOURS[n.day];
    if (n.min >= today[0] && n.min < today[1]) {
      return { open: true, text: 'Aberto agora · fecha às ' + fmt(today[1]) };
    }
    if (n.min < today[0]) {
      return { open: false, text: 'Fechado · abre hoje às ' + fmt(today[0]) };
    }
    var next = (n.day + 1) % 7;
    return { open: false, text: 'Fechado · abre amanhã (' + DAY_NAMES[next] + ') às ' + fmt(HOURS[next][0]) };
  }

  function renderStatus() {
    var s = openStatus();
    document.querySelectorAll('[data-open-status]').forEach(function (el) {
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
      var t = el.querySelector('[data-open-text]');
      if (t) t.textContent = s.text;
    });
    var day = String(nowInGym().day);
    document.querySelectorAll('.hours-list [data-days]').forEach(function (row) {
      row.classList.toggle('is-today', row.getAttribute('data-days').split(',').indexOf(day) > -1);
    });
  }
  renderStatus();
  setInterval(renderStatus, 60 * 1000);

  /* ---------- Cabeçalho ---------- */
  var header = document.querySelector('[data-header]');
  var hero = document.querySelector('.hero');
  var waFloat = document.querySelector('.wa-float');
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    // botão flutuante aparece depois do hero (o hero já tem o CTA de WhatsApp)
    if (waFloat) waFloat.classList.toggle('is-shown', !hero || y > hero.offsetHeight * 0.6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });

  /* ---------- Link ativo no menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('is-current', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ---------- Revelar no scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal, [data-observe]');
  // escalonamento suave entre irmãos
  document.querySelectorAll('.bento, .plan-cards, .gallery, .testimonials, .mod-featured').forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) { child.style.setProperty('--stagger', (i * 80) + 'ms'); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Alternar planos (anual / recorrente) ---------- */
  var sw = document.querySelector('[data-plan-switch]');
  if (sw) {
    var groups = document.querySelectorAll('[data-group]');
    var show = function (name) {
      sw.querySelectorAll('button').forEach(function (b) {
        var on = b.getAttribute('data-plan') === name;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      groups.forEach(function (g) {
        var on = g.getAttribute('data-group') === name;
        g.hidden = !on;
        if (on) g.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('is-visible'); });
      });
    };
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-plan]');
      if (b) show(b.getAttribute('data-plan'));
    });
    show('anual');
  }

  /* ---------- Galeria + lightbox ---------- */
  var dialog = document.querySelector('[data-lightbox]');
  var gallery = document.querySelector('[data-gallery]');
  if (dialog && gallery && typeof dialog.showModal === 'function') {
    var items = Array.prototype.slice.call(gallery.querySelectorAll('button[data-full]'));
    var img = dialog.querySelector('[data-lightbox-img]');
    var cap = dialog.querySelector('[data-lightbox-caption]');
    var current = 0, opener = null;
    var open = function (i) {
      current = (i + items.length) % items.length;
      var thumb = items[current].querySelector('img');
      img.src = items[current].getAttribute('data-full');
      img.alt = thumb.alt;
      cap.textContent = thumb.alt + ' · ' + (current + 1) + ' de ' + items.length;
    };
    items.forEach(function (btn, i) {
      btn.setAttribute('aria-label', 'Ampliar foto: ' + btn.querySelector('img').alt);
      btn.addEventListener('click', function () { opener = btn; open(i); dialog.showModal(); });
    });
    dialog.querySelector('[data-lb-prev]').addEventListener('click', function () { open(current - 1); });
    dialog.querySelector('[data-lb-next]').addEventListener('click', function () { open(current + 1); });
    dialog.querySelector('[data-lb-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') open(current - 1);
      if (e.key === 'ArrowRight') open(current + 1);
    });
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  /* ---------- Ano no rodapé ---------- */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
