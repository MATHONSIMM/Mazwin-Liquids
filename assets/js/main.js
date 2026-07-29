/**
 * Mazwin Liquids — shared front-end behaviour
 * Nav, hero water animation, gallery lightbox, form validation.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initHeroBubbles();
    initLightbox();
    initContactForm();
    initYear();

    if (window.AOS) {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
      });
    }
  });

  /* ---------------- Navigation ---------------- */
  function initNav() {
    var navbar = document.querySelector('.mw-navbar');
    var burger = document.querySelector('.mw-burger');
    var links = document.querySelector('.mw-nav-links');

    if (navbar) {
      var onScroll = function () {
        navbar.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (burger && links) {
      burger.addEventListener('click', function () {
        var isOpen = links.classList.toggle('is-open');
        burger.classList.toggle('is-active', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      links.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          links.classList.remove('is-open');
          burger.classList.remove('is-active');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    // Highlight active page link
    var current = (location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.mw-nav-links a[href]').forEach(function (a) {
      var href = a.getAttribute('href').split('/').pop();
      if (href === current || (current === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  /* ---------------- Hero rising bubbles ---------------- */
  function initHeroBubbles() {
    var container = document.querySelector('.mw-hero-water');
    if (!container) return;

    var count = window.innerWidth < 768 ? 10 : 18;
    for (var i = 0; i < count; i++) {
      var bubble = document.createElement('span');
      bubble.className = 'mw-bubble';
      var size = Math.random() * 26 + 8;
      bubble.style.width = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left = Math.random() * 100 + '%';
      bubble.style.animationDuration = (Math.random() * 10 + 9) + 's';
      bubble.style.animationDelay = (Math.random() * 12) + 's';
      container.appendChild(bubble);
    }
  }

  /* ---------------- Gallery lightbox ---------------- */
  function initLightbox() {
    var items = document.querySelectorAll('[data-lightbox-src]');
    if (!items.length) return;

    var lightbox = document.getElementById('mwLightbox');
    if (!lightbox) return;

    var imgEl = lightbox.querySelector('img');
    var captionEl = lightbox.querySelector('.mw-lightbox-caption');
    var closeBtn = lightbox.querySelector('.mw-lightbox-close');
    var prevBtn = lightbox.querySelector('.mw-lightbox-prev');
    var nextBtn = lightbox.querySelector('.mw-lightbox-next');
    var gallery = Array.prototype.slice.call(items);
    var currentIndex = 0;

    function open(index) {
      currentIndex = index;
      var el = gallery[currentIndex];
      imgEl.src = el.getAttribute('data-lightbox-src');
      imgEl.alt = el.getAttribute('data-lightbox-alt') || '';
      captionEl.textContent = el.getAttribute('data-lightbox-caption') || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function step(delta) {
      currentIndex = (currentIndex + delta + gallery.length) % gallery.length;
      open(currentIndex);
    }

    gallery.forEach(function (el, index) {
      el.addEventListener('click', function () { open(index); });
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(index); }
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------------- Contact form validation ---------------- */
  function initContactForm() {
    var form = document.getElementById('mwContactForm');
    if (!form) return;

    var successBox = form.querySelector('.mw-form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll('[data-required]').forEach(function (field) {
        var errorEl = field.parentElement.querySelector('.mw-field-error');
        var isEmpty = !field.value.trim();
        var isBadEmail = field.type === 'email' && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        var isBadPhone = field.type === 'tel' && field.value.trim() && !/^[0-9+()\s-]{7,}$/.test(field.value.trim());
        var hasError = isEmpty || isBadEmail || isBadPhone;

        field.classList.toggle('is-invalid', hasError);
        if (errorEl) errorEl.classList.toggle('is-visible', hasError);
        if (hasError) valid = false;
      });

      if (!valid) {
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      form.reset();
      if (successBox) {
        successBox.classList.add('is-visible');
        successBox.setAttribute('role', 'status');
        setTimeout(function () { successBox.classList.remove('is-visible'); }, 6000);
      }
    });

    form.querySelectorAll('[data-required]').forEach(function (field) {
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        var errorEl = field.parentElement.querySelector('.mw-field-error');
        if (errorEl) errorEl.classList.remove('is-visible');
      });
    });
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    document.querySelectorAll('[data-current-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }
})();
