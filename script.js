/* Gemocktes Kontaktformular: es wird nichts gesendet. */
(function () {
  var form = document.getElementById('f');
  var status = document.getElementById('status');
  var textFields = ['n', 'e', 'm'];
  var consent = document.getElementById('c');

  function labelOf(id) {
    return document
      .querySelector('label[for="' + id + '"]')
      .textContent.replace(' (Pflichtfeld)', '');
  }

  function setInvalid(el, invalid) {
    if (invalid) {
      el.setAttribute('aria-invalid', 'true');
    } else {
      el.removeAttribute('aria-invalid');
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var errors = [];
    var firstInvalid = null;

    textFields.forEach(function (id) {
      var el = document.getElementById(id);
      var value = el.value.trim();
      var message = '';

      if (!value) {
        message = 'Bitte füllen Sie das Feld „' + labelOf(id) + '“ aus.';
      } else if (id === 'e' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
      }

      setInvalid(el, !!message);
      if (message) {
        errors.push(message);
        if (!firstInvalid) { firstInvalid = el; }
      }
    });

    setInvalid(consent, !consent.checked);
    if (!consent.checked) {
      errors.push('Bitte bestätigen Sie die Datenschutzerklärung.');
      if (!firstInvalid) { firstInvalid = consent; }
    }

    if (errors.length) {
      status.textContent = errors.join(' ');
      firstInvalid.focus();
      return;
    }

    status.textContent = 'Danke, Ihre Nachricht wurde (simuliert) gesendet.';
    form.reset();
  });

  /* Fehlermarkierung entfernen, sobald das Feld wieder bearbeitet wird */
  form.addEventListener('input', function (event) {
    if (event.target.getAttribute('aria-invalid')) {
      event.target.removeAttribute('aria-invalid');
    }
  });
})();