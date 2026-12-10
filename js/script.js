const fForm = document.getElementById('footer-form');
if (fForm) {
  fForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('footer-email');
    const msg = document.getElementById('footer-msg');
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      msg.textContent = 'Terima kasih! Kamu sudah terdaftar.';
      email.value = '';
    } else {
      msg.textContent = 'Format email belum benar.';
    }
  });
}

// Hamburger menu
(function () {
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;
  var nav = toggle.closest('.navbar');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });

  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 800) setOpen(false);
  });
})();

// Scroll reveal
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var selector = [
    '.favorite__title', '.product-card', '.quote__img', '.feature__inner',
    '.banner__box', '.cookies-menu__title', '.menu-card', '.new-cookies__inner',
    '.open__inner', '.about-shop__inner',
    '.gallery-intro > *', '.collage__item',
    '.contact-form > *', '.contact-info > *', '.find > *',
    '.detail__top', '.tabs'
  ].join(',');

  var els = document.querySelectorAll(selector);
  if (!els.length) return;

  document.documentElement.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('is-visible');
      io.unobserve(el);
      // hapus delay supaya hover tidak ikut tertunda
      setTimeout(function () { el.style.transitionDelay = ''; }, 1200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) {
    el.classList.add('reveal');
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    io.observe(el);
  });
})();