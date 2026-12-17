// Le simulateur ouvert DANS le jeu : son cadre est isolé et n'a pas droit au stockage du navigateur.
// C'est donc le jeu (jeu/labo.js) qui garde les projets ; on se parle par messages.
import type { KV, StoredProject } from './store';

const MARQUE = 'topolab-jeu:';
export const dansLeJeu = typeof window !== 'undefined' && window.parent !== window && window.name.startsWith(MARQUE);
const envoie = (m: object) => window.parent.postMessage({ topolab: 1, ...m }, '*');

export class PontKV implements KV {
  private n = 0;
  private attente = new Map<number, { ok: (v: any) => void; non: (e: Error) => void }>();
  constructor() {
    window.addEventListener('message', (e) => {
      if (e.source !== window.parent || !e.data || e.data.topolab !== 1 || e.data.type !== 'rep') return;
      const a = this.attente.get(e.data.n); if (!a) return;
      this.attente.delete(e.data.n);
      if (e.data.err) a.non(new Error(String(e.data.err))); else a.ok(e.data.val);
    });
  }
  private demande<T>(op: string, arg?: unknown): Promise<T> {
    return new Promise((ok, non) => {
      const n = ++this.n; this.attente.set(n, { ok, non }); envoie({ type: 'kv', n, op, arg });
      setTimeout(() => { if (this.attente.delete(n)) non(new Error('Le jeu ne répond pas')); }, 8000);
    });
  }
  get(id: string) { return this.demande<StoredProject | undefined>('get', id); }
  async put(r: StoredProject) { await this.demande('put', r); }
  async delete(id: string) { await this.demande('delete', id); }
  list() { return this.demande<StoredProject[]>('list'); }
}

/** Le jeu peut envoyer un réseau à ouvrir (mission ou garde en cours). */
export function ecouteJeu(ouvre: (texte: string) => void, theme: (t: 'light' | 'dark') => void): () => void {
  const f = (e: MessageEvent) => {
    if (e.source !== window.parent || !e.data || e.data.topolab !== 1) return;
    if (e.data.type === 'ouvrir' && typeof e.data.projet === 'string') ouvre(e.data.projet);
    if (e.data.type === 'theme' && (e.data.theme === 'light' || e.data.theme === 'dark')) theme(e.data.theme);
  };
  window.addEventListener('message', f); envoie({ type: 'pret' });
  return () => window.removeEventListener('message', f);
}
