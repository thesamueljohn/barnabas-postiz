import { parse } from 'tldts';

export function getCookieUrlFromDomain(domain: string) {
  // Treat hosting suffixes such as up.railway.app as public suffixes (browsers do), so the cookie is set
  // for this host instead of a parent domain the browser would refuse.
  const url = parse(domain, { allowPrivateDomains: true });
  return url.domain! ? '.' + url.domain! : url.hostname!;
}
