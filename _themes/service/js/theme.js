/* Service theme 1.0 — progressive enhancement only (everything works without it): mobile navigation, gallery lightbox, video facade. */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  var toggle = d.querySelector('.nav-toggle'), nav = d.getElementById('site-nav');
  if (toggle && nav) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); toggle.focus(); }
    });
  }

  d.querySelectorAll('[data-lightbox]').forEach(function (gallery) {
    if (typeof HTMLDialogElement !== 'function') return;
    var links = Array.prototype.slice.call(gallery.querySelectorAll('[data-lightbox-item]'));
    if (!links.length) return;
    var dialog = d.createElement('dialog'), img = d.createElement('img'), caption = d.createElement('p'), index = 0, opener = null;
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', (d.querySelector('h1') || {}).textContent || 'Gallery');
    img.alt = '';
    caption.setAttribute('aria-live', 'polite');
    function button(cls, label, text) { var b = d.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.textContent = text; return b; }
    var close = button('lightbox__close', gallery.dataset.labelClose || 'Close', '×');
    var prev = button('lightbox__prev', gallery.dataset.labelPrev || 'Previous', '‹');
    var next = button('lightbox__next', gallery.dataset.labelNext || 'Next', '›');
    dialog.append(img, caption, close, prev, next);
    d.body.appendChild(dialog);
    function show(i) {
      index = (i + links.length) % links.length;
      var link = links[index], thumb = link.querySelector('img');
      img.src = link.href;
      img.alt = thumb ? thumb.alt : '';
      caption.textContent = (link.dataset.caption || img.alt || '') + ' (' + (index + 1) + '/' + links.length + ')';
    }
    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) { e.preventDefault(); opener = link; show(i); dialog.showModal(); close.focus(); });
    });
    close.addEventListener('click', function () { dialog.close(); });
    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    prev.hidden = next.hidden = links.length < 2;
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(index - 1); if (e.key === 'ArrowRight') show(index + 1); });
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });
  });

  d.querySelectorAll('.video-facade[data-embed]').forEach(function (facade) {
    facade.addEventListener('click', function (e) {
      var src = facade.dataset.embed;
      if (!src) return;
      e.preventDefault();
      var iframe = d.createElement('iframe');
      iframe.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1';
      iframe.title = facade.dataset.title || 'Video';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      facade.replaceWith(iframe);
      iframe.focus();
    });
  });

  // No-JS cancel confirmation for the appointment page (Dynamic sites).
  d.querySelectorAll('[data-confirm-text]').forEach(function (button) {
    var form = button.closest('form');
    if (form) form.addEventListener('submit', function (e) { if (!window.confirm(button.getAttribute('data-confirm-text'))) e.preventDefault(); });
  });
})();
