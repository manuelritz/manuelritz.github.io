/* Gemockte Formulare: Bestellung und Anmeldung. Es wird nichts gesendet. */
(function () {
  var PRICES = { solo: 12.99, team: 34.99, business: 64.99 };
  var NAMES = { solo: 'Solo', team: 'Team', business: 'Business' };

  function euro(n) {
    return n.toLocaleString('de-AT', { style: 'currency', currency: 'EUR' });
  }

  function setError(field, msg) {
    var err = document.getElementById('e-' + field.id);
    var base = field.getAttribute('data-desc') || '';
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      if (err) {
        err.textContent = 'Fehler: ' + msg;
        field.setAttribute('aria-describedby', (base + ' e-' + field.id).trim());
      }
    } else {
      field.removeAttribute('aria-invalid');
      if (err) { err.textContent = ''; }
      if (base) { field.setAttribute('aria-describedby', base); }
      else { field.removeAttribute('aria-describedby'); }
    }
  }

  function check(field) {
    var name = field.getAttribute('data-name') || field.id;
    var value = field.value.trim();
    var required = field.hasAttribute('required');
    if (required && field.type === 'checkbox' && !field.checked) {
      return 'Bitte bestätigen Sie: ' + name + '.';
    }
    if (required && field.type !== 'checkbox' && !value) {
      return 'Bitte füllen Sie das Feld „' + name + '“ aus.';
    }
    if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
    }
    if (value && field.id === 'plz' && !/^\d{4}$/.test(value)) {
      return 'Bitte geben Sie eine vierstellige Postleitzahl an.';
    }
    if (value && field.id === 'uid' && !/^ATU\d{8}$/i.test(value)) {
      return 'Die UID-Nummer hat das Format ATU12345678.';
    }
    return '';
  }

  function validate(form) {
    var errors = [];
    form.querySelectorAll('[data-name]').forEach(function (field) {
      var msg = check(field);
      setError(field, msg);
      if (msg) { errors.push({ field: field, msg: msg }); }
    });
    return errors;
  }

  function showErrors(box, errors) {
    var list = box.querySelector('ul');
    list.innerHTML = '';
    errors.forEach(function (e) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + e.field.id;
      a.textContent = e.msg;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        e.field.focus();
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    box.hidden = false;
    box.focus();
  }

  /* Fehlermarkierung entfernen, sobald ein Feld wieder bearbeitet wird */
  document.addEventListener('input', function (ev) {
    if (ev.target.getAttribute && ev.target.getAttribute('aria-invalid')) {
      setError(ev.target, '');
    }
  });

  /* ---- Bestellung ---- */
  var kauf = document.getElementById('kauf');
  if (kauf) {
    var param = new URLSearchParams(location.search).get('tarif');
    var start = document.getElementById('t-' + (PRICES[param] ? param : 'team'));
    if (start) { start.checked = true; }

    var updateSummary = function () {
      var sel = kauf.querySelector('input[name="tarif"]:checked');
      var price = PRICES[sel.value];
      document.getElementById('s-tarif').textContent = NAMES[sel.value];
      document.getElementById('s-netto').textContent = euro(price);
      document.getElementById('s-ust').textContent = euro(price * 0.2);
      document.getElementById('s-brutto').textContent = euro(price * 1.2);
    };
    kauf.addEventListener('change', updateSummary);
    updateSummary();

    kauf.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var box = document.getElementById('fehler');
      var errors = validate(kauf);
      if (errors.length) {
        showErrors(box, errors);
        return;
      }
      box.hidden = true;
      var sel = kauf.querySelector('input[name="tarif"]:checked');
      document.getElementById('c-tarif').textContent = NAMES[sel.value];
      document.getElementById('c-email').textContent = document.getElementById('email').value.trim();
      document.getElementById('c-nr').textContent = 'SH-2026-' + String(Date.now()).slice(-6);
      kauf.hidden = true;
      var conf = document.getElementById('bestaetigung');
      conf.hidden = false;
      conf.querySelector('h2').focus();
    });
  }

  /* ---- Anmeldung ---- */
  var login = document.getElementById('login');
  if (login) {
    login.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var box = document.getElementById('fehler');
      var status = document.getElementById('login-status');
      var errors = validate(login);
      if (errors.length) {
        status.textContent = '';
        showErrors(box, errors);
        return;
      }
      box.hidden = true;
      status.textContent = 'Anmeldung simuliert. In einer echten Anwendung würden Sie jetzt angemeldet kaufen können und aktuellen Ihren Tarif einsehen.';
    });
  }
})();
