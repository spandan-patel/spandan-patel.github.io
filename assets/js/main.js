/* =========================================================
   Portfolio — page behaviour (no libraries needed)
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Typing / erasing job titles in the hero ---------- */
  var typed = document.querySelector('[data-typed]');
  if (typed) {
    var titles = typed.getAttribute('data-typed').split(',').map(function (t) { return t.trim(); }).filter(Boolean);
    if (reduceMotion || titles.length < 2) {
      typed.textContent = titles[0] || '';
    } else {
      var ti = 0, ci = titles[0].length, phase = 'hold', wait = 0;
      typed.textContent = titles[0];
      setInterval(function () {
        var t = titles[ti];
        if (phase === 'type') {
          ci = Math.min(ci + 1, t.length);
          if (ci >= t.length) { phase = 'hold'; wait = 0; }
        } else if (phase === 'hold') {
          if (++wait > 22) { phase = 'erase'; }
        } else if (phase === 'erase') {
          ci = Math.max(ci - 1, 0);
          if (ci === 0) { phase = 'pause'; wait = 0; ti = (ti + 1) % titles.length; }
        } else if (++wait > 5) {
          phase = 'type';
        }
        typed.textContent = titles[ti].slice(0, ci);
      }, 75);
    }
  }

  /* ---------- Hero video fades in once it can play (hidden if the file is missing) ---------- */
  var video = document.querySelector('.hero__video');
  if (video) {
    var show = function () { video.classList.add('is-ready'); };
    if (video.readyState >= 2) { show(); } else { video.addEventListener('loadeddata', show); }
  }

  /* ---------- 2. Navbar: hidden over the video, shown after it ---------- */
  var navbar = document.querySelector('.navbar');
  var hero = document.querySelector('.hero');
  var lastY = window.scrollY;

  function updateNavbar() {
    if (!navbar || !hero || navbar.classList.contains('navbar--always')) { return; }
    var y = window.scrollY;
    var vh = window.innerHeight;
    var heroH = hero.offsetHeight;
    var goingDown = y > lastY;
    var visible = navbar.classList.contains('is-visible');

    // Scrolling down: show once the whole video has been scrolled past.
    if (goingDown && y >= heroH - 4) { visible = true; }
    // Scrolling up: hide again when the video fills 70% of the screen.
    var heroOnScreen = Math.max(0, Math.min(heroH - y, vh));
    if (!goingDown && heroOnScreen >= 0.7 * vh) { visible = false; }
    if (y < 10) { visible = false; }

    navbar.classList.toggle('is-visible', visible);
    lastY = y;
  }

  /* ---------- 3. Navbar highlights the section in view ---------- */
  var navLinks = document.querySelectorAll('[data-section-link]');
  function updateCurrentSection() {
    if (!navLinks.length) { return; }
    var current = '';
    var vh = window.innerHeight;
    navLinks.forEach(function (link) {
      var section = document.getElementById(link.getAttribute('data-section-link'));
      if (section && section.getBoundingClientRect().top <= vh * 0.45) { current = section.id; }
    });
    navLinks.forEach(function (link) {
      var on = link.getAttribute('data-section-link') === current;
      link.classList.toggle('is-current', on);
      if (on) { link.setAttribute('aria-current', 'true'); } else { link.removeAttribute('aria-current'); }
    });
  }

  /* ---------- 4. Experience: the line fills down to the middle of the screen,
     and the last dot it has reached is highlighted with its card ---------- */
  var line = document.querySelector('.timeline__line');
  var rows = document.querySelectorAll('.tl-row');
  function updateTimeline() {
    if (!line || !rows.length) { return; }
    var middle = window.innerHeight / 2;
    var box = line.getBoundingClientRect();
    var progress = Math.min(1, Math.max(0, (middle - box.top) / box.height));
    line.style.setProperty('--progress', progress);

    var reached = null;
    rows.forEach(function (row) {
      var dot = row.querySelector('.tl-dot').getBoundingClientRect();
      if (dot.top + dot.height / 2 <= middle) { reached = row; }
    });
    rows.forEach(function (row) { row.classList.toggle('is-active', row === reached); });
  }

  /* ---------- 5. Project page: tool icons appear when scrolled to ---------- */
  var toolRows = document.querySelectorAll('[data-reveal]');
  function updateReveal() {
    var vh = window.innerHeight;
    toolRows.forEach(function (el) {
      var b = el.getBoundingClientRect();
      el.classList.toggle('is-active', b.top < vh * 0.85 && b.bottom > vh * 0.1);
    });
  }

  /* ---------- 6. Project page: YouTube demo reel ---------- */
  document.querySelectorAll('[data-youtube-id]').forEach(function (box) {
    var id = box.getAttribute('data-youtube-id').trim();
    if (!id) { return; } // keeps the placeholder until you add a video id
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?rel=0';
    frame.title = box.getAttribute('data-title') || 'Project demo reel';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    frame.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(frame);
  });

  /* ---------- Run on scroll / resize ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) { return; }
    ticking = true;
    window.requestAnimationFrame(function () {
      updateNavbar();
      updateCurrentSection();
      updateTimeline();
      updateReveal();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Length of each job in the timeline, e.g. "(1 year 9 months)" ----------
     Months are counted from year 0. The start and end months both count. */
  var today = new Date();
  var thisMonth = today.getFullYear() * 12 + today.getMonth();

  function plural(count, word) { return count + ' ' + word + (count === 1 ? '' : 's'); }

  document.querySelectorAll('[data-start-month]').forEach(function (el) {
    var end = el.getAttribute('data-end-month') || thisMonth; // empty for the current job
    var months = Math.max(1, Number(end) - Number(el.getAttribute('data-start-month')) + 1);
    var parts = [];
    if (months >= 12) { parts.push(plural(Math.floor(months / 12), 'year')); }
    if (months % 12) { parts.push(plural(months % 12, 'month')); }
    el.textContent = '(' + parts.join(' ') + ')';
  });

  /* ---------- Years of experience, counted up to today (3 years 6 months = 3.5) ---------- */
  document.querySelectorAll('[data-past-months]').forEach(function (el) {
    var months = Number(el.getAttribute('data-past-months'));
    var since = el.getAttribute('data-current-since');
    if (since) { months += Math.max(0, thisMonth - Number(since) + 1); }
    // Rounded down, so it never shows more than you have
    el.textContent = (Math.floor(months * 10 / 12) / 10).toFixed(1);
  });

  /* ---------- Dark mode button: the choice is remembered on every page ---------- */
  var modeButton = document.querySelector('.mode-toggle');
  function setMode(dark) {
    if (dark) { document.documentElement.setAttribute('data-mode', 'dark'); }
    else { document.documentElement.removeAttribute('data-mode'); }
    modeButton.setAttribute('aria-pressed', String(dark));
  }
  if (modeButton) {
    var isDark = function () { return document.documentElement.getAttribute('data-mode') === 'dark'; };
    setMode(isDark());
    modeButton.addEventListener('click', function () {
      setMode(!isDark());
      try { localStorage.setItem('mode', isDark() ? 'dark' : 'light'); } catch (e) { /* storage is blocked */ }
    });
    // The Back button can restore an old copy of a page, so apply the latest choice again
    window.addEventListener('pageshow', function (event) {
      if (!event.persisted) { return; }
      try { setMode(localStorage.getItem('mode') === 'dark'); } catch (e) { /* storage is blocked */ }
    });
  }

  /* Footer year */
  var year = document.querySelector('[data-year]');
  if (year) { year.textContent = new Date().getFullYear(); }
})();
