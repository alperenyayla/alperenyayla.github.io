(() => {
  const measurementId = 'G-2QQX4F083X';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const consentKey = 'analytics-consent';
  const settings = document.createElement('section');
  settings.className = 'position-fixed bottom-0 end-0 m-3 p-3 small bg-white text-dark border rounded shadow';
  settings.style.cssText = 'width: min(24rem, calc(100% - 2rem)); z-index: 1080;';
  settings.setAttribute('aria-labelledby', 'analytics-settings-title');
  settings.innerHTML = `
    <h2 id="analytics-settings-title" class="h6">Analytics cookies</h2>
    <p>Google Analytics measures visits, page views and traffic sources.
    You can change your choice any time at
    <a href="/?privacy=1">alperenyayla.github.io/?privacy=1</a>.</p>
    <button type="button" class="btn btn-sm btn-outline-secondary">Allow analytics</button>
    <button type="button" class="btn btn-sm btn-outline-secondary">Reject analytics</button>
    <p class="mb-0" role="status"></p>
  `;

  const [allow, disable] = settings.querySelectorAll('button');
  const status = settings.querySelector('[role="status"]');
  let consent;
  try {
    consent = localStorage.getItem(consentKey);
  } catch {
    // Analytics stays off if the preference cannot be read.
  }
  const url = new URL(location.href);
  if (!['granted', 'denied'].includes(consent) || url.searchParams.get('privacy') === '1') {
    document.body.append(settings);
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(consentKey, choice);
    } catch {
      status.textContent = 'Your browser could not save this preference.';
      return;
    }
    url.searchParams.delete('privacy');
    location.replace(url.href);
  }

  allow.addEventListener('click', () => saveConsent('granted'));
  disable.addEventListener('click', () => {
    window['ga-disable-' + measurementId] = true;
    saveConsent('denied');
  });
  allow.disabled = consent === 'granted';
  disable.disabled = consent === 'denied';
  status.textContent = consent === 'granted' ? 'Analytics is enabled.' : 'Analytics is off.';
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
