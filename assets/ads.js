/* Centralized Adsterra loader. The official GET CODE blocks below are unchanged (Banner, Native, Social Bar, Popunder, Smartlink). */
'use strict';
(() => {
  if (window.__backseatAdsterraLoaded) return;
  window.__backseatAdsterraLoaded = true;

  const desktopGetCode = String.raw`<script>
  atOptions = {
    'key' : 'a6e1ba11f7a8dd5dbc47f883f2501ff5',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script src="https://bauval.org/22/a6e1ba11f7a8dd5dbc47f883f2501ff5"></script>`;
  const mobileGetCode = String.raw`<script>
  atOptions = {
    'key' : '99943600c04a4d46ee7a5688b14731fe',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script src="https://bauval.org/22/99943600c04a4d46ee7a5688b14731fe"></script>`;
  const nativeGetCode = String.raw`<script async="async" data-cfasync="false" src="https://bauval.org/21/6c8b74995acbfded7386f1fa703a79d0"></script>
<div id="container-6c8b74995acbfded7386f1fa703a79d0"></div>`;
  const socialBarGetCode = String.raw`<script data-cfasync="false" src="https://bauval.org/14/94f274b97678fe2adf07b731e8e64f4b"></script>`;
  const popunderGetCode = String.raw`<script data-cfasync="false" src="https://abscloud.org/1/ba3f3280169e76a6c4b48a63a063564b"></script>`;
  const smartlinkUrl = 'https://araplhn.org/4/5c0520d3b12309b57e0f4b6ade0fc44b';

  // Only the chosen viewport's original script executes; isolate synchronous
  // document.write used by iframe-style banners in its own same-sized document.
  function loadResponsiveBanner() {
    const host = document.querySelector('[data-adsterra-banner-render]');
    if (!host || host.dataset.adInitialized === '1') return;
    host.dataset.adInitialized = '1';
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const width = isMobile ? 320 : 728;
    const height = isMobile ? 50 : 90;
    const frame = document.createElement('iframe');
    frame.title = 'Advertisement';
    frame.width = String(width);
    frame.height = String(height);
    frame.scrolling = 'no';
    frame.setAttribute('aria-label', 'Advertisement');
    frame.style.width = width + 'px';
    frame.style.height = height + 'px';
    frame.style.border = '0';
    frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden}</style></head><body>' + (isMobile ? mobileGetCode : desktopGetCode) + '</body></html>';
    host.appendChild(frame);
  }

  // Make the exact official scripts executable after DOM insertion.
  function appendOfficialMarkup(host, markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    for (const element of [...template.content.childNodes]) {
      if (element.nodeType === 1 && element.tagName === 'SCRIPT') {
        const script = document.createElement('script');
        for (const attribute of element.attributes) {
          script.setAttribute(attribute.name, attribute.value);
        }
        host.appendChild(script);
      } else {
        host.appendChild(element.cloneNode(true));
      }
    }
  }

  function loadNativeOnce() {
    const host = document.querySelector('[data-adsterra-native-render]');
    if (!host || host.dataset.adInitialized === '1') return;
    host.dataset.adInitialized = '1';
    appendOfficialMarkup(host, nativeGetCode);
  }

  function loadSocialBarOnce() {
    const src = 'https://bauval.org/14/94f274b97678fe2adf07b731e8e64f4b';
    if (document.querySelector('script[src="' + src + '"]')) return;
    appendOfficialMarkup(document.body, socialBarGetCode);
  }

  // Popunder: once per page view (Adsterra applies its own frequency cap).
  function loadPopunderOnce() {
    if (document.querySelector('[data-adsterra-popunder]')) return;
    const holder = document.createElement('div');
    holder.setAttribute('data-adsterra-popunder', '');
    document.body.appendChild(holder);
    appendOfficialMarkup(holder, popunderGetCode);
  }

  // Smartlink: one sponsored card per page, placed before the second guide heading after Native,
  // so a full guide block always separates the two ads. Skipped when the page has no such spot.
  function insertSmartlinkCard() {
    if (document.querySelector('[data-adsterra-smartlink]')) return;
    const native = document.querySelector('[data-adsterra-native]');
    const main = document.querySelector('main');
    if (!native || !main) return;
    const headings = [...main.querySelectorAll('h2')].filter((heading) =>
      Boolean(native.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING) && !heading.closest('aside, nav, footer'));
    const target = headings[1];
    if (!target) return;
    const card = document.createElement('aside');
    card.setAttribute('data-adsterra-smartlink', '');
    card.setAttribute('aria-label', 'Advertisement');
    card.style.cssText = 'width:100%;max-width:100%;margin:24px auto;padding:18px 20px;box-sizing:border-box;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-left:4px solid currentColor;border-radius:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;text-align:left;';
    const copy = document.createElement('div');
    copy.style.cssText = 'flex:1 1 260px;min-width:0;';
    const label = document.createElement('div');
    label.textContent = 'Sponsored · Advertisement';
    label.style.cssText = 'font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.7;margin:0 0 6px;';
    const title = document.createElement('p');
    title.textContent = 'Explore Sponsored Offers';
    title.style.cssText = 'font-size:17px;font-weight:700;line-height:1.35;margin:0 0 4px;';
    const lead = document.createElement('p');
    lead.textContent = 'Explore offers from our advertising partners. Opens an external website.';
    lead.style.cssText = 'font-size:14px;line-height:1.5;opacity:.8;margin:0;';
    copy.append(label, title, lead);
    const link = document.createElement('a');
    link.href = smartlinkUrl;
    link.target = '_blank';
    link.rel = 'sponsored nofollow noopener noreferrer';
    link.textContent = 'View Sponsored Offers ↗';
    link.style.cssText = 'flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;border:2px solid currentColor;border-radius:10px;color:inherit;font-weight:700;font-size:15px;text-decoration:none;white-space:nowrap;max-width:100%;box-sizing:border-box;';
    link.addEventListener('click', () => {
      try {
        if (typeof window.gtag === 'function') window.gtag('event', 'smartlink_click', { placement: 'after_native_section', page_path: location.pathname, transport_type: 'beacon' });
      } catch (error) { /* Analytics must never block the link. */ }
    });
    card.append(copy, link);
    target.insertAdjacentElement('beforebegin', card);
  }

  try { loadResponsiveBanner(); } catch (error) { console.warn('Banner unavailable', error); }
  try { loadNativeOnce(); } catch (error) { console.warn('Native unavailable', error); }
  try { loadSocialBarOnce(); } catch (error) { console.warn('Social Bar unavailable', error); }
  try { loadPopunderOnce(); } catch (error) { console.warn('Popunder unavailable', error); }
  try { insertSmartlinkCard(); } catch (error) { console.warn('Smartlink unavailable', error); }
})();
