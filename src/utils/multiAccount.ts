export interface FcoAccountItem {
  u: string;
  p: string;
  on: boolean;
}

export function normalizeAccountUsername(username: string): string {
  return String(username || '').trim();
}

export function maskPassword(password: string): string {
  const len = String(password || '').length;
  if (len === 0) return '';
  return '•'.repeat(Math.min(10, Math.max(4, len)));
}

export function parseAccountsBulk(rawText: string): FcoAccountItem[] {
  const lines = String(rawText || '').split(/\r?\n/);
  const byKey = new Map<string, FcoAccountItem>();
  const order: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    let u = '';
    let p = '';
    const sepOrder = ['|', '\t', ':', ';'];
    let matched = false;
    for (const sep of sepOrder) {
      const idx = line.indexOf(sep);
      if (idx > 0) {
        u = line.slice(0, idx).trim();
        p = line.slice(idx + 1).trim();
        matched = true;
        break;
      }
    }
    if (!matched) {
      const m = /^(\S+)\s+(.+)$/.exec(line);
      if (m) {
        u = m[1].trim();
        p = m[2].trim();
      }
    }

    if (!u || !p) continue;
    const key = u.toLowerCase();
    if (!byKey.has(key)) order.push(key);
    byKey.set(key, { u, p, on: true });
  }

  return order.map((k) => byKey.get(k)!);
}

export function mergeAccountLists(
  existing: FcoAccountItem[],
  incoming: FcoAccountItem[],
): FcoAccountItem[] {
  const byKey = new Map<string, FcoAccountItem>();
  const order: string[] = [];

  for (const acc of existing) {
    const u = normalizeAccountUsername(acc.u);
    const p = String(acc.p || '');
    if (!u || !p) continue;
    const key = u.toLowerCase();
    if (!byKey.has(key)) order.push(key);
    byKey.set(key, { u, p, on: acc.on !== false });
  }

  for (const acc of incoming) {
    const u = normalizeAccountUsername(acc.u);
    const p = String(acc.p || '');
    if (!u || !p) continue;
    const key = u.toLowerCase();
    if (!byKey.has(key)) order.push(key);
    byKey.set(key, { u, p, on: acc.on !== false });
  }

  return order.map((k) => byKey.get(k)!);
}

export function formatAccountsForExport(accounts: FcoAccountItem[]): string {
  return accounts
    .filter((a) => a.u && a.p)
    .map((a) => `${a.u}|${a.p}`)
    .join('\n');
}
