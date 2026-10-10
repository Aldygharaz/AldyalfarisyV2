const KEY = 'sokara_demo_status';

const isLocalHost = () =>
  typeof window !== 'undefined' &&
  (['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname) ||
    window.location.hostname.endsWith('.localhost'));

export async function checkDemos(urls: string[]): Promise<Record<string, boolean>> {
  if (typeof window === 'undefined') return {};
  if (isLocalHost()) {
    return Object.fromEntries(urls.map((u) => [u, true]));
  }
  try {
    const cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (cached && Date.now() - cached.t < 10 * 60 * 1000) {
      return cached.r;
    }
  } catch {
    // sessionStorage might be restricted
  }

  const ping = (u: string) => {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 5000);
    return fetch(u, { mode: 'no-cors', cache: 'no-store', signal: c.signal })
      .then(() => true)
      .catch(() => false)
      .finally(() => clearTimeout(t));
  };

  const res = await Promise.all(urls.map(ping));
  const r = Object.fromEntries(urls.map((u, i) => [u, res[i]]));
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), r }));
  } catch {
    // ignore storage error
  }
  return r;
}
