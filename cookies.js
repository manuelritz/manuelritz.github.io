/* Gemockter Cookie-Hinweis.
   Gespeichert wird nur die Auswahl im Cookie "consent" (6 Monate).
   Die Reichweitenmessung ist eine Demo: es wird nichts geladen oder übertragen. */
(function () {
  var NAME = 'consent';
  var MAX_AGE = 15552000; /* 180 Tage, entspricht 6 Monaten */

  function getConsent() {
    var m = document.cookie.match(/(?:^|;\s*)consent=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function setConsent(value) {
    document.cookie = NAME + '=' + encodeURIComponent(value) + '; max-age=' + MAX_AGE +
      '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
  }

  /* Banner aufbauen */
  var banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.id = 'cookie-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.hidden = true;
  banner.innerHTML =
    '<div class="wrap">' +
    '<p class="cookie-title" id="cookie-title" tabindex="-1">Cookies und Datenschutz</p>' +
    '<p>Wir verwenden technisch notwendige Cookies, die die Funktionalität des Kontaktformulars und des Shops bereitstellen. ' +
    'Mit Ihrer Einwilligung würden wir außerdem eine anonyme Reichweitenmessung nutzen (in diesem Übungsprojekt nur eine Demo). ' +
    'Einzelheiten finden Sie in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
    '<div class="cookie-actions">' +
    '<button type="button" class="btn" id="cookie-necessary">Nur notwendige Cookies</button>' +
    '<button type="button" class="btn" id="cookie-all">Alle akzeptieren</button>' +
    '<button type="button" class="btn alt" id="cookie-toggle" aria-expanded="false" aria-controls="cookie-details">Auswahl treffen</button>' +
    '</div>' +
    '<div class="cookie-details" id="cookie-details" hidden>' +
    '<p><strong>Technisch notwendig</strong> (immer aktiv): Anmeldung, Schutz vor gefälschten Anfragen und Speicherung dieser Auswahl.</p>' +
    '<label class="chk" for="cookie-analytics"><input type="checkbox" id="cookie-analytics">' +
    '<span><strong>Reichweitenmessung</strong> (Demo, es wird nichts übertragen): anonyme Auswertung der Seitenaufrufe.</span></label>' +
    '<p><button type="button" class="btn" id="cookie-save">Auswahl speichern</button></p>' +
    '</div></div>';

  var status = document.createElement('p');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  document.body.appendChild(banner);
  document.body.appendChild(status);

  /* Link im Footer */
  var footerList = document.querySelector('footer ul');
  var opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'link-btn';
  opener.id = 'cookie-settings';
  opener.textContent = 'Cookie-Einstellungen';
  if (footerList) {
    var li = document.createElement('li');
    li.appendChild(opener);
    footerList.appendChild(li);
  }

  var title = banner.querySelector('#cookie-title');
  var details = banner.querySelector('#cookie-details');
  var toggle = banner.querySelector('#cookie-toggle');
  var analytics = banner.querySelector('#cookie-analytics');

  /* Platz für den fest unten sitzenden Hinweis schaffen, damit nichts verdeckt wird */
  function adjust() {
    var h = banner.hidden ? 0 : banner.offsetHeight;
    document.documentElement.style.scrollPaddingBottom = h ? h + 'px' : '';
    document.body.style.paddingBottom = h ? h + 'px' : '';
  }
  window.addEventListener('resize', adjust);

  function setDetails(open) {
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    adjust();
  }

  function open(edit) {
    analytics.checked = getConsent() === 'analytics';
    setDetails(!!edit);
    banner.hidden = false;
    adjust();
    title.focus();
  }

  function choose(value, returnFocusTo) {
    setConsent(value);
    banner.hidden = true;
    adjust();
    status.textContent = '';
    window.setTimeout(function () {
      status.textContent = 'Ihre Cookie-Auswahl wurde gespeichert: ' +
        (value === 'analytics' ? 'notwendige Cookies und Reichweitenmessung.' : 'nur notwendige Cookies.');
    }, 50);
    var target = returnFocusTo || document.getElementById('main') || document.body;
    target.focus();
    if (value === 'analytics') {
      /* Hier würde die Reichweitenmessung gestartet (Demo: nichts passiert). */
    }
  }

  banner.querySelector('#cookie-necessary').addEventListener('click', function () { choose('necessary', opener); });
  banner.querySelector('#cookie-all').addEventListener('click', function () { choose('analytics', opener); });
  banner.querySelector('#cookie-save').addEventListener('click', function () {
    choose(analytics.checked ? 'analytics' : 'necessary', opener);
  });
  toggle.addEventListener('click', function () { setDetails(details.hidden); });
  opener.addEventListener('click', function () { open(true); });

  /* Beim ersten Besuch anzeigen */
  if (getConsent() === null) { open(false); }
})();
