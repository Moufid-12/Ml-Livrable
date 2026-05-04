/**
 * includes.js — Loader pour les partials HTML.
 *
 * Charge tous les éléments avec `data-include="<chemin>"` via fetch,
 * marque automatiquement le lien actif dans la nav, ré-exécute les <script>
 * éventuels (innerHTML ne les exécute pas), et déclenche `partials:loaded`
 * une fois tous les partials insérés.
 *
 * Usage dans une page :
 *   <div data-include="partials/header.html"></div>
 *   <div data-include="partials/footer.html"></div>
 *   <script defer src="assets/js/includes.js"></script>
 *
 * Servir via HTTP (fetch ne fonctionne pas en file://). En local :
 *   python3 -m http.server 8000
 */
(function () {
  'use strict';

  function currentPage() {
    var path = window.location.pathname.split('/').pop();
    return path && path.length > 0 ? path : 'index.html';
  }

  function markActiveLink(container) {
    var page = currentPage();
    var links = container.querySelectorAll('a.nav-link[href]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('href') === page) {
        links[i].classList.add('active');
        links[i].setAttribute('aria-current', 'page');
      }
    }
  }

  function reExecScripts(container) {
    var scripts = container.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var old = scripts[i];
      var n = document.createElement('script');
      for (var j = 0; j < old.attributes.length; j++) {
        n.setAttribute(old.attributes[j].name, old.attributes[j].value);
      }
      n.textContent = old.textContent;
      old.parentNode.replaceChild(n, old);
    }
  }

  function loadPartial(el) {
    var url = el.getAttribute('data-include');
    return fetch(url, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status + ' on ' + url);
        return r.text();
      })
      .then(function (html) {
        el.innerHTML = html;
        markActiveLink(el);
        reExecScripts(el);
      })
      .catch(function (err) {
        console.error('[includes] Échec du chargement de ' + url, err);
      });
  }

  function wireBootstrapNav() {
    if (typeof window.jQuery === 'undefined') return;
    var $ = window.jQuery;
    $('.navbar-toggler').off('click.includes').on('click.includes', function () {
      $('body').toggleClass('noscroll');
    });
  }

  function loadAll() {
    var nodes = document.querySelectorAll('[data-include]');
    var promises = [];
    for (var i = 0; i < nodes.length; i++) {
      promises.push(loadPartial(nodes[i]));
    }
    return Promise.all(promises).then(function () {
      wireBootstrapNav();
      document.dispatchEvent(new CustomEvent('partials:loaded'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAll);
  } else {
    loadAll();
  }
})();
