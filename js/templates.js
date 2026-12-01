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
