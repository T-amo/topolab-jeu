// Ce que TopoLab prend dans le simulateur Trame : le moteur et les terminaux, sans l'interface.
export { createShell } from './cli/index';
export * from './sim/engine';
export * from './sim/ospf';
export * from './model/project';
export { createRuntime } from './sim/runtime';
export { l3Interfaces, portState, portUp, isRouter, isSwitch, isHost, osOf } from './sim/topology';
export { dhcpRenew, dhcpRelease } from './sim/dhcp';
export { createDevice, uid } from './devices/factory';
export * as ip from './sim/ip';
export { l2Reach } from './sim/l2';
import { tokenize, parse } from './cli/framework';
export { tokenize, parse };
import type { Node } from './cli/framework';
/** Ce qu'on peut écrire après une ligne déjà commencée : sert aux boutons de commandes du jeu. */
export function suite(sh: any, ligne: string): { mots: { kw?: string; nom?: string; aide: string; test?: (t: string) => boolean; reste?: boolean }[]; fini: boolean } | null {
  if (!sh.tree) return null;
  sh.load();
  let L: Node[] = sh.tree(sh.mode), n: Node | null = null;
  for (const { t } of tokenize(ligne)) {
    const b = t.toLowerCase(), K = L.filter((x) => x.kw), P = L.filter((x) => x.param?.test(t));
    const m = K.find((x) => x.kw!.toLowerCase() === b) ?? (K.filter((x) => x.kw!.toLowerCase().startsWith(b)).length === 1 ? K.find((x) => x.kw!.toLowerCase().startsWith(b)) : undefined) ?? P[0];
    if (!m) return { mots: [], fini: false };
    n = m; if (m.param?.rest) { L = []; break; } L = m.children ?? [];
  }
  return { mots: L.map((x) => ({ kw: x.kw, nom: x.param?.name, aide: x.help, test: x.param?.test, reste: x.param?.rest })), fini: !!n?.run };
}
