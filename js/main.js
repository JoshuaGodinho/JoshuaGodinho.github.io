/**
 * Portfolio page behaviour. Plain JavaScript with no dependencies.
 *
 * - Theme toggle (light/dark), saved in localStorage
 * - Mobile menu
 * - Header border once the page is scrolled
 * - Highlights the nav link for the section in view
 * - Fades sections in as they scroll into view
 * - "Copy email" buttons with a short toast
 *
 * Elements are found by id or data attribute. Classes are for styling only.
 * State classes all start with "is-".
 */
(function () {
  'use strict';

  var THEME_KEY = 'theme';
  var THEME_COLORS = { light: '#ffffff', dark: '#0b1120' };
  var TOAST_DURATION_MS = 1800;

  var root = document.documentElement;
  root.classList.add('has-js');

  function initTheme() {
    var toggle = document.getElementById('theme-toggle');
    var themeColorMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      root.dataset.theme = theme;
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      if (themeColorMeta) themeColorMeta.content = THEME_COLORS[theme];
    }

    applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* Storage can be blocked (private mode); the toggle still works. */
      }
    });
  }

  function initMenu() {
    var nav = document.getElementById('site-nav');
    var toggle = document.getElementById('menu-toggle');

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  function initHeaderShadow() {
    var header = document.getElementById('site-header');

    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initScrollEffects() {
    var revealItems = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Highlight the nav link whose section crosses the middle of the screen.
    var linksById = {};
    document.querySelectorAll('#site-nav a[href^="#"]').forEach(function (link) {
      linksById[link.getAttribute('href').slice(1)] = link;
    });

    var navIds = Object.keys(linksById);

    function setActive(id) {
      navIds.forEach(function (key) {
        linksById[key].classList.toggle('is-active', key === id);
        if (key === id) linksById[key].setAttribute('aria-current', 'true');
        else linksById[key].removeAttribute('aria-current');
      });
    }

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && linksById[entry.target.id]) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    // The last section is often too short to reach the middle of the screen,
    // so mark it active once the page is scrolled to the bottom.
    window.addEventListener('scroll', function () {
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(navIds[navIds.length - 1]);
    }, { passive: true });

    document.querySelectorAll('main section[id]').forEach(function (section) {
      sectionObserver.observe(section);
    });

    // Fade each section in once.
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  function initCopyButtons() {
    var toast = document.getElementById('toast');
    var hideTimer;

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        toast.classList.remove('is-visible');
      }, TOAST_DURATION_MS);
    }

    document.querySelectorAll('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        var value = button.getAttribute('data-copy');
        var openMail = function () { window.location.href = 'mailto:' + value; };

        if (!navigator.clipboard) {
          openMail();
          return;
        }
        navigator.clipboard.writeText(value).then(function () {
          showToast('Email copied');
        }, openMail);
      });
    });
  }

  function initFooterYear() {
    var year = document.getElementById('current-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMenu();
  initHeaderShadow();
  initScrollEffects();
  initCopyButtons();
  initFooterYear();
})();
