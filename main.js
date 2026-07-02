/* =====================================================
   Cabinet Démosthène — main.js
   ===================================================== */

/* ---- Navbar: transparent → solid on scroll ---- */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- Mobile menu toggle ---- */
(function () {
  const btn  = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    // Swap icon lines ↔ X
    btn.innerHTML = isOpen
      ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
         </svg>`
      : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
         </svg>`;
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    }
  });
})();

/* ---- Scroll-reveal (IntersectionObserver) ---- */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => obs.observe(el));
})();

/* ---- Animated counters ---- */
(function () {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = '1';

      const target   = +entry.target.dataset.target;
      const duration = 1800;
      const start    = performance.now();

      function tick(now) {
        const t    = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3); // cubic ease-out
        entry.target.textContent = Math.round(ease * target);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
})();

/* ---- Leaflet map (contact page) ---- */
(function () {
  const mapEl = document.getElementById('map');
  if (!mapEl || typeof L === 'undefined') return;

  const LAT = 45.8337, LNG = 1.2572;

  const map = L.map('map', { scrollWheelZoom: false }).setView([LAT, LNG], 16);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  /* Custom gold pin */
  const icon = L.divIcon({
    html: `<div style="
      width:18px; height:18px;
      background:#C9A84C;
      border:3px solid #0F1B2D;
      border-radius:50%;
      box-shadow:0 2px 10px rgba(0,0,0,0.45);
    "></div>
    <div style="
      width:0; height:0;
      border-left:9px solid transparent;
      border-right:9px solid transparent;
      border-top:12px solid #C9A84C;
      position:absolute;
      left:0; top:14px;
    "></div>`,
    iconSize: [18, 30],
    iconAnchor: [9, 30],
    popupAnchor: [0, -33],
    className: ''
  });

  L.marker([LAT, LNG], { icon })
    .addTo(map)
    .bindPopup(`
      <div style="font-family:'Inter',sans-serif; padding:6px 2px; min-width:180px;">
        <div style="font-weight:700; color:#0F1B2D; font-size:14px; margin-bottom:4px;">Cabinet Démosthène</div>
        <div style="color:#555; font-size:13px; line-height:1.5;">
          12 Place de la République<br>87000 Limoges<br>
          <a href="tel:+33555123456" style="color:#C9A84C; text-decoration:none;">05 55 12 34 56</a>
        </div>
      </div>
    `, { maxWidth: 220 })
    .openPopup();
})();

/* ---- Contact form demo ---- */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn      = form.querySelector('[data-submit-btn]');
    const original = btn.textContent;

    btn.textContent = '✓ Message envoyé !';
    btn.style.background = '#2d6a4f';
    btn.style.color      = 'white';
    btn.disabled         = true;

    setTimeout(() => {
      btn.textContent      = original;
      btn.style.background = '';
      btn.style.color      = '';
      btn.disabled         = false;
      form.reset();
    }, 3500);
  });
})();

