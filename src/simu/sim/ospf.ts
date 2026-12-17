// Ajout TopoLab (monde 3) : OSPF simplifié (une instance par routeur, coût 1 par lien) et tunnels GRE.
// Les voisins et les routes sont calculés à partir de l'état réel du projet, comme le reste du moteur.
import type { Project, Device, Tunnel } from '../model/types';
import { getDevice } from '../model/project';
import { inSubnet, isIp, maskToPrefix, networkOf, wildcardMatch } from './ip';
import { L3If, l3Interfaces, isRouter } from './topology';
import { l2Reach } from './l2';

export interface OspfRoute { network: string; mask: string; prefix: number; nextHop: string; ifc: L3If; cost: number; externe?: boolean }
export interface OspfVoisin { dev: Device; ip: string; ifc: L3If }
interface Noeud { dev: Device; ifs: { i: L3If; area: number; passive: boolean }[]; voisins: OspfVoisin[] }

const memo = new WeakMap<Project, Map<string, Noeud>>();
/** À appeler si un projet a été modifié sur place. */
export function oublieOspf(p: Project) { memo.delete(p); }

/** Adresse de départ d'un tunnel : « tunnel source » accepte une interface ou une adresse. */
export function sourceTunnel(p: Project, d: Device, t: Tunnel): L3If | undefined {
  return l3Interfaces(p, d).find((i) => i.attach.type !== 'tunnel' && i.up && (i.name === t.source || i.ip === t.source));
}
/** L'autre bout d'un tunnel, si les deux côtés se correspondent (sans vérifier le chemin). */
export function boutTunnel(p: Project, d: Device, nom: string): { dev: Device; t: Tunnel; ifc: L3If } | null {
  const t = d.config.tunnels?.find((x) => x.name === nom), src = t && sourceTunnel(p, d, t);
  if (!t || !src || !t.dest) return null;
  for (const o of p.devices) for (const u of o.config.tunnels ?? []) {
    if (o === d || !u.adminUp || u.dest !== src.ip) continue;
    const s = sourceTunnel(p, o, u); if (!s || s.ip !== t.dest) continue;
    const ifc = l3Interfaces(p, o).find((i) => i.name === u.name); if (ifc) return { dev: o, t: u, ifc };
  }
  return null;
}

function reseau(p: Project): Map<string, Noeud> {
  const vu = memo.get(p); if (vu) return vu;
  const N = new Map<string, Noeud>();
  for (const dev of p.devices) {
    const o = dev.config.ospf; if (!o || !isRouter(dev) || dev.poweredOn === false) continue;
    const ifs = l3Interfaces(p, dev).filter((i) => i.up).flatMap((i) => { const n = o.networks.find((n) => wildcardMatch(i.ip, n.network, n.wc)); return n ? [{ i, area: n.area, passive: !!o.passive?.includes(i.name) }] : []; });
    N.set(dev.id, { dev, ifs, voisins: [] });
  }
  for (const n of N.values()) for (const { i, area, passive } of n.ifs) {
    if (passive) continue;
    const cands: L3If[] = i.attach.type === 'tunnel' ? (() => { const b = boutTunnel(p, n.dev, i.name); return b ? [b.ifc] : []; })() : [...l2Reach(p, n.dev, i.attach, i.name).endpoints.values()].map((e) => e.ifc);
    for (const c of cands) {
      const m = N.get(c.dev.id); if (!m || !c.up || !c.ip || c.mask !== i.mask || !inSubnet(c.ip, i.ip, i.mask)) continue;
      const e = m.ifs.find((x) => x.i.name === c.name); if (!e || e.passive || e.area !== area) continue;
      n.voisins.push({ dev: c.dev, ip: c.ip, ifc: i });
    }
  }
  memo.set(p, N);
  return N;
}

export function ospfVoisins(p: Project, d: Device): OspfVoisin[] { return reseau(p).get(d.id)?.voisins ?? []; }

export function ospfRoutes(p: Project, d: Device): OspfRoute[] {
  if (!d.config.ospf) return [];
  const N = reseau(p), moi = N.get(d.id); if (!moi) return [];
  // plus courts chemins : on garde, pour chaque routeur atteint, le premier saut
  const dist = new Map<string, { c: number; via: OspfVoisin | null }>([[d.id, { c: 0, via: null }]]), file = [d.id];
  while (file.length) {
    file.sort((a, b) => dist.get(a)!.c - dist.get(b)!.c);
    const id = file.shift()!, e = dist.get(id)!;
    for (const v of N.get(id)!.voisins) { const c = e.c + 1, k = dist.get(v.dev.id); if (k && k.c <= c) continue; dist.set(v.dev.id, { c, via: e.via ?? v }); if (!file.includes(v.dev.id)) file.push(v.dev.id); }
  }
  const direct = new Set(l3Interfaces(p, d).filter((i) => i.up).map((i) => networkOf(i.ip, i.mask) + i.mask)), best = new Map<string, OspfRoute>();
  const note = (network: string, mask: string, cost: number, via: OspfVoisin, externe = false) => { const k = network + mask, b = best.get(k); if (direct.has(k) || (b && b.cost <= cost)) return; best.set(k, { network, mask, prefix: maskToPrefix(mask) ?? 0, nextHop: via.ip, ifc: via.ifc, cost, externe }); };
  for (const [id, e] of dist) {
    if (!e.via) continue; const n = N.get(id)!;
    for (const { i } of n.ifs) note(networkOf(i.ip, i.mask), i.mask, e.c + 1, e.via);
    if (n.dev.config.ospf!.defaut && n.dev.config.routes?.some((r) => r.mask === '0.0.0.0' && (r.exitIf || isIp(r.nextHop)))) note('0.0.0.0', '0.0.0.0', e.c, e.via, true);
  }
  return [...best.values()];
}
export const ospfId = (p: Project, d: Device) => d.config.ospf?.routerId || l3Interfaces(p, d).filter((i) => i.up).map((i) => i.ip).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1) || '0.0.0.0';
export { getDevice };
