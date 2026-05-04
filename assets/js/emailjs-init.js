/**
 * emailjs-init.js — Configuration centralisée EmailJS + helper bindEmailJSForm.
 *
 * Tous les formulaires (recherche, contact, réservation) passent par UN SEUL
 * template EmailJS et envoient des VARIABLES GÉNÉRIQUES.
 *
 * Variables que ton template EmailJS doit utiliser (`{{...}}`) :
 *   - {{form_type}}    "Contact" / "Recherche" / "Réservation"
 *   - {{from_name}}    Nom de l'expéditeur
 *   - {{from_email}}   E-mail
 *   - {{from_phone}}   Téléphone
 *   - {{ref}}          Référence annonce (vide pour les autres formulaires)
 *   - {{message}}      Message libre
 *   - {{property_link}} URL de l'image de l'annonce (réservation uniquement)
 *   - {{details}}      Texte additionnel (filtre de recherche, etc.)
 */
(function () {
  'use strict';

  var EMAILJS_PUBLIC_KEY = 'FE1W_VhpVP-nLKoK8';
  var EMAILJS_SERVICE_ID = 'service_1fr0d38';
  var EMAILJS_TEMPLATE_ID = 'template_lq54z72';

  if (typeof emailjs === 'undefined') {
    console.error('[emailjs-init] La librairie EmailJS n\'est pas chargée.');
    return;
  }

  emailjs.init(EMAILJS_PUBLIC_KEY);

  function showFeedback(form, type, message) {
    var existing = form.querySelector('.form-feedback');
    if (existing) existing.remove();
    var div = document.createElement('div');
    div.className = 'form-feedback alert alert-' + (type === 'success' ? 'success' : 'danger') + ' mt-3';
    div.setAttribute('role', 'status');
    div.textContent = message;
    form.appendChild(div);
    if (type === 'success') {
      setTimeout(function () { if (div.parentNode) div.parentNode.removeChild(div); }, 6000);
    }
  }

  function collectFields(form) {
    var data = {};
    for (var i = 0; i < form.elements.length; i++) {
      var el = form.elements[i];
      if (el.name && el.type !== 'submit' && el.type !== 'button') {
        // Pour les <select multiple> ou name="selects[]" multiples, concatène
        if (data[el.name] !== undefined) {
          data[el.name] = [].concat(data[el.name], el.value).join(', ');
        } else {
          data[el.name] = el.value;
        }
      }
    }
    return data;
  }

  /**
   * Câble un handler de submit EmailJS sur un formulaire.
   *
   * @param {string} formId           ID du <form>
   * @param {object} [options]
   * @param {string} [options.formType]  Étiquette envoyée comme {{form_type}}
   * @param {function} [options.transform]  fn(rawData) -> templateParams
   *                                        Si omis : mapping par défaut (name → from_name, etc.)
   * @param {function} [options.onSuccess]  Callback après succès
   */
  window.bindEmailJSForm = function (formId, options) {
    options = options || {};
    var form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var btnText = btn ? btn.textContent : null;
      if (btn) { btn.disabled = true; btn.textContent = 'Envoi...'; }

      var raw = collectFields(form);
      var params;
      if (typeof options.transform === 'function') {
        params = options.transform(raw) || raw;
      } else {
        // Mapping par défaut
        params = {
          form_type: options.formType || 'Contact',
          from_name: raw.name || raw.nom || '',
          from_email: raw.email || '',
          from_phone: raw.tel || raw.number || '',
          ref: raw.ref || '',
          message: raw.message || '',
          property_link: '',
          details: ''
        };
      }
      if (!params.form_type && options.formType) params.form_type = options.formType;

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
        .then(function () {
          showFeedback(form, 'success', 'Message envoyé. Nous vous recontacterons très vite.');
          form.reset();
          if (typeof options.onSuccess === 'function') options.onSuccess();
        })
        .catch(function (err) {
          console.error('[emailjs] Erreur d\'envoi (détail complet) :', err);
          var code = (err && (err.status || err.code)) || '?';
          var text = (err && (err.text || err.message)) || JSON.stringify(err);
          var hint = '';
          if (code === 400) hint = ' Variables non reconnues côté template.';
          else if (code === 401 || code === 403) hint = ' Clé publique invalide ou domaine non autorisé.';
          else if (code === 404) hint = ' Service ou template introuvable.';
          else if (code === 412) hint = ' Le compte EmailJS exige une vérification (CAPTCHA / domaine).';
          showFeedback(form, 'error', 'Erreur EmailJS [' + code + '] ' + text + '.' + hint);
        })
        .then(function () {
          if (btn) { btn.disabled = false; btn.textContent = btnText; }
        });
    });
  };
})();
