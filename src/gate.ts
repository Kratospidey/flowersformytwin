import data from './gate-data.json';
export type Entry = { q2: string; ph: string; sign: string; v: 'l' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 's' | 'k' | 't' | 'u' | 'v' | 'w' | 'x' | 'y'; mode: 'exact' | 'contains'; ans: string[] };
export const norm = (a: string) => a.trim().toLowerCase().replace(/[^a-z]/g, '');
const enc = new TextEncoder();
export async function unlock(name: string): Promise<Entry | null> {
  const n = norm(name);
  if (!n) return null;
  try {
    const kb = await crypto.subtle.digest('SHA-256', enc.encode('fl|' + n));
    const key = await crypto.subtle.importKey('raw', kb, 'AES-GCM', false, ['decrypt']);
    for (const b of data as string[]) {
      const raw = Uint8Array.from(atob(b), (ch) => ch.charCodeAt(0));
      try {
        const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, key, raw.slice(12));
        return JSON.parse(new TextDecoder().decode(pt));
      } catch { /* next */ }
    }
  } catch { /* ignore */ }
  return null;
}
export function isRight(e: Entry, a: string): boolean {
  if (e.mode === 'exact') return e.ans.includes(norm(a));
  return e.ans.some((w) => a.trim().toLowerCase().includes(w));
}

