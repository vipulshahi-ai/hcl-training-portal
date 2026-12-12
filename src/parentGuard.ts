const PORTAL_ORIGIN = 'https://vipulshahi-ai.github.io';
const GOOGLE_ORIGIN = 'https://script.google.com';
const googleContent = /^https:\/\/(?:[a-z0-9-]+-)?script\.googleusercontent\.com$/;
const googleTransport = (origin: string) => origin === GOOGLE_ORIGIN || googleContent.test(origin);

export function trustedPortalAncestors(origins: readonly string[]) {
  const outer = origins[origins.length - 1];
  if (outer === PORTAL_ORIGIN && origins.length <= 3)
    return origins.slice(0, -1).every(googleTransport);
  return outer === GOOGLE_ORIGIN && origins.length <= 2 && origins.every(googleTransport);
}

// Login controls are mounted only in a trusted container. Firefox, which does
// not expose ancestorOrigins, verifies the top window through an origin-pinned
// nonce exchange. This exchange never includes a login key, token or profile.
export function verifyPortalContainer(): Promise<boolean> {
  if (window.self === window.top) return Promise.resolve(true);
  const ancestors = window.location.ancestorOrigins;
  if (ancestors?.length) return Promise.resolve(trustedPortalAncestors(Array.from(ancestors)));
  return new Promise((resolve) => {
    const nonce = crypto.randomUUID();
    const finish = (allowed: boolean) => {
      clearTimeout(timer);
      window.removeEventListener('message', receive);
      resolve(allowed);
    };
    const receive = (event: MessageEvent) => {
      if (
        event.origin === PORTAL_ORIGIN &&
        event.source === window.top &&
        event.data?.type === 'hcl-portal:parent-verified' &&
        event.data.nonce === nonce
      )
        finish(true);
    };
    const timer = setTimeout(() => finish(false), 8000);
    window.addEventListener('message', receive);
    window.top?.postMessage({ type: 'hcl-portal:parent-check', nonce }, PORTAL_ORIGIN);
  });
}
