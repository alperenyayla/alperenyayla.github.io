(() => {
  const measurementId = 'G-2QQX4F083X';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const consentKey = 'analytics-consent';
  const settings = document.createElement('section');
  settings.className = 'position-fixed bottom-0 end-0 m-2 px-2 py-1 bg-white text-dark border border-dark';
  settings.style.cssText = 'max-width: calc(100% - 1rem); z-index: 1080; font-size: .8rem;';
  settings.setAttribute('aria-label', 'Analytics cookies');
  settings.innerHTML = `
    <div class="d-flex flex-wrap align-items-center gap-2">
      <span>Analytics cookies</span>
      <button type="button" class="btn btn-link btn-sm p-1">Allow</button>
      <button type="button" class="btn btn-link btn-sm p-1">Reject</button>
    </div>
    <details>
      <summary>Details</summary>
      <p class="mb-0">Google Analytics measures visits, page views and traffic sources.
      <a href="/?privacy=1">Change your choice</a> at any time.</p>
    </details>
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
