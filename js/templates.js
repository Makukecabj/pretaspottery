(function () {
  'use strict';

  var KEY = 'pretas_template';
  var ORDER = ['A', 'B', 'C'];
  var root = document.documentElement;
  var modal = document.getElementById('tpl-modal');
  var fab = document.getElementById('tpl-fab');
  var closeBtn = document.getElementById('tpl-close');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.tpl-card'));
  var lastFocus = null;

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return ORDER.indexOf(v) > -1 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { }
  }

  function sync(v) {
    cards.forEach(function (card) {
      var active = card.getAttribute('data-tpl') === v;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-pressed', active ? 'true' : 'false');
      var pick = card.querySelector('.tpl-pick');
      if (pick) pick.textContent = active ? '✓ Viendo ahora' : 'Elegir este';
    });
  }

  function apply(v) {
    root.setAttribute('data-template', v);
    sync(v);
  }

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('tpl-open');
    if (fab) fab.setAttribute('aria-expanded', 'true');
    var current = modal.querySelector('.tpl-card.is-active') || modal.querySelector('.tpl-card');
    if (current) setTimeout(function () { current.focus(); }, 40);
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('tpl-open');
    if (fab) fab.setAttribute('aria-expanded', 'false');
    if (!read()) save(root.getAttribute('data-template') || 'A');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function choose(v) {
    apply(v);
    save(v);
    closeModal();
    if (fab) fab.focus();
  }

  /* ---------- Galería en carrusel (template C) ---------- */
  var carousel = document.getElementById('gallery-carousel');
  var carouselSlidesBox = null;
  var carouselIdx = 0;

  function showCarouselSlide(i) {
    if (!carousel || !carouselSlidesBox) return;
    var slides = carouselSlidesBox.querySelectorAll('.carousel-slide');
    if (!slides.length) return;
    carouselIdx = (i + slides.length) % slides.length;

    slides.forEach(function (slide, idx) {
      var active = idx === carouselIdx;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      slide.setAttribute('tabindex', active ? '0' : '-1');
    });

    ['.carousel-dot', '.carousel-thumb'].forEach(function (selector) {
      carousel.querySelectorAll(selector).forEach(function (item, idx) {
        var active = idx === carouselIdx;
        item.classList.toggle('active', active);
        item.setAttribute('aria-current', active ? 'true' : 'false');
      });
    });

    var counter = carousel.querySelector('#carousel-counter');
    if (counter) counter.textContent = (carouselIdx + 1) + ' / ' + slides.length;

    var strip = carousel.querySelector('.carousel-thumbs');
    var activeThumb = carousel.querySelectorAll('.carousel-thumb')[carouselIdx];
    if (strip && activeThumb) {
      strip.scrollLeft = Math.max(0, activeThumb.offsetLeft - (strip.clientWidth - activeThumb.offsetWidth) / 2);
    }
  }

  function initCarousel() {
    if (!carousel) return;
    var slidesBox = carousel.querySelector('.carousel-slides');
    if (!slidesBox) return;
    var slides = slidesBox.querySelectorAll('.carousel-slide');
    if (!slides.length) return;
    if (carouselSlidesBox === slidesBox) return; // ya iniciado (el render no lo reemplazó)

    carouselSlidesBox = slidesBox;
    carouselIdx = 0;

    var dotsBox = carousel.querySelector('#carousel-dots');
    if (dotsBox) {
      var dotsHtml = '';
      for (var i = 0; i < slides.length; i++) {
        dotsHtml += '<button type="button" class="carousel-dot" data-idx="' + i + '" aria-label="Ver foto ' + (i + 1) + '"></button>';
      }
      dotsBox.innerHTML = dotsHtml;
    }

    var prev = carousel.querySelector('#carousel-prev');
    var next = carousel.querySelector('#carousel-next');
    if (prev) prev.addEventListener('click', function () { showCarouselSlide(carouselIdx - 1); });
    if (next) next.addEventListener('click', function () { showCarouselSlide(carouselIdx + 1); });

    if (dotsBox) dotsBox.addEventListener('click', function (e) {
      var dot = e.target.closest ? e.target.closest('.carousel-dot') : null;
      if (dot) showCarouselSlide(Number(dot.getAttribute('data-idx')));
    });
    var thumbsBox = carousel.querySelector('#carousel-thumbs');
    if (thumbsBox) thumbsBox.addEventListener('click', function (e) {
      var thumb = e.target.closest ? e.target.closest('.carousel-thumb') : null;
      if (thumb) showCarouselSlide(Number(thumb.getAttribute('data-idx')));
    });

    slides.forEach(function (slide, idx) {
      function open() {
        if (typeof window.openLightbox === 'function') window.openLightbox(idx);
      }
      slide.addEventListener('click', open);
      slide.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });

    var main = carousel.querySelector('.carousel-main');
    if (main) {
      main.setAttribute('tabindex', '0');
      main.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); showCarouselSlide(carouselIdx - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); showCarouselSlide(carouselIdx + 1); }
      });
    }

    showCarouselSlide(0);
  }

  initCarousel();
  if (carousel && typeof MutationObserver !== 'undefined') {
    new MutationObserver(function () { initCarousel(); }).observe(carousel, { childList: true, subtree: true });
  }

  apply(read() || 'A');

  if (fab) fab.addEventListener('click', openModal);
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-templates]'), function (btn) {
    btn.addEventListener('click', openModal);
  });
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        choose(card.getAttribute('data-tpl'));
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  if (!read()) {
    setTimeout(function () {
      if (read()) return;
      if (!modal || !modal.hidden) return;
      if (document.body.classList.contains('nav-open')) return;
      if (document.body.classList.contains('tpl-open')) return;
      openModal();
    }, 1600);
  }
})();
