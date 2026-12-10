// Header shadow, mobile menu, and gentle reveal-on-scroll. No dependencies.
(function () {
  var header = document.querySelector('[data-header]');
  var onScroll = function () { header && header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-nav]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) { toggle.click(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) toggle.click(); });
  }

  // Wistia videos load only when they come near the screen (keeps the page fast)
  var videos = document.querySelectorAll('[data-wistia]');
  var loadWistia = function (el) {
    if (el.dataset.loaded) return; el.dataset.loaded = '1';
    var id = el.dataset.wistia;
    if (!document.querySelector('script[src*="fast.wistia.com/player.js"]')) {
      var p = document.createElement('script'); p.src = 'https://fast.wistia.com/player.js'; p.async = true; document.head.appendChild(p);
    }
    var e = document.createElement('script'); e.src = 'https://fast.wistia.com/embed/' + id + '.js'; e.async = true; e.type = 'module'; document.head.appendChild(e);
    var player = document.createElement('wistia-player'); player.setAttribute('media-id', id); player.setAttribute('aspect', '1.7777777777777777');
    el.appendChild(player);
  };
  if (videos.length) {
    if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { loadWistia(en.target); vio.unobserve(en.target); } }); }, { rootMargin: '400px 0px' });
      videos.forEach(function (v) { vio.observe(v); });
    } else { videos.forEach(loadWistia); }
  }

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-visible'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
