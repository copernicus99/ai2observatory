/* Homepage mobile navigation is independent of fullPage's desktop dots. */
(function () {
  'use strict';
  var button = document.querySelector('.landing-page .menu-toggle');
  var menu = document.getElementById('homepage-mobile-menu');
  if (!button || !menu) return;
  var mobile = window.matchMedia('(max-width: 996px)');
  function setOpen(open) {
    open = Boolean(open && mobile.matches);
    document.body.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
  }
  setOpen(false);
  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    setOpen(false);
    button.focus();
    if (window.jQuery && window.jQuery.fn.fullpage && window.jQuery.fn.fullpage.moveTo) {
      event.preventDefault();
      window.jQuery.fn.fullpage.moveTo(link.hash.slice(1));
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (!menu.contains(event.target) && !button.contains(event.target)) setOpen(false);
  });
  window.addEventListener('resize', function () { if (!mobile.matches) setOpen(false); });
})();
