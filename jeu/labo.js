/* Le labo : le simulateur complet, ouvert par-dessus le jeu dans un cadre isolé.
   Le cadre n'a pas droit au stockage du navigateur : ses projets et ses réglages sont gardés ici. */
window.TopoLabo = J => {
  'use strict';
  const CLE = 'topolab-labo', BASE = 'topolab-labo', MARQUE = 'topolab-jeu:';
  let boite = null, cadre = null, pret = false, attend = null, foc = null, garde = 0;
  const lis = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } };
  const pose = (k, v) => { try { const d = lis(); if (v == null) delete d[k]; else d[k] = v; localStorage.setItem(CLE, JSON.stringify(d)); } catch { } };
  const sombre = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  /* les projets : IndexedDB, ou la mémoire si le navigateur refuse */
  const memoire = new Map(); let base = null;
  const ouvreBase = () => base || (base = new Promise((ok, non) => { const q = indexedDB.open(BASE, 1); q.onupgradeneeded = () => q.result.createObjectStore('projets', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => non(q.error); q.onblocked = () => non(new Error('occupé')); }).catch(() => null));
  const kv = async (op, arg) => {
    const b = await ouvreBase();
    if (!b) { if (op === 'get') return memoire.get(arg); if (op === 'put') return void memoire.set(arg.id, arg); if (op === 'delete') return void memoire.delete(arg); return [...memoire.values()]; }
    return new Promise((ok, non) => { const tx = b.transaction('projets', op === 'get' || op === 'list' ? 'readonly' : 'readwrite'), s = tx.objectStore('projets'), q = op === 'get' ? s.get(arg) : op === 'put' ? s.put(arg) : op === 'delete' ? s.delete(arg) : s.getAll(); tx.oncomplete = () => ok(op === 'put' || op === 'delete' ? undefined : q.result); tx.onabort = tx.onerror = () => non(tx.error || new Error('stockage refusé')); });
  };
  const envoie = m => cadre && cadre.contentWindow && cadre.contentWindow.postMessage({ topolab: 1, ...m }, '*');
  const donne = () => { if (pret && attend) { envoie({ type: 'ouvrir', projet: attend }); attend = null; } };
  addEventListener('message', async e => {
    if (!cadre || e.source !== cadre.contentWindow || !e.data || e.data.topolab !== 1) return;
    const m = e.data;
    if (m.type === 'pret') { pret = true; clearTimeout(garde); boite.classList.add('pret'); donne(); cadre.focus(); }
    else if (m.type === 'ls' && typeof m.k === 'string' && m.k.startsWith('trame')) pose(m.k, m.v == null ? null : String(m.v).slice(0, 20000));
    else if (m.type === 'kv' && ['get', 'put', 'delete', 'list'].includes(m.op)) {
      const src = e.source; let r; try { if (m.op === 'put' && (!m.arg || typeof m.arg.id !== 'string' || typeof m.arg.data !== 'string' || m.arg.data.length > 5e6)) throw new Error('projet refusé'); r = { val: await kv(m.op, m.arg) }; } catch (x) { r = { err: x && x.message || 'stockage refusé' }; }
      src.postMessage({ topolab: 1, type: 'rep', n: m.n, ...r }, '*');
    }
  });
  const ferme = () => { if (!boite || boite.hidden) return false; boite.hidden = true; window.__pause = false; removeEventListener('keydown', touche, true); if (foc && foc.isConnected) foc.focus({ preventScroll: true }); J.ferme && J.ferme(); return true; };
  const touche = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); ferme(); } };
  const monte = () => {
    pret = false; boite.classList.remove('pret', 'non');
    const d = lis(); if (!d['trame.theme']) d['trame.theme'] = sombre() ? 'dark' : 'light'; d['trame.storageInfo'] = 'ok';
    cadre && cadre.remove(); cadre = document.createElement('iframe');
    cadre.title = 'Simulateur réseau'; cadre.name = MARQUE + JSON.stringify(d); cadre.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox'); cadre.setAttribute('allow', 'clipboard-write'); cadre.src = 'simulateur.html'; boite.append(cadre);
    clearTimeout(garde); garde = setTimeout(() => pret || boite.classList.add('non'), 15000);
  };
  return {
    /* texte : un projet à ouvrir, ou rien pour retrouver le labo comme on l'a laissé */
    ouvre(texte) {
      foc = document.activeElement; attend = texte || null;
      if (!boite) {
        boite = document.createElement('div'); boite.id = 'labo'; boite.setAttribute('role', 'dialog'); boite.setAttribute('aria-modal', 'true'); boite.setAttribute('aria-label', 'Le labo');
        boite.innerHTML = `<style>#labo{position:fixed;inset:0;z-index:16;background:var(--bg);display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr)}#labo[hidden]{display:none}#labo header{display:flex;align-items:center;gap:10px;padding:6px 12px;padding-top:calc(6px + env(safe-area-inset-top,0px));background:var(--sky)}#labo header button{background:none;padding:8px;min-width:44px;min-height:44px;display:grid;place-items:center}#labo h1{flex:1;font-size:19px;margin:0}#labo iframe{border:0;width:100%;height:100%;grid-area:2/1;background:var(--bg);opacity:0}#labo.pret iframe{opacity:1}@media(min-width:1800px) and (min-height:800px){#labo iframe{--k:1.25;width:calc(100%/var(--k));height:calc(100%/var(--k));transform:scale(var(--k));transform-origin:0 0}#labo{overflow:hidden}#labo h1{font-size:calc(22px*var(--e,1))}}@media(min-width:3000px) and (min-height:1500px){#labo iframe{--k:1.8}}#labo .att{grid-area:2/1;place-self:center;text-align:center;padding:20px;max-width:34ch}#labo.pret .att,#labo:not(.non) .rate,#labo.non .vient{display:none}@media(max-height:480px){#labo header{padding-block:0}}</style><header><button type="button" aria-label="Revenir au jeu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1>Le labo</h1></header><div class="att" role="status"><p class="vient">Le simulateur démarre…</p><div class="rate"><p>Le simulateur ne s’est pas ouvert. Vérifie ta connexion et réessaie.</p><button type="button" class="go">Réessayer</button></div></div>`;
        boite.querySelector('header button').onclick = () => { J.tap && J.tap(); ferme(); }; boite.querySelector('.rate button').onclick = monte; document.body.append(boite); monte();
      } else { boite.hidden = false; if (!pret && boite.classList.contains('non')) monte(); donne(); cadre.focus(); }
      window.__pause = true; addEventListener('keydown', touche, true);
    },
    ferme, get ouvert() { return !!boite && !boite.hidden; }, kv
  };
};
