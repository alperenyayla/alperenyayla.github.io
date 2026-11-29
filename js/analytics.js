(() => {
  const measurementId = 'G-2QQX4F083X';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const consentKey = 'analytics-consent';
  const settings = document.createElement('details');
  settings.className = 'container my-3 small';
  settings.innerHTML = `
    <summary>Analytics preferences</summary>
    <p>With your permission, this site uses Google Analytics cookies to measure
    visits, page views and traffic sources. You can change your choice here at
    any time.</p>
    <button type="button" class="btn btn-sm btn-outline-secondary">Allow analytics</button>
    <button type="button" class="btn btn-sm btn-outline-secondary">Disable analytics</button>
    <p class="mb-0" role="status"></p>
  `;
  document.body.append(settings);

  const [allow, disable] = settings.querySelectorAll('button');
  const status = settings.querySelector('[role="status"]');
  let consent;
  try {
    consent = localStorage.getItem(consentKey);
  } catch {
    // Analytics stays off if the preference cannot be read.
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(consentKey, choice);
    } catch {
      status.textContent = 'Your browser could not save this preference.';
      return;
    }
    location.reload();
  }

  allow.addEventListener('click', () => saveConsent('granted'));
  disable.addEventListener('click', () => {
    window['ga-disable-' + measurementId] = true;
    saveConsent('denied');
  });
  allow.disabled = consent === 'granted';
  disable.disabled = consent === 'denied';
  status.textContent = consent === 'granted' ? 'Analytics is enabled.' : 'Analytics is off.';
  settings.open = consent !== 'granted' && consent !== 'denied';
  if (consent !== 'granted') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);
})();
