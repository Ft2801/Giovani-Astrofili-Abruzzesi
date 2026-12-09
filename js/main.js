/**
 * main.js
 * Inizializzazione di Lenis per lo smooth scroll, preloader e animazioni di reveal.
 */
(function () {
  'use strict';

  var started = performance.now();

  // Smooth scroll con Lenis
  if (typeof Lenis === 'function') {
    var lenis = new Lenis({
      duration: 1.2,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }

  // Attivazione preloader
  document.documentElement.classList.add('preloading');

  // Animazione di comparsa degli elementi allo scorrimento
  function initReveal() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(elements, function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    Array.prototype.forEach.call(elements, function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });

    Array.prototype.forEach.call(elements, function (el) {
      observer.observe(el);
    });
  }

  function hidePreloader() {
    var preloader = document.getElementById('preloader');

    if (!preloader) {
      document.documentElement.classList.remove('preloading');
      return;
    }

    var elapsed = performance.now() - started;
    var remaining = Math.max(0, 500 - elapsed);

    window.setTimeout(function () {
      preloader.classList.add('is-hidden');
      window.setTimeout(function () {
        if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
        document.documentElement.classList.remove('preloading');
      }, 550);
    }, remaining);
  }

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    initReveal();

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
    }
  });
})();
