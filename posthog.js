// PostHog product analytics, project "Commeo" (US cloud). Loaded by consent.js only
// after "Alle akzeptieren", like the Meta Pixel and Google tags. No autocapture, no
// session recording, no personal data: events carry quiz steps, tier and score only.
// Funnel scripts call window.commeoPH(name, props); consent.js holds those calls until
// this file is ready and drops them on "Nur notwendige".
(function(){
  const KEY = 'phc_A29LVk4oEkDkDVPwLv6hkXP4L9ynsbT8Kstt7zgtHY6z';
  if(window.commeoPHReady) return;
  window.commeoPHReady = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://us-assets.i.posthog.com/static/array.js';
  script.onload = () => {
    const ph = window.posthog;
    if(!ph || localStorage.getItem(window.commeoConsentKey) !== 'accepted') return;
    ph.init(KEY, {
      api_host: 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      capture_pageview: true
    });
    const props = {
      client: 'comm',
      funnel: location.pathname.startsWith('/v2') ? 'stromkosten-v2' : 'stromkosten',
      env: location.hostname === 'stromkosten.commeo.com' ? 'live' : 'test'
    };
    new URLSearchParams(location.search).forEach((value, name) => {
      if(name.startsWith('utm_') && value) props[name] = value.slice(0, 200);
    });
    ph.register(props);

    window.commeoPH = (name, data) => { try { ph.capture(name, data || {}); } catch(e) {} };
    (window.commeoPHHeld || []).splice(0).forEach(([name, data]) => window.commeoPH(name, data));
    if(location.pathname.startsWith('/danke')) window.commeoPH('ThankYou_View');
  };
  document.head.appendChild(script);

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href*="check"]');
    if(link) window.commeoPH?.('CTA_Click', {cta: (link.textContent || '').trim().slice(0, 120), href: link.getAttribute('href')});
  });
})();
