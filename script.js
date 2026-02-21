/* =====================================================
   Pizzeria La Fiorita – Main Script
   ===================================================== */

// ── Navbar scroll effect ──
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── Mobile nav toggle ──
(function () {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ── Menu tabs ──
(function () {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('.menu-panel');

  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.dataset.tab;

      // Update buttons
      buttons.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });

      // Update panels
      panels.forEach(function (panel) {
        const isTarget = panel.id === 'tab-' + target;
        panel.classList.toggle('active', isTarget);
      });
    });
  });
})();

// ── Scroll-reveal animation ──
(function () {
  const elements = document.querySelectorAll(
    '.menu-item, .info-block, .feature, .hours-table-wrap, .about-text, .gallery-card'
  );

  if (!('IntersectionObserver' in window)) return;

  elements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

// ── Highlight today's opening hours ──
(function () {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = days[new Date().getDay()];

  const rows = document.querySelectorAll('.hours-table tr');
  rows.forEach(function (row) {
    const dayCell = row.querySelector('td:first-child');
    if (dayCell && dayCell.textContent.trim() === today) {
      row.style.background = '#fff8e1';
      row.style.borderRadius = '4px';
      dayCell.style.color = '#c0392b';

      const badge = document.createElement('span');
      badge.textContent = 'Today';
      badge.style.cssText =
        'margin-left:8px;background:#c0392b;color:#fff;font-size:0.65rem;' +
        'padding:2px 7px;border-radius:50px;font-weight:700;vertical-align:middle;';
      dayCell.appendChild(badge);
    }
  });
})();
