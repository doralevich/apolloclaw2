// OpenAI (ChatGPT Ads) Measurement Pixel: the loader, and the routes it must never see.
//
// Consent is switched off before init unless the visitor already pressed Accept;
// components/CookieConsent.tsx updates it on Accept and Decline. Events go through
// lib/analytics.ts.

const PIXEL_ID = "WRHRPLnCYhhCTHveTGNRS1";

// Signed-in or token-bearing pages. Each entry covers the path and everything under it.
const PRIVATE_ROUTES = [
  "/admin",
  "/dashboard",
  "/login",
  "/auth",
  "/invite",
  "/reset-password",
  "/setup",
  "/onboard",
  "/pre-call",
  "/davidtest",
];

export function isPrivatePath(pathname: string): boolean {
  return PRIVATE_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));
}

// Inline, run once per document from app/layout.tsx.
//
// Nothing loads if this document is private, or was reached from a private page (the referrer
// would carry that page's URL, token included). Once loaded, a soft navigation into a private
// route is turned into a full page load, so the pixel is not running when that page appears.
// The history and popstate hooks are installed before the SDK is requested so they run first.
export const OPENAI_PIXEL_SNIPPET = `
(function (w, d) {
  if (w.oaiq) return;
  var routes = ${JSON.stringify(PRIVATE_ROUTES)};
  function isPrivate(url) {
    var p = new URL(url, w.location.href).pathname;
    return routes.some(function (r) { return p === r || p.indexOf(r + '/') === 0; });
  }
  if (isPrivate(w.location.href)) return;
  if (d.referrer && new URL(d.referrer).origin === w.location.origin && isPrivate(d.referrer)) return;

  ['pushState', 'replaceState'].forEach(function (name) {
    var original = w.history[name];
    w.history[name] = function (state, title, url) {
      if (url && isPrivate(url)) {
        w.location[name === 'pushState' ? 'assign' : 'replace'](url);
        return;
      }
      return original.apply(this, arguments);
    };
  });
  w.addEventListener('popstate', function (e) {
    if (isPrivate(w.location.href)) {
      e.stopImmediatePropagation();
      w.location.reload();
    }
  }, true);

  var q = function () { q.q.push(arguments); };
  q.q = [];
  w.oaiq = q;
  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
  d.head.appendChild(s);

  var accepted = false;
  try { accepted = w.localStorage.getItem('ac-cookie-consent-v2') === 'accepted'; } catch (e) {}
  if (!accepted) w.oaiq('consent', false);
  w.oaiq('init', { pixelId: '${PIXEL_ID}' });
})(window, document);
`;
