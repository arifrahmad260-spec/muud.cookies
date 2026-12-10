// Lightbox Gallery
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.collage__item'));
  var box = document.getElementById('lightbox');
  if (!items.length || !box) return;

  var img = document.getElementById('lb-img');
  var caption = document.getElementById('lb-caption');
  var btnClose = document.getElementById('lb-close');
  var btnPrev = document.getElementById('lb-prev');
  var btnNext = document.getElementById('lb-next');
  var current = 0;
  var lastFocus = null;

  function show(index) {
    current = (index + items.length) % items.length;
    var src = items[current].getAttribute('src');
    var alt = items[current].getAttribute('alt') || '';
    img.setAttribute('src', src);
    img.setAttribute('alt', alt);
    caption.textContent = alt + '  (' + (current + 1) + ' / ' + items.length + ')';
  }

  function open(index) {
    lastFocus = document.activeElement;
    show(index);
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    btnClose.focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove('lightbox-open');
    img.setAttribute('src', '');
    if (lastFocus) lastFocus.focus();
  }

  // Klik foto kolase -> buka
  items.forEach(function (el, i) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('click', function () { open(i); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(i);
      }
    });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { show(current - 1); });
  btnNext.addEventListener('click', function () { show(current + 1); });

  // Klik area gelap (di luar foto) -> tutup
  box.addEventListener('click', function (e) {
    if (e.target === box) close();
  });

  // Keyboard
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // Swipe di HP
  var startX = 0;
  box.addEventListener('touchstart', function (e) {
    startX = e.changedTouches[0].clientX;
  }, { passive: true });
  box.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(dx < 0 ? current + 1 : current - 1);
  }, { passive: true });
})();