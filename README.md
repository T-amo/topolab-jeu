# TopoLab, la boîte réseau

**Jouer : https://t-amo.github.io/topolab-jeu/**

![La ville de TopoLab](jeu/apercu.jpg)

Un jeu de gestion en français, dans le navigateur : tu diriges une petite entreprise informatique et tu apprends le réseau en dépannant des clients. Sur ordinateur et sur téléphone.

## Les trois mondes

| Monde | Ce qu'on y apprend |
| --- | --- |
| **La ville** (14 missions) | câblage, adresses IP, DHCP, DNS, VLAN, pare-feu |
| **Strasbourg en hiver** (8 missions) | monter et héberger des serveurs, zone isolée, boucles et STP, sauvegardes, répartition de charge |
| **Le train de nuit** (14 missions) | ligne de commande, routes, sous-réseaux, trunk, ACL, OSPF, VPN, NAT, puis des gardes de nuit sans fin |

Chaque notion nouvelle commence par une mini-leçon d'une minute : quelques dessins animés, puis un petit essai sans note. Les dépannages racontent de vraies pannes, parfois à plusieurs causes, et le bouton « Diagnostic » les cherche étage par étage, comme le modèle OSI.

En plus : six petits cours animés, et le simulateur TopoLab complet en mode libre (onglet Cours, « Le labo »).

Le réseau est vraiment calculé : une solution différente de celle prévue marche si elle est juste.

## Lancer le jeu

Le dossier `jeu/` contient le jeu prêt à servir, sans rien à installer. Il faut juste un petit serveur local :

```bash
cd jeu
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Mode créateur

Pour essayer le jeu sans tout rejouer, ajouter `#demo` à l'adresse, ou toucher cinq fois « TopoLab, version » dans l'onglet Entreprise. Deux boutons apparaissent :

- **Avancer** joue la suite tout seul, pour regarder.
- **Sauter** passe une mission, finit un monde, change de monde ou ajoute 10 000 €.

Les joueurs ne les voient pas sur le site. En local, ils s'affichent d'office.

## Mise en ligne

Chaque envoi sur `main` qui touche à `jeu/` met le site à jour tout seul (`.github/workflows/pages.yml`).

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
| Mini-leçons | `jeu/lecons.js` | `node tests/71-lecons.js` |
| Histoires de pannes, diagnostic OSI | `jeu/pannes.js` | `node tests/72-pannes.js` |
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
