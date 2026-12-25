// Google Analytics. It
// only ever runs on the live site, so previews and tests are not counted. The ID is public by design.
(() => {
  const ID = 'G-RJQC112177';
  if (!/^G-[A-Z0-9]+$/.test(ID) || !/^(www\.)?familyguystudyguide\.com$/.test(location.hostname)) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return; // the visitor has asked not to be tracked
  window.dataLayer = window.dataLayer || [];
  const gtag = function () { dataLayer.push(arguments); };
  const ads = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  // no ads anywhere, and no analytics cookies where the law asks for consent first
  gtag('consent', 'default', { ...ads, analytics_storage: 'granted' });
  gtag('consent', 'default', { ...ads, analytics_storage: 'denied', region: 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH'.split(' ') });
  gtag('js', new Date());
  gtag('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  // the site is one page with # addresses, so each one is reported as a page of its own
  let last = '';
  const view = () => {
    const path = location.pathname.replace(/index\.html$/, '') + location.hash.slice(1).split('?')[0].replace(/^trivia\/.*/, 'trivia/dare'); // a dare can hold a friend's nickname, which is nobody's business
    if (path === last) return;
    gtag('event', 'page_view', { page_location: location.origin + path, page_title: document.title, page_referrer: last ? location.origin + last : document.referrer });
    last = path;
  };
  addEventListener('hashchange', () => setTimeout(view)); // after the page has set its own title
  view();
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.append(s);
})();
