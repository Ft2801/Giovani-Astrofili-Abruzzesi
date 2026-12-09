/**
 * include.js
 * Inclusione dinamica di header e footer condivisi con gestione del menu mobile.
 */
(function () {
  'use strict';

  var currentScript = document.currentScript;

  // Determina il percorso base del sito
  function detectBase() {
    var script = currentScript || document.querySelector('script[src*="include.js"]');
    if (script && script.src) {
      try {
        var url = new URL(script.src, window.location.href);
        var path = url.pathname;
        var match = path.match(/^(.*\/)js\/include\.js$/);
        if (match) return match[1];
      } catch (e) {
        var path = script.src.replace(/^[a-z]+:\/\/[^/]+/i, '');
        var match = path.match(/^(.*\/)js\/include\.js$/);
        if (match) return match[1];
      }
    }
    var bodyBase = document.body.getAttribute('data-base');
    if (bodyBase) return bodyBase;

    // Risoluzione per sottopagine
    if (window.location.pathname.indexOf('/pages/') !== -1) {
      return '../';
    }
    return './';
  }

  function isExternal(href) {
    return /^(https?:|mailto:|tel:|\/\/|#)/i.test(href);
  }

  // Riscrittura degli URL relativi in base al percorso rilevato
  function rewriteUrls(root, base) {
    var anchors = root.querySelectorAll('a[href]');
    Array.prototype.forEach.call(anchors, function (a) {
      var href = a.getAttribute('href');
      if (isExternal(href)) return;
      a.setAttribute('href', base + href.replace(/^\.\//, ''));
    });

    var images = root.querySelectorAll('img[src]');
    Array.prototype.forEach.call(images, function (img) {
      var src = img.getAttribute('src');
      if (/^(https?:|\/\/|data:)/i.test(src)) return;
      img.setAttribute('src', base + src.replace(/^\.\//, ''));
    });

  }

  function bindHeader(root, page) {
    var nav = root.querySelector('.main-nav');
    var toggle = root.querySelector('.menu-toggle');
    var listIcon = toggle ? toggle.querySelector('.menu-icon--list') : null;
    var closeIcon = toggle ? toggle.querySelector('.menu-icon--close') : null;

    function setOpen(open) {
      document.body.classList.toggle('nav-open', open);
      if (!toggle) return;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.classList.toggle('is-open', open);
      if (listIcon) listIcon.setAttribute('aria-hidden', 'true');
      if (closeIcon) closeIcon.setAttribute('aria-hidden', 'true');
    }

    if (nav) {
      var links = nav.querySelectorAll('a[data-nav]');
      Array.prototype.forEach.call(links, function (a) {
        if (a.getAttribute('data-nav') === page) {
          a.classList.add('active');
          a.setAttribute('aria-current', 'page');
        }
      });

      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) setOpen(false);
      });
    }

    if (toggle) {
      toggle.addEventListener('click', function () {
        setOpen(!document.body.classList.contains('nav-open'));
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setOpen(false);
        if (toggle) toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && document.body.classList.contains('nav-open')) {
        setOpen(false);
      }
    });
  }

  function inject(base, page, partial, target) {
    fetch(base + 'partials/' + partial + '.html')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      })
      .then(function (html) {
        var holder = document.createElement('div');
        holder.innerHTML = html;
        rewriteUrls(holder, base);
        target.innerHTML = holder.innerHTML;

        if (partial === 'header') {
          bindHeader(target, page);
        } else if (partial === 'footer') {
          var year = target.querySelector('#year');
          if (year) year.textContent = String(new Date().getFullYear());
        }
      })
      .catch(function (err) {
        console.warn('Impossibile caricare il partial "' + partial + '":', err);
      });
  }

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var base = detectBase();
    var page = document.body.getAttribute('data-page') || '';
    var header = document.getElementById('site-header');
    var footer = document.getElementById('site-footer');

    if (header) inject(base, page, 'header', header);
    if (footer) inject(base, page, 'footer', footer);
  });
})();
