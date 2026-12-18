# TopoLab, la boîte réseau

Un jeu de gestion en français, dans le navigateur : tu diriges une petite entreprise informatique et tu apprends le réseau en dépannant des clients. Sur ordinateur et sur téléphone.

## Les trois mondes

| Monde | Ce qu'on y apprend |
| --- | --- |
| **La ville** (14 missions) | câblage, adresses IP, DHCP, DNS, VLAN, pare-feu |
| **Strasbourg en hiver** (8 missions) | monter et héberger des serveurs, zone isolée, boucles et STP, sauvegardes, répartition de charge |
| **Le train de nuit** (14 missions) | ligne de commande, routes, sous-réseaux, trunk, ACL, OSPF, VPN, NAT, puis des gardes de nuit sans fin |

En plus : six petits cours animés, et le simulateur TopoLab complet en mode libre (onglet Cours, « Le labo »).

Le réseau est vraiment calculé : une solution différente de celle prévue marche si elle est juste.

## Lancer le jeu

Le dossier `jeu/` contient le jeu prêt à servir, sans rien à installer. Il faut juste un petit serveur local :

```bash
cd jeu
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

Le bouton « Avancer » et les raccourcis « Monde 2 » et « Monde 3 » servent aux essais. Ils se retirent dans Entreprise, Options.

## Modifier le jeu

```bash
npm install
npm run build
```

| À modifier | Fichier | Après |
| --- | --- | --- |
| Monde 1, écrans, argent | `jeu/index.html` | rien à faire |
| Monde 2 | `jeu/monde2.js` | rien à faire |
| Monde 3, gardes, labo | `jeu/monde3.js`, `jeu/garde.js`, `jeu/labo.js` | rien à faire |
| Décors 3D | `src/g3.js`, `src/hiver.js`, `src/train.js` | `npm run build` |
| Petits cours | `src/cours.js` | `npm run build` |
| Simulateur | `src/simu/` | `npm run build` |

Ne pas modifier à la main `jeu/g3.js`, `jeu/cours.js`, `jeu/simu.js` ni `jeu/simulateur.html` : ils sont fabriqués par `npm run build`.

`src/simu/` est une copie du simulateur [Trame-v9-projet](https://github.com/mehmetcontay/Trame-v9-projet), complétée pour le jeu (OSPF, tunnels, NAT, routes de secours).

## Tests

Les essais pilotent un vrai Chrome avec Playwright :

```bash
npm install --no-save playwright
npx playwright install chromium
node tests/20-non-regression.js
```

Chaque fichier de `tests/` se lance seul. Les parties complètes sont `03-parcours.js`, `52-monde2-parcours.js` et `64-monde3-parcours.js` (ajouter `pc` ou `tel`).

## Bibliothèques

three.js, React, Lucide et canvas-confetti, sous leurs licences respectives.
