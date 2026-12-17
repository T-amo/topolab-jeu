/* Les petits cours de TopoLab. Source remise en forme depuis la version compilée, puis complétée (npm run build). */
window.Cours = (() => {
  const Re = { ip: { titre: "L’adresse IP", sous: "Comment les appareils se retrouvent", ch: [["intro", ["i1", "i2"]], ["anim", ["e1", "e2", "e3"]], ["exemple", ["x1", "x2", "x3"]], ["jeu", ["m1"]], ["question", ["q1"]]] }, dns: { titre: "Le DNS", sous: "L’annuaire d’Internet", ch: [["intro", ["i1", "i2"]], ["anim", ["e1", "e2", "e3"]], ["exemple", ["x1", "x2", "x3"]], ["jeu", ["m1"]], ["question", ["q1"]]] }, vlan: { titre: "Le VLAN", sous: "Une cloison dans le réseau", ch: [["intro", ["i1", "i2"]], ["anim", ["e1", "e2", "e3"]], ["exemple", ["x1", "x2", "x3"]], ["jeu", ["m1"]], ["question", ["q1"]]] } }, Pe = { a: { ip: { p: { i1: { a: 0.25, d: 10.281, c: { caisse: 8.04, impr: 9.4 }, st: [[0, "Salut, moi c’est Inès !"], [5.36, "Ce soir, Nadia ouvre son restaurant."], [7.9, "Sa caisse doit envoyer les commandes à l’imprimante de la cuisine."]] }, i2: { a: 10.911, d: 5.426, c: { q: 1.24, ip: 4.72 }, st: [[0, "Mais comment la caisse va-t-elle trouver l’imprimante ?"], [4.24, "Grâce à l’adresse IP."]] }, e1: { a: 17.087, d: 4.701, c: { rue: 1.4, mais: 3.16, num: 3.96 }, st: [[0, "Imagine que le réseau est une rue."], [2.12, "Chaque appareil y a sa maison, avec un numéro sur la porte."]] }, e2: { a: 22.168, d: 5.003, c: { ad: 1.48 }, st: [[0, "Voici l’adresse de la caisse : 192.168.1.10."]] }, e3: { a: 27.551, d: 9.602, c: { trois: 6.16, der: 8.4 }, st: [[0, "Dans un petit réseau comme celui de Nadia,"], [5.96, "les trois premiers nombres donnent le nom de la rue."], [8.27, "Le dernier, c’est le numéro de la maison."]] }, x1: { a: 37.903, d: 7.272, c: { c10: 2.52, c50: 3.84, part: 6, ok: 7.08 }, st: [[0, "Revenons au restaurant."], [1.78, "La caisse est au numéro 10, l’imprimante au numéro 50."], [5, "C’est la même rue : le ticket arrive tout de suite en cuisine."]] }, x2: { a: 45.555, d: 5.766, c: { dem: 2.36, part2: 4.72, non: 5.32 }, st: [[0, "Maintenant, regarde."], [1.8, "Quelqu’un a mis l’imprimante dans une autre rue."], [4.07, "Le ticket part, et il n’arrive jamais."]] }, x3: { a: 51.701, d: 3.591, c: { porte: 1.48, pass: 3.28 }, st: [[0, "Pour changer de rue, il faut une porte de sortie."], [2.65, "On l’appelle la passerelle."]] }, m1: { a: 57.892, d: 5.642, c: { rue: 3.92, num: 4.44 }, st: [[0, "À toi de jouer !"], [1.45, "Nadia vient d’acheter une deuxième caisse."], [3.5, "Choisis sa rue et son numéro, puis envoie un ticket."]] }, q1: { a: 64.284, d: 3.857, c: {}, st: [[0, "Une petite question."], [1.16, "Dans le réseau de Nadia, quel appareil peut parler directement à la caisse ?"]] }, rue: { a: 68.89, d: 5.187, c: {}, st: [[0, "Dommage ! Ta caisse n’est pas dans la même rue que l’imprimante."], [3.88, "Regarde bien les trois premiers nombres."]] }, pris: { a: 74.678, d: 6.94, c: {}, st: [[0, "Oh oh, ce numéro est déjà pris !"], [4.11, "Deux maisons avec le même numéro, et le facteur est perdu."]] }, gagne: { a: 82.218, d: 6.528, c: {}, st: [[0, "Et voilà, le ticket sort en cuisine !"], [4.37, "La même rue, et un numéro rien qu’à elle."]] }, juste: { a: 89.346, d: 4.238, c: {}, st: [[0, "Exactement ! C’est la même rue, avec un autre numéro."]] }, faux: { a: 94.184, d: 3.825, c: {}, st: [[0, "Pas tout à fait."], [1.43, "Regarde les trois premiers nombres :"], [2.88, "ils doivent être identiques."]] }, fin: { a: 98.609, d: 3.902, c: {}, st: [[0, "Retiens ça : la même rue, des numéros différents,"], [2.45, "et tout le monde se parle. À bientôt !"]] } }, duree: 103.1 }, dns: { p: { i1: { a: 0.25, d: 7.497, c: { midi: 4.24, nom: 6.92 }, st: [[0, "Coucou, c’est Inès !"], [2.74, "À l’Atelier Kléber, il est midi, et toute l’équipe a faim."], [6.04, "L’accueil cherche le site de Nadia."]] }, i2: { a: 8.127, d: 6.526, c: { nom2: 1.56, adr: 4.08, dns: 6.01 }, st: [[0, "Toi, tu retiens facilement ce nom."], [2.16, "Mais les ordinateurs, eux, ne connaissent que des adresses IP."], [4.96, "Il leur faut un annuaire : le DNS."]] }, e1: { a: 15.402, d: 3.327, c: { dem: 1.04, ou: 2.21 }, st: [[0, "D’abord, l’ordinateur demande au DNS :"], [2.21, "où se trouve le site de Nadia ?"]] }, e2: { a: 19.11, d: 4.72, c: { ch: 0.63, li: 2.48, rep: 2.88 }, st: [[0, "Le DNS cherche dans son annuaire, trouve la bonne ligne,"], [2.79, "et répond avec l’adresse IP du site."]] }, e3: { a: 24.21, d: 5.272, c: { va: 1.18, menu: 2.64 }, st: [[0, "L’ordinateur n’a plus qu’à aller à cette adresse,"], [2.36, "et le menu s’affiche."], [3.92, "Tout ça en une fraction de seconde !"]] }, x1: { a: 30.882, d: 5.52, c: { pan: 1.96, co: 4.76 }, st: [[0, "Un autre jour, c’est la panique."], [1.96, "Plus aucun site ne s’ouvre !"], [4.28, "Pourtant, la connexion fonctionne."]] }, x2: { a: 36.782, d: 6.964, c: { dem: 2.28, pers: 6.36 }, st: [[0, "Le coupable ? L’ordinateur demande son chemin à un DNS qui n’existe plus."], [5.21, "Il pose sa question, et personne ne répond."]] }, x3: { a: 44.125, d: 3.184, c: { bon: 1.29, rev: 2.96 }, st: [[0, "On lui donne l’adresse d’un DNS qui marche,"], [2.3, "et tous les sites reviennent."]] }, m1: { a: 48.909, d: 4.701, c: { dem: 2.76, ann: 4.44 }, st: [[0, "Maintenant, c’est toi le DNS !"], [2.44, "Une question arrive."], [3.56, "Trouve la bonne ligne dans l’annuaire."]] }, q1: { a: 54.36, d: 6.293, c: {}, st: [[0, "Une petite question."], [1.67, "La connexion marche, mais aucun site ne s’ouvre quand tu tapes son nom."], [5.32, "Que vérifies-tu en premier ?"]] }, encore: { a: 61.404, d: 1.768, c: {}, st: [[0, "Bien joué ! En voilà une autre."]] }, rate: { a: 63.771, d: 3.732, c: {}, st: [[0, "Aïe, ce n’est pas la bonne adresse !"], [2.46, "Regarde encore le nom du site."]] }, gagne: { a: 68.103, d: 1.992, c: {}, st: [[0, "Parfait ! Tu ferais un très bon DNS."]] }, juste: { a: 70.695, d: 3.284, c: {}, st: [[0, "Oui ! La route est bonne, c’est l’annuaire qui ne répond pas."]] }, faux: { a: 74.58, d: 5.094, c: {}, st: [[0, "Pas cette fois."], [1.5, "La connexion marche, donc le câble est bon."], [3.76, "Il manque quelqu’un pour traduire le nom."]] }, fin: { a: 80.274, d: 4.872, c: {}, st: [[0, "Retiens ça : le DNS, c’est l’annuaire qui transforme un nom en adresse IP. À bientôt !"]] } }, duree: 85.7 }, vlan: { p: { i1: { a: 0.25, d: 7.135, c: { arch: 4.88, vis: 5.6, sw: 6.96 }, st: [[0, "Salut, c’est encore Inès !"], [3.66, "À l’Atelier Kléber, les architectes et leurs visiteurs sont branchés sur le même switch."]] }, i2: { a: 7.765, d: 6.163, c: { cur: 4.52, plans: 5.4 }, st: [[0, "C’est pratique, mais c’est dangereux !"], [3.77, "Un visiteur un peu curieux peut tomber sur les plans confidentiels."]] }, e1: { a: 14.678, d: 3.818, c: { clo: 2.75 }, st: [[0, "La solution, c’est le VLAN."], [1.81, "Imagine qu’on pose une cloison au milieu du switch."]] }, e2: { a: 18.876, d: 5.199, c: { v10: 0.97, v20: 3.73 }, st: [[0, "D’un côté, le VLAN 10, pour l’équipe."], [2.9, "De l’autre, le VLAN 20, pour les visiteurs."]] }, e3: { a: 24.455, d: 4.496, c: { boi: 0.81, deux: 3.6 }, st: [[0, "C’est toujours le même boîtier, avec les mêmes câbles."], [2.31, "Mais maintenant, ce sont deux réseaux bien séparés."]] }, x1: { a: 29.701, d: 8.88, c: { dem: 4.2, ok: 8.96 }, st: [[0, "Regarde. L’accueil demande un plan au serveur de fichiers."], [6.6, "Ils sont tous les deux dans le VLAN 10,"], [8.52, "alors ça passe."]] }, x2: { a: 38.96, d: 5.44, c: { ess: 1.5, cogne: 4.72 }, st: [[0, "Le visiteur essaie à son tour."], [2.52, "Lui, il est dans le VLAN 20."], [4.08, "Son message se cogne à la cloison."]] }, x3: { a: 44.78, d: 5.926, c: { rou: 3.28, tra: 5.56 }, st: [[0, "Et si on veut laisser passer quelque chose ?"], [2.61, "Il faut un routeur."], [4.04, "C’est lui qui décide qui a le droit de traverser."]] }, m1: { a: 52.507, d: 3.964, c: { app: 1.92 }, st: [[0, "C’est ton tour !"], [1.39, "Touche chaque appareil pour choisir son VLAN,"], [3.4, "puis lance le test."]] }, q1: { a: 57.22, d: 6.325, c: {}, st: [[0, "Une question pour finir."], [1.65, "Le comptable ne voit plus les fichiers,"], [3.2, "alors que son câble est bien branché."], [5.24, "D’où vient sûrement le problème ?"]] }, rate: { a: 64.295, d: 4.074, c: {}, st: [[0, "Pas encore. L’équipe et ses fichiers vont ensemble,"], [2.98, "et les visiteurs restent entre eux."]] }, gagne: { a: 68.969, d: 3.84, c: {}, st: [[0, "Impeccable ! L’équipe travaille tranquille,"], [2.83, "et les plans sont à l’abri."]] }, juste: { a: 73.409, d: 3.286, c: {}, st: [[0, "Bien vu ! Le câble est bon, mais il est du mauvais côté de la cloison."]] }, faux: { a: 77.295, d: 5.154, c: {}, st: [[0, "Pas tout à fait."], [1.4, "Le câble est bon."], [2.84, "Demande-toi plutôt de quel côté de la cloison il est branché."]] }, fin: { a: 83.049, d: 3.672, c: {}, st: [[0, "Retiens ça : un VLAN, c’est une cloison invisible dans le switch. À bientôt !"]] } }, duree: 87.3 } }, b: { ip: { p: { i1: { a: 0.25, d: 8.593, c: { caisse: 5.64, impr: 7.44 }, st: [[0, "Salut, moi c’est Inès !"], [2.39, "Ce soir, Nadia ouvre son restaurant."], [5.48, "Sa caisse doit envoyer les commandes à l’imprimante de la cuisine."]] }, i2: { a: 9.223, d: 4.447, c: { q: 0.32, ip: 3.6 }, st: [[0, "Mais comment la caisse va-t-elle trouver l’imprimante ?"], [3.16, "Grâce à l’adresse IP."]] }, e1: { a: 14.42, d: 5.549, c: { rue: 1.88, mais: 3.72, num: 4.56 }, st: [[0, "Imagine que le réseau est une rue."], [2.54, "Chaque appareil y a sa maison, avec un numéro sur la porte."]] }, e2: { a: 20.349, d: 6.319, c: { ad: 2.12 }, st: [[0, "Voici l’adresse de la caisse : 192.168.1.10."]] }, e3: { a: 27.048, d: 7.996, c: { trois: 2.84, der: 6.04 }, st: [[0, "Dans un petit réseau comme celui de Nadia,"], [2.56, "les trois premiers nombres donnent le nom de la rue."], [5.91, "Le dernier, c’est le numéro de la maison."]] }, x1: { a: 35.794, d: 9.221, c: { c10: 2.8, c50: 4.6, part: 7.24, ok: 8.72 }, st: [[0, "Revenons au restaurant."], [2.01, "La caisse est au numéro 10, l’imprimante au numéro 50."], [5.96, "C’est la même rue : le ticket arrive tout de suite en cuisine."]] }, x2: { a: 45.395, d: 5.877, c: { dem: 2.24, part2: 4.52, non: 5.32 }, st: [[0, "Maintenant, regarde."], [1.64, "Quelqu’un a mis l’imprimante dans une autre rue."], [3.91, "Le ticket part, et il n’arrive jamais."]] }, x3: { a: 51.652, d: 4.357, c: { porte: 2.24, pass: 3.92 }, st: [[0, "Pour changer de rue, il faut une porte de sortie."], [3.32, "On l’appelle la passerelle."]] }, m1: { a: 58.61, d: 7.72, c: { rue: 5.4, num: 6.04 }, st: [[0, "À toi de jouer !"], [1.96, "Nadia vient d’acheter une deuxième caisse."], [4.76, "Choisis sa rue et son numéro, puis envoie un ticket."]] }, q1: { a: 67.079, d: 5.202, c: {}, st: [[0, "Une petite question."], [1.48, "Dans le réseau de Nadia, quel appareil peut parler directement à la caisse ?"]] }, rue: { a: 73.032, d: 6.433, c: {}, st: [[0, "Dommage ! Ta caisse n’est pas dans la même rue que l’imprimante."], [4.72, "Regarde bien les trois premiers nombres."]] }, pris: { a: 80.065, d: 6.133, c: {}, st: [[0, "Oh oh, ce numéro est déjà pris !"], [2.96, "Deux maisons avec le même numéro, et le facteur est perdu."]] }, gagne: { a: 86.798, d: 4.829, c: {}, st: [[0, "Et voilà, le ticket sort en cuisine !"], [2.64, "La même rue, et un numéro rien qu’à elle."]] }, juste: { a: 92.227, d: 3.213, c: {}, st: [[0, "Exactement ! C’est la même rue, avec un autre numéro."]] }, faux: { a: 96.04, d: 5.054, c: {}, st: [[0, "Pas tout à fait."], [1.41, "Regarde les trois premiers nombres :"], [3.4, "ils doivent être identiques."]] }, fin: { a: 101.694, d: 5.016, c: {}, st: [[0, "Retiens ça : la même rue, des numéros différents,"], [3.16, "et tout le monde se parle. À bientôt !"]] } }, duree: 107.3 }, dns: { p: { i1: { a: 0.25, d: 6.919, c: { midi: 3.16, nom: 6.28 }, st: [[0, "Coucou, c’est Inès !"], [1.65, "À l’Atelier Kléber, il est midi, et toute l’équipe a faim."], [5.32, "L’accueil cherche le site de Nadia."]] }, i2: { a: 7.549, d: 9.055, c: { nom2: 1.8, adr: 5.64, dns: 8.18 }, st: [[0, "Toi, tu retiens facilement ce nom."], [2.12, "Mais les ordinateurs, eux, ne connaissent que des adresses IP."], [6.66, "Il leur faut un annuaire : le DNS."]] }, e1: { a: 17.354, d: 3.989, c: { dem: 1.48, ou: 2.75 }, st: [[0, "D’abord, l’ordinateur demande au DNS :"], [2.75, "où se trouve le site de Nadia ?"]] }, e2: { a: 21.723, d: 5.695, c: { ch: 1, li: 3.24, rep: 3.88 }, st: [[0, "Le DNS cherche dans son annuaire, trouve la bonne ligne,"], [3.73, "et répond avec l’adresse IP du site."]] }, e3: { a: 27.798, d: 5.338, c: { va: 1.48, menu: 2.84 }, st: [[0, "L’ordinateur n’a plus qu’à aller à cette adresse,"], [2.57, "et le menu s’affiche."], [3.93, "Tout ça en une fraction de seconde !"]] }, x1: { a: 34.536, d: 5.951, c: { pan: 2.44, co: 5 }, st: [[0, "Un autre jour, c’est la panique."], [2.44, "Plus aucun site ne s’ouvre !"], [4.24, "Pourtant, la connexion fonctionne."]] }, x2: { a: 40.867, d: 7.128, c: { dem: 1.84, pers: 6.32 }, st: [[0, "Le coupable ? L’ordinateur demande son chemin à un DNS qui n’existe plus."], [4.9, "Il pose sa question, et personne ne répond."]] }, x3: { a: 48.375, d: 3.713, c: { bon: 1.66, rev: 3.44 }, st: [[0, "On lui donne l’adresse d’un DNS qui marche,"], [2.68, "et tous les sites reviennent."]] }, m1: { a: 53.688, d: 6.358, c: { dem: 3.08, ann: 5.96 }, st: [[0, "Maintenant, c’est toi le DNS !"], [2.72, "Une question arrive."], [4.56, "Trouve la bonne ligne dans l’annuaire."]] }, q1: { a: 60.796, d: 6.791, c: {}, st: [[0, "Une petite question."], [1.59, "La connexion marche, mais aucun site ne s’ouvre quand tu tapes son nom."], [5.56, "Que vérifies-tu en premier ?"]] }, encore: { a: 68.337, d: 1.682, c: {}, st: [[0, "Bien joué ! En voilà une autre."]] }, rate: { a: 70.619, d: 4.105, c: {}, st: [[0, "Aïe, ce n’est pas la bonne adresse !"], [2.44, "Regarde encore le nom du site."]] }, gagne: { a: 75.323, d: 2.356, c: {}, st: [[0, "Parfait ! Tu ferais un très bon DNS."]] }, juste: { a: 78.279, d: 3.342, c: {}, st: [[0, "Oui ! La route est bonne, c’est l’annuaire qui ne répond pas."]] }, faux: { a: 82.221, d: 5.449, c: {}, st: [[0, "Pas cette fois."], [1.36, "La connexion marche, donc le câble est bon."], [3.86, "Il manque quelqu’un pour traduire le nom."]] }, fin: { a: 88.27, d: 5.248, c: {}, st: [[0, "Retiens ça : le DNS, c’est l’annuaire qui transforme un nom en adresse IP. À bientôt !"]] } }, duree: 94.1 }, vlan: { p: { i1: { a: 0.25, d: 7.095, c: { arch: 4.12, vis: 5.04, sw: 6.76 }, st: [[0, "Salut, c’est encore Inès !"], [2.51, "À l’Atelier Kléber, les architectes et leurs visiteurs sont branchés sur le même switch."]] }, i2: { a: 7.725, d: 7.1, c: { cur: 4.36, plans: 6.08 }, st: [[0, "C’est pratique, mais c’est dangereux !"], [3.26, "Un visiteur un peu curieux peut tomber sur les plans confidentiels."]] }, e1: { a: 15.576, d: 4.334, c: { clo: 3.08 }, st: [[0, "La solution, c’est le VLAN."], [1.96, "Imagine qu’on pose une cloison au milieu du switch."]] }, e2: { a: 20.29, d: 4.608, c: { v10: 0.85, v20: 3.22 }, st: [[0, "D’un côté, le VLAN 10, pour l’équipe."], [2.55, "De l’autre, le VLAN 20, pour les visiteurs."]] }, e3: { a: 25.278, d: 6.256, c: { boi: 1.23, deux: 5 }, st: [[0, "C’est toujours le même boîtier, avec les mêmes câbles."], [3.44, "Mais maintenant, ce sont deux réseaux bien séparés."]] }, x1: { a: 32.283, d: 7.093, c: { dem: 1.96, ok: 6.8 }, st: [[0, "Regarde. L’accueil demande un plan au serveur de fichiers."], [4.24, "Ils sont tous les deux dans le VLAN 10,"], [6.4, "alors ça passe."]] }, x2: { a: 39.757, d: 6.033, c: { ess: 0.88, cogne: 5.16 }, st: [[0, "Le visiteur essaie à son tour."], [2.28, "Lui, il est dans le VLAN 20."], [4.36, "Son message se cogne à la cloison."]] }, x3: { a: 46.169, d: 6.759, c: { rou: 3, tra: 6.32 }, st: [[0, "Et si on veut laisser passer quelque chose ?"], [2.48, "Il faut un routeur."], [4.04, "C’est lui qui décide qui a le droit de traverser."]] }, m1: { a: 54.728, d: 4.991, c: { app: 2.28 }, st: [[0, "C’est ton tour !"], [1.8, "Touche chaque appareil pour choisir son VLAN,"], [4.04, "puis lance le test."]] }, q1: { a: 60.469, d: 7.476, c: {}, st: [[0, "Une question pour finir."], [1.86, "Le comptable ne voit plus les fichiers,"], [4.04, "alors que son câble est bien branché."], [6, "D’où vient sûrement le problème ?"]] }, rate: { a: 68.696, d: 4.645, c: {}, st: [[0, "Pas encore. L’équipe et ses fichiers vont ensemble,"], [3.07, "et les visiteurs restent entre eux."]] }, gagne: { a: 73.941, d: 4.101, c: {}, st: [[0, "Impeccable ! L’équipe travaille tranquille,"], [2.94, "et les plans sont à l’abri."]] }, juste: { a: 78.642, d: 4.562, c: {}, st: [[0, "Bien vu ! Le câble est bon, mais il est du mauvais côté de la cloison."]] }, faux: { a: 83.805, d: 5.564, c: {}, st: [[0, "Pas tout à fait."], [1.61, "Le câble est bon."], [2.84, "Demande-toi plutôt de quel côté de la cloison il est branché."]] }, fin: { a: 89.968, d: 4.355, c: {}, st: [[0, "Retiens ça : un VLAN, c’est une cloison invisible dans le switch. À bientôt !"]] } }, duree: 94.9 } } };
  let B = (() => {
    try {
      return localStorage.getItem("topolab-timbre") === "b" ? "b" : "a";
    } catch {
      return "a";
    }
  })();
  const $ = (e) => ({ ...Re[e], p: Pe[B][e].p }), ee = 360, te = 270, p = "#14264a", L = "#ff6a2b", k = "#2a62c4", S = "#ffcb55", R = "#15936d", K = "#d6383f", ne = "#8fd6dc", T = "#5d6a88";
  let o;
  const P = (e, t = 0, s = 1) => Math.max(t, Math.min(s, e)), x = (e, t = 0.6) => 1 - (1 - P(e / t)) ** 3, f = (e, t = 0.5) => {
    const s = P(e / t);
    return s <= 0 ? 0 : 1 + 2.7 * (s - 1) ** 3 + 1.7 * (s - 1) ** 2;
  }, q = (e, t) => {
    const s = P(e / t);
    return s < 0.5 ? 2 * s * s : 1 - (-2 * s + 2) ** 2 / 2;
  }, A = (e, t, s) => e + (t - e) * s, c = (e, t, s, a, i, r) => {
    o.fillStyle = r, o.beginPath(), o.roundRect(e, t, s, a, i), o.fill();
  }, M = (e, t, s, a) => {
    o.fillStyle = a, o.beginPath(), o.arc(e, t, Math.max(0, s), 0, 7), o.fill();
  }, E = (e, t) => {
    o.fillStyle = t, o.beginPath(), e.forEach(([s, a], i) => i ? o.lineTo(s, a) : o.moveTo(s, a)), o.fill();
  }, v = (e, t, s, a = 16, i = p, r = 700, u = "center") => {
    o.font = `${r} ${a}px Gabarito,"Trebuchet MS",sans-serif`, o.textAlign = u, o.textBaseline = "middle", o.fillStyle = i, o.fillText(e, t, s);
  }, b = (e, t, s, a, i = 1) => {
    s <= 1e-3 || i <= 1e-3 || (o.save(), o.translate(e, t), o.scale(s, s), o.globalAlpha *= i, a(), o.restore());
  }, w = (e, t, s, a, i, r = p, u = 5, l) => {
    i <= 0 || (o.strokeStyle = r, o.lineWidth = u, o.lineCap = "round", o.setLineDash(l || []), o.beginPath(), o.moveTo(e, t), o.lineTo(A(e, s, i), A(t, a, i)), o.stroke(), o.setLineDash([]));
  }, y = (e) => {
    o.fillStyle = e, o.fillRect(-900, -600, 2200, 1500);
  }, O = (e, t, s) => {
    o.fillStyle = s, o.fillRect(-900, e, 2200, t);
  }, N = (e, t) => {
    e <= 1e-3 || (o.save(), o.globalAlpha *= Math.min(1, e), t(), o.restore());
  }, X = (e, t, s = 1, a = "#fff") => b(e, t, s, () => {
    c(-17, -12, 34, 24, 3, p), c(-15, -10, 30, 20, 2, a), E([[-15, -10], [15, -10], [0, 3]], S);
  }), I = (e, t, s) => b(e, t, s, () => {
    M(0, 0, 15, R), o.strokeStyle = "#fff", o.lineWidth = 4, o.lineCap = "round", o.beginPath(), o.moveTo(-6, 0), o.lineTo(-1, 5), o.lineTo(7, -5), o.stroke();
  }), V = (e, t, s) => b(e, t, s, () => {
    M(0, 0, 15, K), o.strokeStyle = "#fff", o.lineWidth = 4, o.lineCap = "round", o.beginPath(), o.moveTo(-5, -5), o.lineTo(5, 5), o.moveTo(5, -5), o.lineTo(-5, 5), o.stroke();
  }), U = (e, t, s, a, i, r = "#fff", u = p, l = 16) => b(e, t, f(i), () => {
    c(-s / 2, -18, s, 36, 10, r), v(a, 0, 1, l, u);
  }), ge = (e, t, s, a = k) => b(e, t, s, () => {
    c(-24, -22, 48, 34, 4, p), c(-20, -18, 40, 26, 2, a), E([[-20, 8], [-20, -4], [2, -18], [16, -18]], "#ffffff40"), c(-5, 12, 10, 6, 0, T), c(-14, 17, 28, 4, 2, T);
  }), de = (e, t, s) => b(e, t, s, () => {
    c(-20, -28, 40, 56, 4, p);
    for (let a = 0; a < 3; a++) c(-15, -22 + a * 16, 30, 11, 2, "#4d649a"), M(9, -16.5 + a * 16, 2.4, "#7dffc4");
  }), Ee = (e, t, s, a = S) => b(e, t, s, () => {
    c(-14, -25, 28, 49, 5, p), c(-11, -20, 22, 37, 2, a), E([[-11, 17], [-11, 4], [11, -12], [11, 17]], "#ffffff40");
  }), F = (e, t, s, a, i, r = {}) => b(e, t, s, () => {
    if (c(-30, -40, 60, 44, 3, a), c(14, -40, 16, 44, 3, "#00000018"), E([[-38, -38], [38, -38], [0, -68]], K), E([[0, -68], [38, -38], [16, -38]], "#a92b38"), c(-9, -22, 18, 26, 2, p), i != null && (c(-22, 4, 44, 22, 5, r.p || p), v(i, 0, 15.5, 17, r.p ? "#1d0d02" : "#fff", 800)), r.nom) {
      const u = r.nom.length * 8.6 + 12;
      c(-u / 2, -92, u, 20, 6, "#ffffffe6"), v(r.nom, 0, -81.5, 15);
    }
  }), J = (e, t, s, a = {}) => {
    O(e, a.h || 26, T);
    for (let i = -14; i < 24; i++) c(i * 46 - 8, e + (a.h || 26) / 2 - 2, 24, 4, 1, "#fff");
    if (t) {
      const i = t.length * 8.9 + 18;
      c((a.x || 180) - i / 2, e + (a.h || 26) + 5, i, 24, 5, s), v(t, a.x || 180, e + (a.h || 26) + 17.5, 16, "#fff", 800);
    }
  }, Ve = (e, t, s) => b(e, t, s, () => {
    E([[-34, 4], [34, 4], [42, 32], [-42, 32]], T), E([[-30, -32], [22, -32], [32, 4], [-20, 4]], p), E([[-23, -26], [18, -26], [25, -2], [-16, -2]], ne), c(12, 10, 16, 7, 2, "#fff");
    for (let a = 0; a < 4; a++) for (let i = 0; i < 2; i++) c(-28 + a * 9, 10 + i * 9, 6, 5, 1, "#d3dbe8");
  }), ze = (e, t, s, a = 0) => b(e, t, s, () => {
    c(-20, -34, 40, 26, 2, "#fff"), c(-38, -12, 76, 34, 7, T), c(-38, 10, 76, 14, 5, "#47546f"), c(-22, 12, 44, 8 + a * 26, 2, "#fff"), a > 0.3 && (c(-15, 20, 30, 3, 1, "#b9c4da"), c(-15, 27, 20, 3, 1, "#b9c4da")), M(27, -3, 4, "#7dffc4");
  }), Be = { nadia: [K, "Chez Nadia"], fil: [k, "Fil et Cie"], atelier: [R, "Atelier Kléber"] }, Y = (e, t, s, a) => b(e, t, s, () => {
    if (c(-72, -56, 144, 104, 8, p), c(-65, -49, 130, 90, 3, "#fff"), c(-59, -43, 118, 17, 8, "#e4eaf4"), v(a.nom || "", -50, -34, 11.5, p, 700, "left"), a.curs && c(-49 + o.measureText(a.nom || "").width, -40, 1.6, 11, 0, L), a.page && a.k > 0 && N(a.k, () => {
      const [i, r] = Be[a.page];
      c(-59, -21, 118, 30, 3, i), v(r, 0, -5.5, 15, "#fff", 800), c(-59, 15, 74, 5, 2, "#cfd8e8"), c(-59, 25, 52, 5, 2, "#cfd8e8"), c(26, 15, 33, 16, 4, L);
    }), a.err > 0 && N(a.err, () => {
      c(-59, -21, 118, 56, 4, "#ffe1de"), V(0, -5, 0.8), v("Site introuvable", 0, 22, 12.5, "#a3212c");
    }), a.att) for (let i = 0; i < 3; i++) M(-12 + i * 12, 4, 3.4 + (Math.sin(a.att * 7 - i) > 0.3 ? 1.4 : 0), "#b9c4da");
    c(-11, 48, 22, 10, 0, T), c(-30, 57, 60, 6, 3, T);
  }), se = (e, t, s, a, i = 2, r = 0) => b(e, t, s, () => {
    const u = A(8, 58, a);
    if (c(-A(40, 64, a), -42, A(80, 128, a), 84, 6, K), a < 0.1 ? v("DNS", 4, 0, 22, "#fff", 800) : (c(-u, -36, u, 72, 2, "#fff"), c(0, -36, u, 72, 2, "#f3f5fa"), o.fillStyle = "#c9d2e4", o.fillRect(-1, -36, 2, 72)), a > 0.6) for (let l = 0; l < 5; l++) {
      const d = r && l === i;
      d && c(-55, -31 + l * 13, 110, 12, 3, "#ffd9c7"), c(-50, -27 + l * 13, 38, 4, 2, d ? L : "#b9c4da"), c(12, -27 + l * 13, 38, 4, 2, d ? L : "#b9c4da");
    }
  }), Q = (e, t, s, a, i, r = {}) => b(e, t, s, () => {
    const u = i ? Math.abs(Math.sin(a * 5)) * 1.6 : 0;
    o.translate(0, -u), M(-24, 6, 8, "#5a2b23"), M(24, 6, 8, "#5a2b23"), M(0, -7, 29, "#5a2b23");
    const l = (h, j) => {
      o.save(), o.translate(h * 27, 26), o.rotate(j), c(-7, -4, 14, 34, 7, "#1d4fa8"), M(0, 33, 7.5, "#e9b48c"), o.restore();
    };
    l(-1, 0.35), l(1, r.salut ? -2.5 + Math.sin(a * 9) * 0.28 : i ? -0.9 + Math.sin(a * 2.6) * 0.22 : -0.35), E([[-33, 60], [-27, 22], [-12, 14], [12, 14], [27, 22], [33, 60]], k), E([[-9, 14], [9, 14], [0, 26]], "#fff"), c(-30, 38, 60, 7, 0, S), c(-8, 6, 16, 12, 5, "#d89f76"), M(0, -12, 25, "#e9b48c"), o.fillStyle = "#fff", o.beginPath(), o.arc(0, -20, 27, Math.PI, 0), o.fill(), c(-5, -50, 10, 30, 4, L), c(-33, -23, 66, 7, 3.5, "#e4eaf4");
    const d = a * 0.37 % 1 > 0.965;
    for (const h of [-9.5, 9.5]) d ? c(h - 4, -9, 8, 2.2, 1, p) : M(h, -8, 3.6, p);
    M(-16, 0, 4, "#f09a86"), M(16, 0, 4, "#f09a86"), i ? (o.fillStyle = p, o.beginPath(), o.ellipse(0, 3, 5.5 + Math.sin(a * 11) * 1, 2 + Math.abs(Math.sin(a * 13)) * 4.2, 0, 0, 7), o.fill()) : (o.strokeStyle = p, o.lineWidth = 2.6, o.lineCap = "round", o.beginPath(), o.arc(0, -1, 7, 0.35, 2.8), o.stroke());
  }), je = (e, t) => {
    const s = e.slice(1).map((i, r) => Math.hypot(i[0] - e[r][0], i[1] - e[r][1]));
    let a = P(t) * s.reduce((i, r) => i + r, 0);
    for (let i = 0; i < s.length; i++) {
      if (a <= s[i] || i === s.length - 1) return [A(e[i][0], e[i + 1][0], s[i] ? a / s[i] : 1), A(e[i][1], e[i + 1][1], s[i] ? a / s[i] : 1)];
      a -= s[i];
    }
  }, g = (e, t, s = 1, a) => {
    const [i, r] = je(e, t);
    X(i, r, s, a);
  }, ae = [116, 154, 206, 244], G = [[52, 206, "Accueil"], [132, 206, "Fichiers"], [228, 206, "Visiteur 1"], [308, 206, "Visiteur 2"]], ie = (e) => {
    const t = e.c || [T, T, T, T], s = e.mur || 0;
    e.fond > 0 && N(e.fond, () => {
      o.fillStyle = "#ffd9c7", o.fillRect(-900, -600, 1080, 1500), o.fillStyle = "#cfe0fb", o.fillRect(180, -600, 1120, 1500);
    }), G.forEach(([a, i], r) => w(ae[r], 112, a, i - 24, e.cab ? e.cab(r) : 1, t[r], 5)), b(180, 94, e.sw == null ? 1 : e.sw, () => {
      const a = 1 + (e.bat || 0) * 0.05;
      o.scale(a, a), c(-100, -25, 200, 46, 7, R), c(-100, 11, 200, 10, 5, "#0f7556"), ae.forEach((i, r) => {
        c(i - 191, -6, 22, 15, 2, p), M(i - 180, -14, 3.5, (e.cab ? e.cab(r) : 1) > 0.9 ? t[r] === L ? "#ffd9c7" : t[r] === k ? "#cfe0fb" : "#b6ff9e" : "#0f7556");
      });
    }), G.forEach(([a, i, r], u) => {
      const l = e.app ? e.app(u) : 1;
      if (u === e.alerte) {
        const d = 1 + Math.sin(e.t * 7) * 0.06;
        M(a, i, 38 * d, "#d6383f40");
      }
      u === 1 ? de(a, i, l * 0.85) : u === 0 ? ge(a, i, l) : Ee(a, i, l), b(a, i + 39, l, () => {
        const d = r.length * 6.7 + 9;
        e.lab ? (c(-d / 2, -10, d, 20, 6, t[u] === T ? "#fff" : t[u]), v(r, 0, 0.5, 13.5, t[u] === k ? "#fff" : p)) : v(r, 0, 0, 15);
      });
    }), s > 0 && N(s, () => c(176, A(-280, e.haut || 14, s), 8, 400, 3, p));
  }, H = (e, t) => [[G[e][0], 182], [ae[e], 112], [ae[t], 112], [G[t][0], 182]], fe = (e, t) => {
    b(76, 32, f(e), () => {
      c(-64, -16, 128, 32, 8, L), v("VLAN 10, équipe", 0, 1, 14.5, "#1d0d02", 800);
    }), b(284, 32, f(t), () => {
      c(-66, -16, 132, 32, 8, k), v("VLAN 20, visiteurs", 0, 1, 14, "#fff", 800);
    });
  }, pe = { ip: { jaq: "x1", fx: { caisse: "pop", impr: "pop", ip: "ok", rue: "route", mais: "pop", num: "saut", ad: "outil", trois: "prise", der: "prise", c10: "pop", c50: "pop", part: "saut", ok: "ok", dem: "route", part2: "saut", non: "non", porte: "pose", pass: "saut" }, scenes: { intro(e, t, s) {
    y(S), O(214, 400, "#eab043");
    const a = e("i2");
    Q(66, 176, 1.2, t, s, { salut: e("i1") < 2 }), b(188, 170, f(e("caisse")), () => {
      Ve(0, 0, 1.05), v("Caisse", 0, 50, 15);
    }), b(298, 170, f(e("impr")), () => {
      ze(0, 0, 1, 0), v("Imprimante", 0, 50, 15);
    }), a > -1 && w(226, 166, 256, 166, x(e("q"), 0.8), p, 4, [2, 9]);
    const i = e("q");
    i > 0 && (X(241, 104 + Math.sin(t * 3) * 4, f(i) * 1.15), e("ip") < 0 && U(241, 62, 44, "?", i, "#fff", p, 22)), U(232, 56, 172, "192.168.1.50", e("ip"), k, "#fff", 22);
  }, anim(e, t) {
    const s = x(e("e2") + 0.2, 0.4);
    N(1 - s, () => {
      y(ne), M(318, 40, 20, S), J(188, e("rue") > 0 ? "Rue 192.168.1" : "", k, { h: 30 }), [[70, S, "10"], [180, "#fff", "50"], [290, "#4a97dd", "21"]].forEach(([a, i, r], u) => F(a, 160, f(e("mais") - u * 0.22) * 1.04, i, e("num") - u * 0.2 > 0 ? r : "?"));
    }), N(s, () => {
      y(S);
      const a = e("ad"), i = ["192", "168", "1", "10"], r = [66, 152, 222, 290], u = [82, 82, 46, 66], l = x(e("trois"), 0.4), d = x(e("der"), 0.4);
      l > 0 && N(l, () => c(18, 82, 232, 68, 12, k)), d > 0 && N(d, () => c(257, 82, 70, 68, 12, L)), i.forEach((h, j) => {
        const Ze = f(a - j * 0.82, 0.35);
        b(r[j], 117, Ze, () => v(h, 0, 0, 40, j < 3 && l > 0.5 ? "#fff" : p, 800)), j < 3 && b(r[j] + [44, 44, 29][j], 117, f(a - j * 0.82 - 0.3, 0.3), () => v(".", 0, 0, 40, j < 2 && l > 0.5 ? "#fff" : p, 800));
      }), b(134, 180, f(e("trois") - 0.9), () => v("la rue", 0, 0, 25, p, 800)), b(292, 180, f(e("der") - 0.7), () => v("le numéro", 0, 0, 21, p, 800));
    });
  }, exemple(e, t) {
    y(ne);
    const s = q(e("dem"), 1), a = x(e("x2"), 0.6);
    J(104, "Rue 192.168.1", k, { x: 80 }), a > 0 && N(a, () => J(214, "Rue 192.168.0", R, { x: 80, h: 22 }));
    const i = e("porte");
    i > 0 && b(200, 130, 1, () => c(-13, 0, 26, 84 * x(i, 0.5), 0, T)), F(62, 85, 0.8 * f(e("x1")), S, e("c10") > 0 ? "10" : "?", { nom: "Caisse" });
    const r = 292, u = A(85, 195, s) - Math.sin(s * 3.14) * 20;
    F(r, u, 0.8 * f(e("x1") - 0.2), "#fff", e("c50") > 0 ? "50" : "?", { nom: "Imprimante" }), i > 0 && b(200, 172, f(i), () => {
      c(-46, -27, 92, 54, 8, L), c(-12, -3, 24, 30, 5, p);
    }), e("pass") > 0 && b(200, 157, f(e("pass")), () => v("Passerelle", 0, 0, 16, "#1d0d02", 800));
    const l = e("part"), d = e("part2"), h = e("pass");
    if (l > 0 && e("x2") < 0) {
      const j = q(l, 1.3);
      g([[62, 117], [292, 117]], j, 0.95), I(330, 40, f(e("ok")));
    }
    if (d > 0 && i < 0) {
      const j = q(d, 0.8);
      X(A(62, 236, j) + (d > 0.8 && d < 1.4 ? Math.sin(d * 50) * 3 : 0), 117, 0.95), V(236, 84, f(e("non") - 0.2));
    }
    h > 0 && (g([[62, 117], [200, 117], [200, 225], [292, 225]], q(h - 0.1, 2.2), 0.95, "#bff3dc"), I(336, 160, f(h - 2.3)));
  }, question(e, t, s, a) {
    y(S), O(214, 400, "#eab043"), Q(84, 168, 1.35, t, s), F(214, 186, 0.95, S, "10", { nom: "Caisse" }), F(302, 186, 0.95 * f(e("q1") - 0.6), "#fff", a.juste ? "50" : "?", { p: a.juste ? null : L }), a.juste && I(302, 86, f(t - a.t0));
  } }, jeu: { n: { rue: 0, num: 10, x: 90, y: 195 }, d(e, t, s) {
    y(ne), J(104, "Rue 192.168.1", k, { x: 262 }), J(214, "Rue 192.168." + (s.rue === 1 ? 0 : s.rue), R, { x: 90, h: 22 });
    const a = { 10: 62, 11: 130, 12: 198, 50: 292 }, i = s.rue === 1 && (s.num === 10 || s.num === 50), r = s.rue === 1 ? a[s.num] + (i ? s.num === 10 ? 58 : -58 : 0) : 90, u = s.rue === 1 ? 85 : 195;
    s.x = A(s.x, r, 0.16), s.y = A(s.y, u, 0.16), s.bouge = Math.hypot(s.x - r, s.y - u) > 0.4;
    const l = s.envoi ? t - s.envoi.t : -1, d = l > 0 && s.envoi.r === "pris" && l < 2.4 ? Math.sin(t * 38) * 2.5 : 0;
    if (F(62 + (s.num === 10 ? d : 0), 85, 0.8, S, "10", { nom: "Caisse 1" }), F(292 + (s.num === 50 ? d : 0), 85, 0.8, "#fff", "50", { nom: "Imprimante" }), F(s.x - d, s.y, 0.8, "#4a97dd", String(s.num), { nom: "Caisse 2", p: L }), l > 0) {
      const h = s.envoi.r;
      h === "gagne" ? (g([[s.x, 117], [292, 117]], q(l, 1), 0.95), I(330, 40, f(l - 1))) : h === "rue" ? (X(A(s.x, Math.min(330, s.x + 110), q(l, 0.9)), 225, 0.95), V(Math.min(330, s.x + 110), 190, f(l - 0.9))) : (X(180 + Math.sin(l * 6) * 46 * P(2 - l), 117, 0.95), V(180, 84, f(l - 0.7)));
    }
    s.vif = l >= 0 && l < 3;
  }, ui(e, t) {
    const s = [10, 11, 12, 50], a = () => {
      e.envoi = null, t.son("outil"), t.maj();
    };
    return `<div class="pas"><span>Rue</span><button data-j="r-" aria-label="Rue précédente" ${e.rue < 1 ? "disabled" : ""}>−</button><b class="num">192.168.${e.rue}</b><button data-j="r+" aria-label="Rue suivante" ${e.rue > 1 ? "disabled" : ""}>+</button></div><div class="pas"><span>Numéro</span><button data-j="n-" aria-label="Numéro précédent" ${e.num === 10 ? "disabled" : ""}>−</button><b class="num">${e.num}</b><button data-j="n+" aria-label="Numéro suivant" ${e.num === 50 ? "disabled" : ""}>+</button></div><button class="go" data-j="ok">Envoyer un ticket</button>`;
  }, j(e, t, s) {
    const a = [10, 11, 12, 50];
    if (e === "ok") {
      const i = t.rue !== 1 ? "rue" : t.num === 10 || t.num === 50 ? "pris" : "gagne";
      return t.envoi = { t: s.t(), r: i }, s.son("saut"), setTimeout(() => s.son(i === "gagne" ? "ok" : "non"), 900), s.dire(i, i === "gagne");
    }
    t.envoi = null, e[0] === "r" ? t.rue = P(t.rue + (e[1] === "+" ? 1 : -1), 0, 2) : t.num = a[P(a.indexOf(t.num) + (e[1] === "+" ? 1 : -1), 0, 3)], s.son("outil"), s.maj();
  } }, rep: [["192.168.1.50", 1], ["192.168.2.10"], ["10.168.1.10"]] }, dns: { jaq: "e3", fx: { midi: "pop", nom: "tap", nom2: "pop", adr: "pop", dns: "ok", ou: "saut", ch: "page", li: "prise", rep: "saut", va: "saut", menu: "ok", pan: "non", co: "prise", dem: "saut", pers: "non", bon: "pose", rev: "ok" }, scenes: { intro(e, t, s) {
    const a = x(e("i2"), 0.4);
    N(1 - a, () => {
      y(S), O(214, 400, "#eab043"), Q(64, 178, 1.2, t, s, { salut: e("i1") < 1.6 });
      const i = Math.max(0, e("nom") * 9 | 0);
      Y(232, 136, 1.25 * f(e("i1") - 0.5), { nom: "chez-nadia.fr".slice(0, i), curs: (t * 2 | 0) % 2, att: 0 }), b(62, 46, f(e("midi")), () => {
        M(0, 0, 25, p), M(0, 0, 21, "#fff"), w(0, 0, 0, -14, 1, p, 4), w(0, 0, 0, -10, 1, L, 3), c(-34, 30, 68, 20, 6, "#fff"), v("12:00", 0, 40.5, 15);
      });
    }), N(a, () => {
      y(S), O(214, 400, "#eab043"), Q(60, 180, 1.1, t, s), U(228, 42, 176, "chez-nadia.fr", e("nom2"), "#fff", p, 22);
      const i = e("dns");
      w(228, 66, 228, 186, x(i - 0.1, 0.5), p, 4, [2, 9]), se(228, 124, 0.95 * f(i), 0), U(228, 212, 176, "203.0.113.10", e("adr"), k, "#fff", 22);
    });
  }, anim(e, t) {
    y(S);
    const s = x(e("e3"), 0.5), a = e("ou"), i = x(e("ch"), 0.6), r = e("rep");
    Y(84, 146, 0.92, { nom: "chez-nadia.fr", att: e("menu") < 0 ? t : 0, page: "nadia", k: x(e("menu"), 0.5) }), N(1 - s, () => {
      se(282, 146, 1, i, 2, e("li") > 0), i > 0.5 && v("DNS", 282, 206, 19, p, 800);
    }), N(s, () => {
      de(290, 136, 1.3), v("203.0.113.10", 284, 192, 18, p, 800);
    }), e("e2") < 0.1 && U(184, 46, 216, "Où est chez-nadia.fr ?", a), r > 0 && s < 1 && N(1 - s, () => U(184, 46, 216, "Au 203.0.113.10", r, R, "#fff")), a > 0 && e("ch") < 0 && g([[146, 130], [184, 98], [226, 130]], q(a, 1.5)), r > 0 && s < 0.5 && g([[222, 130], [184, 98], [146, 130]], q(r + 0.1, 1.4), 1, "#bff3dc");
    const u = e("va");
    u > 0 && u < 1.15 ? g([[146, 130], [262, 130]], q(u, 0.9)) : u >= 1.15 && e("menu") < 0.5 && g([[262, 130], [146, 130]], q(u - 1.15, 0.8), 1, "#bff3dc"), I(146, 74, f(e("menu") - 0.4));
  }, exemple(e, t) {
    y(S);
    const s = q(e("x2"), 0.7), a = e("bon"), i = e("rev"), r = A(180, 84, s), u = A(130, 146, s);
    e("x2") < 0 && (w(252, 170, 300, 170, x(e("x1"), 0.5), R, 6), w(300, 170, 372, 170, 1, R, 6), I(312, 140, f(e("co")))), Y(r, u, A(1.4, 0.92, s), { nom: "chez-nadia.fr", err: i > 0 ? 0 : x(e("pan"), 0.3), page: "nadia", k: x(i, 0.5), att: e("pan") < 0 ? t : 0 }), s > 0 && N(s, () => {
      a < 0 ? (o.strokeStyle = "#a3781c", o.lineWidth = 4, o.setLineDash([9, 8]), o.beginPath(), o.roundRect(236, 104, 92, 84, 8), o.stroke(), o.setLineDash([]), v("?", 282, 147, 40, "#a3781c", 800), v("192.168.10.200", 282, 207, 15)) : se(282, 146, f(a), 0);
      const l = e("dem");
      if (l > 0 && a < 0) {
        const d = q(l - 0.2, 1.3);
        g([[146, 130], [222, 130]], d), V(222, 96, f(e("pers")));
      }
      a > 0.5 && i < 0 && g([[146, 130], [184, 98], [226, 130]], q(a - 0.5, 0.6)), i > 0 && g([[222, 130], [184, 98], [146, 130]], q(i, 0.5), i < 0.6 ? 1 : 0, "#bff3dc"), I(146, 74, f(i - 0.3));
    });
  }, question(e, t, s, a) {
    y(S), O(214, 400, "#eab043"), Q(84, 168, 1.35, t, s), Y(246, 140, 1.1, { nom: "chez-nadia.fr", err: a.juste ? 0 : 1, page: "nadia", k: a.juste ? x(t - a.t0, 0.5) : 0 }), a.juste && I(326, 70, f(t - a.t0));
  } }, jeu: { n: { tour: 0 }, L: [["nadia", "chez-nadia.fr", "203.0.113.10"], ["fil", "fil-et-cie.fr", "203.0.113.25"], ["atelier", "atelier-kleber.fr", "203.0.113.40"]], T: ["fil", "atelier"], d(e, t, s) {
    y(S);
    const a = this.L.find((u) => u[0] === this.T[Math.min(s.tour, 1)]), i = s.choix ? t - s.choix.t : -1, r = s.choix;
    Y(84, 146, 0.92, { nom: (r ? r.but : a)[1], att: r ? 0 : t, page: r && r.id, k: r ? x(i - 0.9, 0.4) : 0 }), se(282, 146, 1, 1, r ? this.L.findIndex((u) => u[0] === r.id) + 1 : 2, !!r), v("C’est toi, le DNS", 282, 208, 17, p, 800), r ? (U(184, 42, 200, "Au " + r.ip, i + 0.3, r.ok ? R : K, "#fff", 18), g([[222, 130], [184, 98], [146, 130]], q(i, 0.9), i < 1 ? 1 : 0, "#bff3dc"), (r.ok ? I : V)(146, 76, f(i - 1.2))) : U(184, 42, 248, "Où est " + a[1] + " ?", e("dem") + s.tour * 9, "#fff", p, 17), s.vif = i >= 0 && i < 2.4;
  }, ui(e) {
    return `<div class="ann">${this.L.map((t) => `<button data-j="${t[0]}"><b>${t[1]}</b><span class="num">${t[2]}</span></button>`).join("")}</div>`;
  }, j(e, t, s) {
    if (t.choix && t.choix.ok) return;
    const a = this.L.find((u) => u[0] === this.T[t.tour]), i = this.L.find((u) => u[0] === e), r = i === a;
    if (t.choix = { id: e, ip: i[2], ok: r, but: a, t: s.t() }, s.son("saut"), setTimeout(() => s.son(r ? "ok" : "non"), 1100), !r) return s.dire("rate", 0, () => {
      t.choix && !t.choix.ok && (t.choix = null);
    });
    if (t.tour === 0) return s.dire("encore", 0, () => {
      t.tour = 1, t.choix = null, s.maj();
    });
    s.dire("gagne", 1);
  } }, rep: [["L’adresse du serveur DNS", 1], ["Le câble réseau"], ["Le mot de passe du Wi-Fi"]] }, vlan: { jaq: "x1", fx: { arch: "pop", vis: "pop", sw: "prise", cur: "saut", plans: "non", clo: "mur", v10: "pop", v20: "pop", boi: "outil", deux: "ok", dem: "saut", ok: "ok", ess: "saut", cogne: "mur", rou: "pose", tra: "ok" }, scenes: { intro(e, t, s) {
    y("#e6f5f4");
    const a = x(e("arch") - 0.1, 0.4), i = e("cur"), r = e("plans") > 0;
    N(a, () => {
      ie({ t, app: (u) => f(u < 2 ? e("arch") - u * 0.2 : e("vis") - (u - 2) * 0.2), sw: f(e("sw") + 0.3), cab: (u) => x(e("sw") - u * 0.1, 0.4), alerte: r ? 1 : -1 }), i > 0 && g(H(2, 1), q(i, 1.15), 0.95), b(132, 128, f(e("plans")), () => {
        c(-25, -31, 50, 62, 4, "#fff"), o.strokeStyle = k, o.lineWidth = 3, o.strokeRect(-15, -12, 30, 26), o.beginPath(), o.moveTo(-15, 2), o.lineTo(2, 2), o.lineTo(2, 14), o.stroke(), v("Secret", 0, -21, 12, K, 800);
      });
    }), N(1 - a, () => {
      O(214, 400, "#cde6e2"), Q(180, 172, 1.45, t, s, { salut: 1 });
    });
  }, anim(e, t) {
    y("#e6f5f4");
    const s = e("v10") > 0, a = e("v20") > 0;
    ie({ t, fond: x(e("v10"), 0.6), c: [s ? L : T, s ? L : T, a ? k : T, a ? k : T], mur: x(e("clo"), 0.5), bat: e("boi") > 0 ? Math.sin(P(e("boi") / 0.6) * 3.14) : 0 }), fe(e("v10"), e("v20"));
    const i = e("deux");
    if (i > 0) {
      const r = x(i, 0.6);
      o.strokeStyle = L, o.lineWidth = 4, o.globalAlpha = 1 - P((i - 1.2) / 0.5), o.beginPath(), o.roundRect(8, 62, 160 * r, 196, 12), o.stroke(), o.strokeStyle = k, o.beginPath(), o.roundRect(352 - 160 * r, 62, 160 * r, 196, 12), o.stroke(), o.globalAlpha = 1;
    }
  }, exemple(e, t) {
    y("#e6f5f4");
    const s = e("rou"), a = 1;
    ie({ t, fond: 1, c: [L, L, k, k], mur: 1, haut: s > 0 ? A(14, 66, x(s, 0.4)) : 14 }), fe(9, 9);
    const i = e("dem"), r = e("ess"), u = e("cogne");
    if (i > 0 && e("x2") < 0 && g(H(0, 1), q(i, 2.4), 0.95), I(92, 150, e("x2") < 0 ? f(e("ok")) : 0), r > 0 && s < 0) {
      const l = u < 0 ? q(r, Math.max(0.6, r - u)) * 0.5 : 0.5, d = Math.hypot(0, 0), [h, j] = je([[228, 182], [206, 112], [190, 112]], l * 2);
      X(h + (u > 0 && u < 0.5 ? Math.abs(Math.sin(u * 20)) * 6 : 0), j, 0.95), V(206, 78, f(u - 0.15));
    }
    if (s > 0) {
      const l = f(s);
      w(130, 70, 166, 44, x(s - 0.2, 0.4), L, 5), w(230, 70, 194, 44, x(s - 0.2, 0.4), k, 5);
      const d = e("tra");
      d > -0.7 && d < 0.2 && g([[228, 182], [206, 112], [230, 70], [180, 44]], q(d + 0.7, 0.8), 0.9), d > 0.2 && g([[180, 44], [130, 70], [154, 112], [132, 182]], q(d - 0.2, 1), 0.9, "#bff3dc"), b(180, 34, l, () => {
        c(-32, -17, 64, 34, 8, p), v("Routeur", 0, 1, 14, "#fff", 800);
      }), I(180, 66, f(d - 1.1));
    }
  }, question(e, t, s, a) {
    y("#cfe0fb"), O(214, 400, "#b4cdf4"), Q(78, 168, 1.3, t, s);
    const i = a.juste;
    b(244, 92, 1, () => {
      c(-86, -24, 172, 44, 7, R), c(-86, 10, 172, 10, 5, "#0f7556"), [-46, 0, 46].forEach((r, u) => c(r - 11, -8, 22, 15, 2, p));
    }), w(198, 112, 186, 160, 1, i ? L : k, 5), w(290, 112, 302, 158, 1, L, 5), ge(186, 184, 1), de(302, 184, 0.9), v("Compta", 186, 224, 15), v("Fichiers", 302, 224, 15), i ? I(244, 150, f(t - a.t0)) : V(244, 150, 1);
  } }, jeu: { n: { v: [0, 0, 0, 0] }, d(e, t, s) {
    y("#e6f5f4");
    const a = (u) => u === 10 ? L : u === 20 ? k : T, i = s.test ? t - s.test.t : -1, r = s.test && s.test.ok;
    if (ie({ t, lab: 1, c: s.v.map(a), fond: r ? x(i - 1.6, 0.5) : 0, mur: r ? x(i - 1.6, 0.4) : 0 }), r && fe(i - 1.6, i - 1.7), i > 0) {
      const u = s.v[0] === s.v[1], l = s.v[2] !== s.v[1] && s.v[3] !== s.v[1];
      if (i < 1.6) u ? g(H(0, 1), q(i, 1.2), 0.95) : g(H(0, 1), q(i, 1.2) * 0.5, 0.95), (u ? I : V)(92, 146, f(i - 0.9));
      else if (!r || i < 3.4) {
        const d = s.v[2] === s.v[1] ? 2 : 3, h = i - 1.6;
        l ? g(H(d, 1), q(h, 1.2) * 0.5, 0.95) : g(H(d, 1), q(h, 1.2), 0.95), (l ? I : V)(268, 146, f(h - 1));
      }
    }
    s.vif = i >= 0 && i < 4;
  }, ui(e) {
    return `<div class="vl">${G.map(([, , t], s) => `<button data-j="${s}" class="v${e.v[s]}" aria-label="${t}, ${e.v[s] ? "VLAN " + e.v[s] : "à ranger"}"><b>${t}</b><span>${e.v[s] === 10 ? "VLAN 10, équipe" : e.v[s] === 20 ? "VLAN 20, visiteurs" : "À ranger"}</span></button>`).join("")}</div><button class="go" data-j="ok" ${e.v.some((t) => !t) ? "disabled" : ""}>Lancer le test</button>`;
  }, touche(e, t) {
    return G.findIndex((s) => Math.hypot(s[0] - e, s[1] - t) < 42);
  }, j(e, t, s) {
    if (e === "ok") {
      const i = t.v.join() === "10,10,20,20";
      return t.test = { t: s.t(), ok: i }, s.son("saut"), setTimeout(() => s.son(i ? "ok" : "non"), 1500), s.dire(i ? "gagne" : "rate", i);
    }
    t.test = null;
    const a = +e;
    t.v[a] = t.v[a] === 10 ? 20 : 10, s.son("outil"), s.maj();
  } }, rep: [["Son câble est dans le mauvais VLAN", 1], ["Le switch est trop vieux"], ["Il a trop de fichiers"]] } }, Oe = { intro: "Intro", anim: "Explication", exemple: "Exemple", jeu: "À toi", question: "Question" }, Te = { ip: "Même rue, numéros différents : les appareils se parlent directement. Pour changer de rue, il faut la passerelle.", dns: "Le DNS transforme un nom de site en adresse IP. Si la connexion marche mais qu’aucun site ne s’ouvre, pense à lui.", vlan: "Un VLAN sépare des appareils branchés au même switch. Pour passer de l’un à l’autre, il faut un routeur qui l’autorise." }, Me = (e, t) => {
    try {
      const s = localStorage.getItem(e);
      return s == null ? t : s === "1";
    } catch {
      return t;
    }
  }, Se = (e, t) => {
    try {
      localStorage.setItem(e, t ? "1" : "0");
    } catch {
    }
  }, Ae = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  let m = null, me = {}, et = null;
  const ye = (e, t = B) => Re[e].muet ? Promise.resolve(null) : me[t + e] || (me[t + e] = fetch("voix-" + t + "-" + e + ".mp3").then((s) => {
    if (!s.ok) throw 0;
    return s.blob();
  }).then((s) => URL.createObjectURL(s.type.startsWith("audio") ? s : new Blob([s], { type: "audio/mpeg" }))).catch(() => (delete me[t + e], null)));
  let n = null;
  const Ne = (e, t, s = 1280) => {
    const a = Math.min(2, devicePixelRatio || 1), i = e.clientWidth, r = e.clientHeight;
    if (!i || !r) return false;
    const u = Math.min(1, s / (i * a)), l = Math.round(i * a * u), d = Math.round(r * a * u);
    (e.width !== l || e.height !== d) && (e.width = l, e.height = d);
    const h = Math.min(l / ee, d / te);
    return o.setTransform(h, 0, 0, h, (l - ee * h) / 2, (d - te * h) / 2), o.globalAlpha = 1, true;
  }, re = (e) => {
    const t = $(e), s = {};
    return t.ch.forEach(([a, i]) => {
      s[a] = {};
      for (const r of i) {
        s[a][r] = t.p[r].a;
        for (const u in t.p[r].c) s[a][u] = t.p[r].a + t.p[r].c[u];
      }
    }), s;
  }, he = (e) => $(e).ch.map(([t, s], a, i) => ({ k: t, a: $(e).p[s[0]].a, f: ((r) => r.a + r.d)($(e).p[s[s.length - 1]]), b: i[a + 1] ? $(e).p[i[a + 1][1][0]].a : ((r) => r.a + r.d + 0.3)($(e).p[s[s.length - 1]]) })), Ue = { son: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>', coupe: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>', pause: '<path d="M7 4v16M17 4v16" stroke-width="5"/>', lire: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', re: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>', suiv: '<path d="M5 5l9 7-9 7zM19 5v14" fill="currentColor"/>', voix: '<circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M18 5a6 6 0 0 1 0 7M21 3a10 10 0 0 1 0 11"/>', muet: '<circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M18 6l5 5M23 6l-5 5"/>', st: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6 12h5M14 12h4M6 15.5h8"/>', ret: '<path d="M15 4 8 12l7 8"/>' }, W = (e, t = 24) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ue[e]}</svg>`;
  function Fe(e, t) {
    ce();
    const s = pe[e], a = $(e), i = document.createElement("div");
    i.id = "lec", i.setAttribute("role", "dialog"), i.setAttribute("aria-modal", "true"), i.setAttribute("aria-label", a.titre), i.innerHTML = `<header><button data-l="fin" class="nu" aria-label="Quitter le cours">${W("ret")}</button><h1>${a.titre}</h1><button data-l="voix" class="nu"></button><button data-l="st" class="nu"></button></header>
 <nav>${a.ch.map(([l], d) => `<button data-l="ch${d}"><i><b></b></i><span>${Oe[l]}</span></button>`).join("")}</nav>
 <div class="sc"><canvas></canvas></div><div class="cote"><p class="st"></p><div class="ui"></div></div>
 <footer><button data-l="re">${W("re")}<span>Réécouter</span></button><button data-l="pl" class="go"></button><button data-l="sv">${W("suiv")}<span>Passer</span></button></footer>`, document.body.append(i), window.__pause = true;
    const r = (l) => i.querySelector(l), u = r("canvas");
    o = u.getContext("2d"), n = { id: e, c: s, v: a, o: t, box: i, cv: u, B: he(e), M: re(e), T: 0, stop: 0, run: false, suite: null, ch: -1, pid: null, txt: null, t: 0, g: JSON.parse(JSON.stringify(s.jeu.n)), qz: {}, debut: false, fini: false, voix: Me("topolab-voix", true) && t.sonOn(), st: Me("topolab-st", true), url: null, attente: 0, last: performance.now(), sale: true, foc: document.activeElement }, n.voix || (n.st = true), n.T = n.B[0].a, m || (m = new Audio(), m.preload = "auto", m.setAttribute("playsinline", "")), m.onpause = () => {
      n && n.run && n.voix && n.url && !n.interne && !m.ended && setTimeout(() => {
        n && n.run && m.paused && !n.interne && n.voix && ue();
      }, 250);
    }, i.addEventListener("click", We), i.addEventListener("keydown", Xe), u.addEventListener("pointerdown", (l) => {
      if (!n || n.B[n.ch]?.k !== "jeu" || !n.c.jeu.touche) return;
      const d = u.getBoundingClientRect(), h = Math.min(d.width / ee, d.height / te), j = n.c.jeu.touche((l.clientX - d.left - (d.width - ee * h) / 2) / h, (l.clientY - d.top - (d.height - te * h) / 2) / h);
      j >= 0 && n.c.jeu.j(String(j), n.g, xe);
    }), D(), C(), n.voix && Ce(), t.air("film"), r(".ui .go").focus({ preventScroll: true, focusVisible: false }), requestAnimationFrame(we);
  }
  const Ce = () => {
    const e = n, t = B;
    return e.charge = 1, ye(e.id).then((s) => {
      e.charge = 0, !(n !== e || B !== t) && (e.url = s, s ? (!e.debut || e.lance) && oe() : (e.err = 1, e.st = true), C(), D(), e.lance && (e.lance = 0, qe()));
    });
  }, oe = () => {
    m.dataset.u !== n.url && (n.interne = 1, m.src = n.url, m.dataset.u = n.url, m.load(), setTimeout(() => {
      n && (n.interne = 0);
    }, 50));
  }, be = () => n.voix && n.url && !n.err, _ = () => {
    if (!be()) return;
    oe();
    try {
      Math.abs(m.currentTime - n.T) > 0.12 && (m.currentTime = n.T);
    } catch {
    }
    const e = n, t = m.play();
    t && t.catch(() => {
      n === e && e.run && (e.err = 1, e.st = true, C(), D());
    }), n.o.doux(true);
  }, z = () => {
    m && !m.paused && (n && (n.interne = 1), m.pause(), setTimeout(() => {
      n && (n.interne = 0);
    }, 60)), n && n.o.doux(false);
  };
  function Ie(e, t, s) {
    n.garde = null, n.T = e, n.stop = t, n.suite = s || null, n.run = true, n.attente = 0, n.sale = true, _(), C();
  }
  function ue() {
    n && (n.run = false, z(), C());
  }
  function De() {
    n.T >= n.stop || (n.run = true, _(), C());
  }
  function Z(e) {
    const t = n.B[e];
    n.qz = {}, t.k === "jeu" && (n.g = JSON.parse(JSON.stringify(n.c.jeu.n)), n.gagne = 0), n.debut = true, n.ch = -1;
    const s = e <= 3 ? n.B[3].f : t.f;
    Ie(t.a, s + 0.05, () => {
    }), ve();
  }
  function ve() {
    let e = n.B.findIndex((t) => n.T < t.b);
    e < 0 && (e = 4), !(n.clip != null || e === n.ch) && (n.ch = e, D(), C(), n.sale = true);
  }
  const le = (e, t) => {
    const s = n.v.p[e];
    n.clip = e, Ie(s.a, s.a + s.d + 0.12, () => {
      n.clip = null, n.garde = e, n.T = n.stop = n.B[n.ch].f, t && t();
    });
  }, xe = { son: (e) => n && n.voix && n.o.son(e), t: () => n.t, maj: () => {
    n && (D(), n.sale = true);
  }, dire: (e, t, s) => {
    const a = n;
    a.sale = true, le(e, () => {
      t && (a.gagne = 1, D(), a.box.querySelector(".ui .go")?.focus({ preventScroll: true, focusVisible: false })), s && s(), C();
    });
  } };
  function D() {
    const e = n.box.querySelector(".ui"), t = n.B[n.ch]?.k, s = document.activeElement && e.contains(document.activeElement) && document.activeElement.dataset.j;
    let a = "";
    n.debut ? n.fini ? a = `<div class="ret"><h2>À retenir</h2><p>${Te[n.id]}</p></div><button class="go" data-l="fin">Terminer</button><button data-l="ch0">Revoir le cours</button>` : t === "jeu" ? a = n.gagne ? '<button class="go" data-l="ch4">Continuer</button>' : n.c.jeu.ui(n.g, xe) : t === "question" && (n.ordre || (n.ordre = n.c.rep.map((i, r) => r).sort(() => Math.random() - 0.5)), a = '<div class="ann une">' + n.ordre.map((i) => `<button data-l="r${i}" class="${n.qz.juste && n.c.rep[i][1] ? "good" : (n.qz.faux || []).includes(i) ? "wrong" : ""}" ${n.qz.juste || (n.qz.faux || []).includes(i) ? "disabled" : ""}><b>${n.c.rep[i][0]}</b></button>`).join("") + "</div>") : a = `<h2>${n.v.sous}</h2><p>Environ deux minutes, avec Inès${n.v.muet ? ', en sous-titres' : ''}. ${n.err && !n.v.muet ? "La voix n’est pas disponible, les sous-titres la remplacent." : ""}</p><button class="go" data-l="go">${n.lance ? "La voix arrive…" : "Commencer"}</button><div class="vsel" ${n.v.muet ? 'hidden' : ''} role="group" aria-label="Choix de la voix">${[["a", "Voix 1"], ["b", "Voix 2"]].map(([i, r]) => `<button data-l="q${i}" class="${B === i ? "on" : ""}" aria-pressed="${B === i}">${W("son", 20)} ${r}</button>`).join("")}</div>`, n.box.classList.toggle("act", !!n.debut && (n.fini || t === "jeu" || t === "question")), e.dataset.h !== a && (e.dataset.h = a, e.innerHTML = a, s && e.querySelector(`[data-j="${s}"]`)?.focus({ preventScroll: true }));
  }
  function C() {
    const e = (u) => n.box.querySelector(`[data-l="${u}"]`), t = (u, l) => {
      u.dataset.h !== l && (u.dataset.h = l, u.innerHTML = l);
    }, s = e("voix"), a = e("st"), i = e("pl");
    t(s, W(n.voix && !n.err ? "son" : "coupe")), s.setAttribute("aria-label", n.voix ? "Couper le son" : "Activer le son"), s.setAttribute("aria-pressed", n.voix && !n.err), t(a, W("st")), a.classList.toggle("off", !n.st), a.setAttribute("aria-label", n.st ? "Masquer les sous-titres" : "Afficher les sous-titres"), a.setAttribute("aria-pressed", n.st);
    const r = !n.run && n.T >= n.stop - 0.06;
    n.box.querySelector("footer").hidden = !n.debut || n.fini, t(i, W(n.run ? "pause" : "lire") + `<span>${n.run ? "Pause" : r ? "À toi" : "Reprendre"}</span>`), i.disabled = r, e("sv").disabled = n.ch >= 4 || n.clip != null && n.ch === 3, n.box.querySelectorAll("nav button").forEach((u, l) => {
      u.classList.toggle("on", l === n.ch), u.setAttribute("aria-current", l === n.ch ? "step" : "false");
    }), n.box.querySelector(".st").setAttribute("aria-live", n.voix && !n.err ? "off" : "polite");
  }
  function qe() {
    const e = n;
    if (clearTimeout(Le), z(), e.debut = true, e.voix && !e.url && !e.err) {
      e.lance = 1;
      try {
        m.src = Ae, m.dataset.u = "", m.play().catch(() => {
        });
      } catch {
      }
      e.debut = false, D(), setTimeout(() => {
        n === e && e.lance && (e.lance = 0, e.debut = true, Z(0));
      }, 4e3);
      return;
    }
    Z(0);
  }
  function Qe() {
    if (n.fini) return;
    if (n.clip != null) {
      const a = n.v.p[n.clip];
      return n.T = a.a, $e();
    }
    const e = n.B[n.ch], t = n.v.ch[n.ch][1].map((a) => n.v.p[a]);
    let s = t.length - 1;
    for (; s > 0 && n.T < t[s].a; ) s--;
    n.T - t[s].a < 1.1 && s > 0 && s--, n.T = t[s].a, (n.stop < n.T + 0.2 || n.ch >= 3) && (n.stop = (n.ch <= 3 ? n.B[3].f : e.f) + 0.05), $e();
  }
  const $e = () => {
    n.garde = null, z(), n.run = true, n.sale = true, setTimeout(() => {
      n && n.run && _();
    }, 0), C();
  };
  function We(e) {
    const t = e.target.closest("button");
    if (!t || !n || t.disabled) return;
    const s = t.dataset.j, a = t.dataset.l;
    if (s != null) return n.c.jeu.j(s, n.g, xe);
    if (a) {
      if (n.o.son("tap"), a === "fin") return ce(true);
      if (a === "go") return qe();
      if (a === "pl") return n.run ? ue() : De();
      if (a === "re") return Qe();
      if (a === "sv") return n.clip = null, n.ch < 3 ? Z(n.ch + 1) : Z(4);
      if (a === "qa" || a === "qb") return Ke(a[1]);
      if (a === "voix") return n.voix = !n.voix, Se("topolab-voix", n.voix), n.voix ? (n.err = 0, n.url ? n.run && _() : Ce().then(() => {
        n && n.run && _();
      })) : (z(), n.st = true), n.txt = null, D(), C();
      if (a === "st") return n.st = !n.st, Se("topolab-st", n.st), !n.st && (!n.voix || n.err) && (n.st = true), n.txt = null, C();
      if (/^ch\d/.test(a)) return n.fini = false, n.clip = null, n.ordre = null, !n.debut && n.voix && !n.url && n.err, Z(+a[2]);
      if (a[0] === "r") {
        const i = +a[1];
        n.c.rep[i][1] ? (n.qz.juste = 1, n.qz.t0 = n.t, n.o.son("ok"), D(), le("juste", () => le("fin", () => {
          n.fini = true, n.o.son("gagne"), n.o.fini(n.id), D(), C(), n.box.querySelector(".ui .go").focus({ preventScroll: true, focusVisible: false });
        }))) : ((n.qz.faux = n.qz.faux || []).push(i), n.o.son("non"), D(), le("faux"));
      }
    }
  }
  function Ke(e) {
    z(), clearTimeout(Le), B = e;
    try {
      localStorage.setItem("topolab-timbre", e);
    } catch {
    }
    const t = n;
    t.v = $(t.id), t.B = he(t.id), t.M = re(t.id), t.T = t.B[0].a, t.url = null, t.err = 0, t.voix = true, t.lance = 0;
    try {
      m.src = Ae, m.dataset.u = "", m.play().catch(() => {
      });
    } catch {
    }
    D(), C(), ye(t.id).then((s) => {
      if (n !== t || B !== e || t.debut) return;
      if (t.url = s, s || (t.err = 1, t.st = true), t.lance) return t.lance = 0, s && oe(), qe();
      if (!s) return D(), C();
      oe();
      const a = t.v.p[t.v.ch[0][1][0]];
      try {
        m.currentTime = a.a;
      } catch {
      }
      m.play().catch(() => {
      }), Le = setTimeout(() => {
        n === t && !t.debut && z();
      }, a.d * 1e3 + 250);
    });
  }
  let Le = 0;
  function Xe(e) {
    if (e.key === "Escape") e.stopPropagation(), ce(true);
    else if (e.key === " " && e.target === n.box || e.key === "k") e.preventDefault(), n.debut && (n.run ? ue() : De());
    else if (e.key === "Tab") {
      const t = [...n.box.querySelectorAll("button:not(:disabled)")].filter((a) => a.offsetParent), s = t.indexOf(document.activeElement);
      e.shiftKey && s <= 0 ? (e.preventDefault(), t[t.length - 1].focus()) : !e.shiftKey && s === t.length - 1 && (e.preventDefault(), t[0].focus());
    }
  }
  function Ge() {
    const e = n.clip != null ? [n.clip] : (n.v.ch[Math.max(0, n.ch)] || [0, []])[1];
    let t = "";
    const s = n.clip == null && !n.garde && n.B[Math.max(0, n.ch)].k === "question";
    if (n.debut && !n.fini && n.st && s) t = n.v.p.q1.st.slice(1).map((a) => a[1]).join(" ");
    else if (n.debut && !n.fini && n.st && n.garde) t = n.v.p[n.garde].st.slice(-1)[0][1];
    else if (n.debut && !n.fini && n.st) for (const a of e) {
      const i = n.v.p[a];
      if (n.T < i.a - 0.05) break;
      for (const [r, u] of i.st) n.T >= i.a + r - 0.05 && (t = u);
    }
    t !== n.txt && (n.txt = t, n.box.querySelector(".st").textContent = t.replace(/-/g, "‑"));
  }
  const He = () => {
    if (!n.run) return false;
    const e = n.v.p;
    for (const t in e) if (n.T >= e[t].a + 0.05 && n.T < e[t].a + e[t].d - 0.12) return true;
    return false;
  };
  function Je() {
    const e = n.B[Math.max(0, n.ch)];
    if (!Ne(n.cv)) return;
    const t = n.M[e.k], s = n.clip != null ? e.f + 9 : n.T, a = (r) => t[r] == null ? -9 : s - t[r], i = He();
    if (!n.debut) return n.c.scenes.intro((r) => r === "i1" || r === "caisse" || r === "impr" || r === "arch" && false ? 9 : -9, n.t, false);
    e.k === "jeu" ? n.c.jeu.d(a, n.t, n.g) : n.c.scenes[e.k](a, n.t, i, n.qz);
  }
  function we(e) {
    const t = n;
    if (!t) return;
    requestAnimationFrame(we);
    const s = Math.min(0.1, (e - t.last) / 1e3);
    if (!(!(t.run || t.sale || t.g.vif || t.g.bouge || t.qz.juste && t.t - t.qz.t0 < 1) && e - t.last < 48) && (t.last = e, !document.hidden)) {
      if (t.t += s, t.run) {
        const i = t.T;
        if (be()) if (!m.paused && !m.seeking && m.readyState >= 2) {
          const r = m.currentTime, u = r - (t.T + s);
          t.T = Math.abs(u) > 0.3 ? r : t.T + s + u * 0.12, t.attente = 0;
        } else t.attente += s, t.attente > 2.5 && (t.T += s);
        else t.T += s;
        if (t.T > i && t.T - i < 0.5 && t.clip == null && t.ch >= 0) {
          const r = t.M[t.B[t.ch].k];
          for (const u in t.c.fx) r[u] > i && r[u] <= t.T && t.voix && t.o.son(t.c.fx[u], 1);
        }
        if (t.T >= t.stop) {
          t.T = t.stop, t.run = false, z();
          const r = t.suite;
          t.suite = null, r && r(), n === t && C();
        } else ve();
        if (n !== t) return;
      }
      Ge(), Ye(), t.sale = false, Je();
    }
  }
  function Ye() {
    n.box.querySelectorAll("nav i b").forEach((e, t) => {
      const s = n.B[t], a = n.fini || t < n.ch ? 1 : t > n.ch || !n.debut ? 0 : s.k === "jeu" || s.k === "question" ? n.gagne && s.k === "jeu" || n.qz.juste ? 1 : 0.5 : P((n.T - s.a) / (s.f - s.a)), i = `scaleX(${a.toFixed(3)})`;
      e.dataset.s !== i && (e.dataset.s = i, e.style.transform = i);
    });
  }
  function ce(e) {
    if (!n) return;
    const t = n;
    z(), n = null, t.box.remove(), window.__pause = false, t.o.doux(false), e && t.o.ferme(), t.foc && t.foc.isConnected && t.foc.focus({ preventScroll: true });
  }
  const ke = () => {
    n && (n.run ? ue() : z());
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden && ke();
  }), addEventListener("pagehide", ke), addEventListener("topolab-vue", (e) => {
    e.detail || ke();
  }), addEventListener("resize", () => {
    n && (n.sale = true);
  });
  /* ---------- cours ajoutés pour le monde 2 : en sous-titres, sans voix enregistrée ----------
     Le texte porte lui-même son minutage : « | » change de sous-titre, « {nom} » déclenche un dessin. */
  const cours = (id, titre, sous, retenir, textes, def) => {
    Re[id] = { titre, sous, muet: 1, ch: [["intro", ["i1", "i2"]], ["anim", ["e1", "e2", "e3"]], ["exemple", ["x1", "x2", "x3"]], ["jeu", ["m1"]], ["question", ["q1"]]] };
    const p = {}; let a = 0.25;
    for (const k in textes) {
      const c0 = {}, st = []; let t = 0;
      for (const bout of textes[k].split("|")) {
        st.push([+t.toFixed(2), bout.replace(/\{\w+\}/g, "")]);
        for (const x0 of bout.split(/(\{\w+\})/)) { const r = /^\{(\w+)\}$/.exec(x0); if (r) c0[r[1]] = +t.toFixed(2); else t += x0.length / 14; }
        t += 0.45;
      }
      p[k] = { a: +a.toFixed(2), d: +t.toFixed(2), c: c0, st }; a += t + 0.4;
    }
    Pe.a[id] = Pe.b[id] = { p }; pe[id] = def; Te[id] = retenir;
  };
  const commut = (a, i, s, nom, rouge, haut) => b(a, i, s, () => {
    c(-34, -13, 68, 27, 5, rouge ? K : R), c(-34, 6, 68, 8, 4, rouge ? "#a3212c" : "#0f7556");
    for (let r = 0; r < 4; r++) c(-27 + r * 14.5, -7, 10, 8, 2, p), M(-22 + r * 14.5, -10, 1.8, rouge ? "#ffd1cc" : "#b6ff9e");
    nom && v(nom, 0, haut ? -23 : 25, 14);
  }), cad = (a, i, s, j = 0) => b(a, i, s, () => {
    o.strokeStyle = j ? R : T, o.lineWidth = 4, o.beginPath(), o.arc(0, -8, 8, Math.PI, 0), o.stroke(), c(-11, -9, 22, 18, 4, j ? R : S), M(0, 0, 2.6, p);
  }), disque = (a, i, s, col = k, mort = 0, nom) => b(a, i, s, () => {
    c(-26, -30, 52, 60, 7, p), c(-21, -25, 42, 50, 4, mort ? "#8b93a8" : "#e4eaf4"), M(0, -4, 15, mort ? "#6d7487" : col), M(0, -4, 5, "#fff"), w(0, -4, 14, 14, 1, p, 3), mort && (w(-18, -24, 18, 22, 1, K, 5), w(18, -24, -18, 22, 1, K, 5)), nom && v(nom, 0, 43, 14);
  });
  /* ---- les boucles et le STP ---- */
  const TRI = [[92, 72], [268, 72], [180, 196]], CAR = [[78, 66], [282, 66], [282, 196], [78, 196]], CAB = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]];
  cours("stp", "La boucle et le STP", "Quand le réseau tourne en rond", "Une boucle entre des switchs fait tourner les messages sans fin : c’est la tempête. Le STP endort un câble pour ouvrir la boucle, et le réveille si un autre casse.", {
    i1: "Salut, c’est Inès !|Dans une clinique, {sw}deux étages, deux switchs.|{cab}Un câble les relie, et tout va bien.", i2: "Quelqu’un se dit : {cab2}avec deux câbles, c’est plus sûr.|Et là… {boum}tout s’arrête. Plus un message ne passe.",
    e1: "Quand un switch {msg}reçoit un message pour tout le monde,|il le {cop}recopie sur toutes ses autres prises.", e2: "Avec deux câbles, {tour}le message fait le tour, et il revient.|Le switch le recopie encore. {enc}Et encore. Et encore.|{temp}C’est la tempête : il n’y a plus de place pour les vrais messages.", e3: "Le STP, lui, {obs}regarde le dessin du réseau.|Il voit la boucle, {cou}et il endort un des câbles.|Celui-là {res}reste en réserve.",
    x1: "Voici trois switchs en triangle.|Sans rien faire, ce serait une boucle.|{blo}Le STP a mis ce câble en sommeil.", x2: "Un message part : {va}il n’a qu’un seul chemin.|{ok}Pas de tour, pas de tempête.", x3: "Et si {cas}un câble casse ?|Le STP {rev}réveille celui qui dormait.|{pas}Le message passe encore, par l’autre côté.",
    m1: "À toi ! Quatre switchs, cinq câbles : c’est trop.|Touche les câbles à endormir. Tout le monde doit se parler, sans aucune boucle.", q1: "Dernière question.|Tous les voyants clignotent ensemble, et plus rien ne passe. Quel est le problème ?",
    boucle: "Il reste une boucle : le message tourne en rond.|Endors encore un câble.", coupe: "Un switch est tout seul, plus rien n’arrive jusqu’à lui.|Réveille un câble.", gagne: "Bravo ! Un seul chemin partout,|et deux câbles en réserve pour les mauvais jours.", juste: "Exactement ! Un câble de trop, et pas d’anti-boucle.", faux: "Pas cette fois.|Tous les voyants à la fois : le message passe et repasse partout.", fin: "Retiens ça : deux chemins, c’est bien, à condition qu’un des deux dorme.|À bientôt !"
  }, { jaq: "e2", fx: { sw: "pop", cab: "prise", cab2: "prise", boum: "boum", msg: "saut", cop: "pop", temp: "alarme", cou: "debranche", res: "ok", blo: "outil", va: "saut", ok: "ok", cas: "debranche", rev: "prise", pas: "ok" }, scenes: {
    intro(e, t, s) { y("#e6f5f4"), O(222, 400, "#cde6e2"), Q(58, 182, 1.15, t, s, { salut: e("i1") < 1.4 }); const a = e("boum") > 0; w(190, 70, 190, 190, x(e("cab"), 0.5), a ? K : T, 5), w(270, 70, 270, 190, x(e("cab2"), 0.5), a ? K : L, 5); const i = a ? Math.sin(t * 40) * 1.6 : 0; commut(230 + i, 66, 1.35 * f(e("sw")), "Étage 2", a && t * 5 % 1 < 0.5), commut(230 - i, 190, 1.35 * f(e("sw") - 0.25), "Étage 1", a && t * 5 % 1 > 0.5), a && V(230, 128, f(e("boum")) * 1.2); },
    anim(e, t) { y("#e6f5f4"); const a = e("temp") > 0, i = e("cou") > 0, r = e("tour") > 0; w(100, 80, 100, 190, 1, i ? T : a ? K : T, 5), w(260, 80, 260, 190, r || i ? 1 : 0.0001, i ? "#b9c4da" : a ? K : T, 5, i ? [4, 10] : null), w(100, 80, 260, 80, 1, T, 5), w(100, 190, 260, 190, r || i ? 1 : 0, T, 5);
      const u = e("msg"), l = e("cop"); if (u > 0 && l < 0) g([[180, 20], [104, 70]], q(u, 0.8)); if (l > 0 && !r) g([[100, 80], [100, 184]], q(l, 0.9)), g([[100, 80], [256, 80]], q(l, 0.9)); if (r && !i) { const d = a ? 14 : e("enc") > 0 ? 5 : 1; for (let h = 0; h < d; h++) { const j = (e("tour") * (a ? 0.9 : 0.5) + h / d) % 1; g([[100, 80], [260, 80], [260, 190], [100, 190], [100, 80]], h % 2 && a ? 1 - j : j, a ? 0.75 : 0.95, a ? "#ffd1cc" : "#fff"); } } commut(100, 78, 1.1, "", a && !i && t * 6 % 1 < 0.5), commut(260, 78, 1.1, "", a && !i && t * 6 % 1 > 0.5), commut(260, 190, 1.1 * (r || i ? 1 : 0.0001), "", a && !i && t * 6 % 1 < 0.5), commut(100, 190, 1.1, "", a && !i && t * 6 % 1 > 0.5); e("obs") > 0 && U(180, 30, 112, "STP", e("obs"), R, "#fff", 20); i && (cad(260, 136, f(e("cou")), 1), v("en réserve", 310, 156, 14, R)); a && !i && U(180, 136, 130, "Tempête !", e("temp"), K, "#fff", 20); },
    exemple(e, t) { y("#e6f5f4"); const a = e("cas") > 0, i = e("rev") > 0, r = e("blo") > 0, u = (d, h) => [TRI[d][0], TRI[d][1], TRI[h][0], TRI[h][1]]; w(...u(0, 1), 1, a ? "#e7b3ae" : T, 5, a ? [6, 14] : null), w(...u(0, 2), 1, T, 5), w(...u(1, 2), 1, r && !i ? "#b9c4da" : T, 5, r && !i ? [4, 10] : null); a && V(180, 72, f(e("cas"))); r && !i && cad(226, 134, f(e("blo")), 1);
      const l = e("va"); l > 0 && !a && g([TRI[2], TRI[0], TRI[1]], q(l, 1.8), 0.95); e("ok") > 0 && !a && I(318, 50, f(e("ok"))); const d = e("pas"); d > 0 && (g([TRI[2], TRI[1]], q(d, 1.1), 0.95, "#bff3dc"), I(318, 50, f(d - 1))); TRI.forEach(([h, j], Ie2) => commut(h, j, 1.15, ["Accueil", "Maternité", "Cœur"][Ie2], 0, Ie2 < 2)); },
    question(e, t, s, a) { y("#cfe0fb"), O(222, 400, "#b4cdf4"), Q(76, 176, 1.25, t, s); const i = !a.juste; w(190, 80, 300, 80, 1, i ? K : T, 5), w(190, 80, 245, 180, 1, i ? K : T, 5), w(300, 80, 245, 180, 1, i ? K : "#8fa6cf", 5, i ? null : [4, 10]); [[190, 80], [300, 80], [245, 180]].forEach(([r, u], l) => commut(r, u, 1, "", i && (t * 5 + l * 0.3) % 1 < 0.5)); a.juste && cad(273, 130, f(t - a.t0), 1); }
  }, jeu: { n: { c: [1, 1, 1, 1, 1], m: 0 }, d(e, t, s) { y("#e6f5f4"); CAB.forEach(([a, i], r) => { const u = s.c[r]; w(...CAR[a], ...CAR[i], 1, u ? T : "#b9c4da", u ? 7 : 5, u ? null : [4, 11]), u || cad((CAR[a][0] + CAR[i][0]) / 2, (CAR[a][1] + CAR[i][1]) / 2, 0.9, 1); });
      const a = s.test ? t - s.test.t : -1; if (a >= 0 && s.test.r === "boucle") { const i = [...s.test.b, s.test.b[0]].map((r) => CAR[r]); for (let r = 0; r < 5; r++) g(i, (a * 0.5 + r / 5) % 1, 0.8, "#ffd1cc"); } if (a >= 0 && s.test.r === "gagne") s.test.l.forEach((i) => g(i.map((r) => CAR[r]), q(a, 1.6), 0.85, "#bff3dc")); CAR.forEach(([i, r], u) => commut(i, r, 1.15, "", a >= 0 && s.test.r === "boucle" ? (t * 5 + u * 0.25) % 1 < 0.5 : a >= 0 && s.test.r === "coupe" && s.test.s.includes(u))); s.vif = a >= 0 && a < 5; },
    ui(e) { return `<div class="vl">${CAB.map((a, i) => `<button data-j="${i}" class="v${e.c[i] ? 10 : 0}" aria-pressed="${!e.c[i]}"><b>${["Câble du haut", "Câble de droite", "Câble du bas", "Câble de gauche", "Câble en travers"][i]}</b><span>${e.c[i] ? "actif" : "endormi"}</span></button>`).join("")}</div><button class="go" data-j="ok">Envoyer un message</button>`; },
    touche(e, t) { let a = -1, i = 26; CAB.forEach(([r, u], l) => { const [d, h] = [(CAR[r][0] + CAR[u][0]) / 2, (CAR[r][1] + CAR[u][1]) / 2], j = Math.hypot(d - e, h - t); j < i && (i = j, a = l); }); return a; },
    j(e, t, s) { if (e !== "ok") { t.test = null, t.c[+e] = t.c[+e] ? 0 : 1, s.son(t.c[+e] ? "prise" : "debranche"); return s.maj(); }
      const a = CAB.filter((u, l) => t.c[l]), vu = new Map([[0, [0]]]), file = [0]; let bo = null; const vis = (u, d, ch) => { for (const [h, j] of a) { const z2 = h === u ? j : j === u ? h : -1; if (z2 < 0 || z2 === d) continue; const i2 = ch.indexOf(z2); if (i2 >= 0) { bo = bo || ch.slice(i2); continue; } if (!vu.has(z2)) { vu.set(z2, [...ch, z2]), vis(z2, u, [...ch, z2]); } } }; for (const u of [0, 1, 2, 3]) if (!bo) { vu.clear(), vu.set(u, [u]), vis(u, -1, [u]); } vu.clear(), vu.set(0, [0]); const b0 = bo; bo = null, vis(0, -1, [0]); bo = b0; void file;
      const seuls = [0, 1, 2, 3].filter((u) => !vu.has(u)), r = bo ? "boucle" : seuls.length ? "coupe" : "gagne"; t.test = { t: s.t(), r, b: bo, s: seuls, l: [...vu.values()].filter((u) => u.length > 1) }, s.son("saut"), setTimeout(() => s.son(r === "gagne" ? "ok" : "non"), 900); s.dire(r, r === "gagne"); } },
  rep: [["Une boucle entre les switchs", 1], ["Deux appareils ont la même adresse"], ["Le DNS est en panne"]] });
  /* ---- le pare-feu ---- */
  const REGLE = { coffre: ["Refuser", "visiteurs → coffre", K], pirate: ["Refuser", "wagon 404 → tout", K], tout: ["Autoriser", "tout le monde", R] }, cartes = (L2, a, i, l, n2) => L2.forEach((r, u) => { const [d, h, j] = REGLE[r]; c(a, i + u * 42, l, 36, 8, "#fff"), c(a, i + u * 42, 8, 36, 4, j), v(d, a + 18, i + u * 42 + 11, 13.5, j, 800, "left"), v(h, a + 18, i + u * 42 + 26, 13.5, p, 700, "left"), n2 === u && (o.strokeStyle = L, o.lineWidth = 4, o.beginPath(), o.roundRect(a - 2, i + u * 42 - 2, l + 4, 40, 9), o.stroke()); });
  const murF = (a, i, s, ouv = 0) => b(a, i, s, () => { for (let r = 0; r < 6; r++) for (let u = 0; u < 3; u++) c(-30 + u * 20 + (r % 2 ? 4 : -4), -54 + r * 18, 18, 15, 2, (r + u) % 3 ? "#c8503c" : "#a93c2e"); c(-14, 0, 28, 54, 4, ouv ? "#8ff0c0" : p); });
  cours("mur", "Le pare-feu", "Le gardien qui lit sa liste", "Un pare-feu lit ses règles de haut en bas, et la première qui correspond décide. Ce qui n’est cité nulle part est refusé. L’ordre des lignes change tout.", {
    i1: "Coucou, c’est Inès !|La banque a {ser}un serveur plein de comptes,|et {net}tout Internet devant sa porte.", i2: "Qui laisse-t-on entrer ? Et qui reste dehors ?|C’est le travail {mur}du pare-feu.",
    e1: "Chaque message frappe à une porte, et cette porte a un numéro.|{w443}443 pour le site web. {w3306}3306 pour la base de données.", e2: "Le pare-feu {lis}lit sa liste de haut en bas.|À {prem}la première ligne qui correspond, il décide, et il s’arrête.", e3: "Et si aucune ligne ne correspond ?|{non}Il refuse. C’est une ligne invisible, tout en bas de la liste.",
    x1: "Regarde cette liste. {l1}D’abord : autoriser tout le monde.|{l2}Ensuite : refuser les visiteurs du coffre.", x2: "Un visiteur {arr}avance vers le coffre.|La première ligne dit oui, {oui}et il passe.|{jam}La deuxième n’est jamais lue.", x3: "On {ret}retourne les deux lignes.|Le visiteur {blo}est arrêté,|{pas}et tous les autres passent.",
    m1: "À toi d’écrire la liste. Trois lignes, dans le bon ordre.|Le coffre et le wagon 404 doivent rester fermés, et tous les autres doivent passer.", q1: "Une petite question.|Une liste commence par « autoriser tout le monde ». Que valent les lignes d’en dessous ?",
    rate: "Raté ! « Autoriser tout le monde » est lu trop tôt.|Les lignes d’en dessous ne servent plus à rien.", gagne: "Parfait ! On refuse d’abord les cas précis,|et on autorise le reste à la fin.", juste: "Exactement ! Le gardien s’arrête à la première ligne qui correspond.", faux: "Pas tout à fait.|Le gardien lit de haut en bas, et il s’arrête dès qu’une ligne correspond.", fin: "Retiens ça : le plus précis en haut, le plus général en bas.|À très vite !"
  }, { jaq: "x1", fx: { ser: "pop", net: "pop", mur: "pose", w443: "pop", w3306: "pop", lis: "page", prem: "ok", non: "non", l1: "pop", l2: "pop", arr: "route", oui: "saut", jam: "non", ret: "page", blo: "non", pas: "ok" }, scenes: {
    intro(e, t, s) { y("#e9e4f7"), O(222, 400, "#d5ccee"), Q(58, 182, 1.15, t, s, { salut: e("i1") < 1.4 }), de(312, 130, 1.5 * f(e("ser"))); for (let a = 0; a < 5; a++) { const i = e("net") - a * 0.15; i > 0 && X(148 + Math.sin(t * 2 + a) * 6 - 6, 70 + a * 34, 0.75 * f(i), ["#fff", "#ffd1cc", "#fff", "#cfe0fb", "#ffd1cc"][a]); } murF(228, 128, 1.15 * f(e("mur"))); },
    anim(e, t) { y("#e9e4f7"); const a = e("lis") > 0; a ? N(x(e("lis"), 0.4), () => { const i = e("non") > 0; cartes(["coffre", "tout"], 150, 46, 180, i ? -1 : e("prem") > 0 ? 0 : (e("lis") * 1.4 | 0) % 2); c(150, 130, 180, 36, 8, i ? "#ffe1de" : "#ffffff55"), v(i ? "Tout le reste : refusé" : "…", 240, 148, 14, i ? "#a3212c" : T, 800); Q(66, 170, 1.15, t, true); i && V(340, 148, f(e("non"))); }) : (murF(232, 130, 1.25), de(320, 130, 1.2), [["w443", "443", R, 84, "site web"], ["w3306", "3306", K, 168, "comptes"]].forEach(([i, r, u, l, d]) => { const h = e(i); h > 0 && (U(70, l, 84, r, h, u, "#fff", 19), v(d, 70, l + 29, 14), g([[114, l], [200, l]], q(h - 0.3, 0.8), 0.8)); })); },
    exemple(e, t) { y("#e9e4f7"); const a = e("ret"), i = a > 0, r = i ? ["coffre", "tout"] : ["tout", "coffre"], u = q(a, 0.5); b(242, 88, i ? 0.9 + u * 0.1 : 1, () => { o.translate(-242, -88), e("l1") > 0 && cartes(e("l2") > 0 ? r : ["tout"], 152, 44, 180, e("arr") > 0 && !i ? 0 : e("blo") > 0 ? 0 : e("pas") > 0 ? 1 : -1); }); Ee(44, 200, 0.95), cad(322, 206, 1.4, e("blo") > 0), v("coffre", 322, 232, 14); const l = e("arr"); if (l > 0 && !i) g([[70, 200], [300, 200]], q(l, e("oui") > 0 ? 2.4 : 5), 0.95); e("oui") > 1 && !i && V(322, 176, f(e("oui") - 1)); const d = e("blo"); d > 0 && (g([[70, 200], [180, 200]], q(d, 0.8), 0.95, "#ffd1cc"), V(190, 176, f(d - 0.7))); e("jam") > 0 && !i && U(240, 146, 150, "jamais lue", e("jam"), K, "#fff", 16); const h = e("pas"); h > 0 && (g([[70, 150], [320, 150]], q(h, 1.2), 0.9, "#bff3dc"), I(336, 150, f(h - 1))); },
    question(e, t, s, a) { y("#cfe0fb"), O(222, 400, "#b4cdf4"), Q(76, 176, 1.25, t, s); cartes(a.juste ? ["pirate", "coffre", "tout"] : ["tout", "coffre", "pirate"], 158, 50, 184, 0); a.juste && I(334, 40, f(t - a.t0)); }
  }, jeu: { n: { o: ["tout", "coffre", "pirate"] }, d(e, t, s) { y("#e9e4f7"); const a = s.test ? t - s.test.t : -1, i = s.test && s.test.ok; cartes(s.o, 150, 42, 186, a >= 0 && a < 4 ? i ? Math.min(2, a * 1.2 | 0) : 0 : -1); murF(70, 110, 0.95, a > 1 && !i); v("le gardien", 70, 180, 14); if (a >= 0) { g([[20, 206], [i ? 150 : 320, 206]], q(a, 1.4), 0.9, "#ffd1cc"), (i ? I : V)(i ? 164 : 334, 206, f(a - 1.3)), cad(334, 232, 0.9, i); } s.vif = a >= 0 && a < 4; },
    ui(e) { return `<div class="ann une">${e.o.map((a, i) => `<button data-j="${i}" ${i ? "" : "disabled"} aria-label="${REGLE[a][0]} ${REGLE[a][1]}, monter"><b>${i + 1}. ${REGLE[a][0]} : ${REGLE[a][1]}</b><span>${i ? "↑ monter" : "lue en premier"}</span></button>`).join("")}</div><button class="go" data-j="ok">Ouvrir la porte</button>`; },
    j(e, t, s) { if (e === "ok") { const a = t.o[2] === "tout"; return t.test = { t: s.t(), ok: a }, s.son("saut"), setTimeout(() => s.son(a ? "ok" : "non"), 1300), s.dire(a ? "gagne" : "rate", a); } const a = +e; t.test = null, [t.o[a - 1], t.o[a]] = [t.o[a], t.o[a - 1]], s.son("outil"), s.maj(); } },
  rep: [["Rien : elles ne sont jamais lues", 1], ["Elles sont prioritaires"], ["Elles servent une fois sur deux"]] });
  /* ---- les sauvegardes ---- */
  const LIEUX = [["Le serveur", "ici", "disque"], ["Son miroir", "ici", "disque"], ["Une bande, au placard", "ici", "bande"], ["Un coffre, autre ville", "ailleurs", "disque"], ["Un autre data center", "ailleurs", "nuage"]], PL = [[52, 120], [116, 120], [180, 120], [250, 120], [320, 120]];
  cours("copie", "Les sauvegardes", "Trois copies, dont une loin d’ici", "La règle 3-2-1 : trois copies, sur deux supports différents, dont une ailleurs. Un miroir protège d’un disque cassé, pas d’une erreur ni d’un virus.", {
    i1: "Re-bonjour, c’est Inès !|{dos}Les dossiers d’une clinique tiennent {dis}sur un seul disque.", i2: "Ce soir, {cas}le disque casse.|{vide}Dix ans de dossiers, envolés.",
    e1: "Première idée : {mir}deux disques en miroir.|Tout ce qu’on écrit sur l’un s’écrit sur l’autre. Si l’un casse, {con}l’autre continue.", e2: "Mais un miroir {eff}recopie tout, même les bêtises.|Un virus abîme un disque ? {deux}Les deux sont perdus.", e3: "Alors on suit la règle {t3}3-2-1.|{aa}Trois copies, {bb}sur deux supports différents, {cc}et une ailleurs.",
    x1: "Chaque soir, la clinique {soi}fait une copie,|et la garde {cof}dans un coffre à part.", x2: "Jeudi, {vir}un virus chiffre tout : le serveur, et son miroir.|Le coffre, lui, {ten}n’a pas bougé.", x3: "On prend {mer}la copie de mercredi, {res}et on remet tout en place.|{ok}Un jour perdu. Pas dix ans.",
    m1: "À toi ! Choisis trois endroits pour garder les dossiers,|en respectant la règle 3-2-1.", q1: "Dernière question.|Tes disques sont en miroir, et tu effaces un fichier par erreur. Où le retrouver ?",
    trois: "Il en faut trois, ni plus ni moins.|Compte encore.", support: "Trois disques : si ce modèle a un défaut, tout casse en même temps.|Change un des supports.", ailleurs: "Tout est dans la même pièce.|Une inondation, et il ne reste rien. Mets-en une ailleurs.", gagne: "Parfait ! Trois copies, deux supports, une ailleurs.|Tu peux dormir tranquille.", juste: "Exactement ! Le miroir l’a effacé aussi. La sauvegarde, elle, date d’hier soir.", faux: "Pas cette fois.|Un miroir recopie tout, même quand tu effaces.", fin: "Retiens ça : trois copies, deux supports, une ailleurs.|À bientôt !"
  }, { jaq: "e3", fx: { dos: "pop", dis: "pose", cas: "boum", vide: "non", mir: "pop", con: "ok", eff: "page", deux: "non", t3: "pop", aa: "pop", bb: "pop", cc: "pop", soi: "page", cof: "pose", vir: "alarme", ten: "ok", mer: "outil", res: "route", ok: "ok" }, scenes: {
    intro(e, t, s) { y(S), O(222, 400, "#eab043"), Q(58, 182, 1.15, t, s, { salut: e("i1") < 1.4 }); const a = e("cas") > 0; disque(236, 140, 1.7 * f(e("dis")), k, a); for (let i = 0; i < 4; i++) { const r = e("dos") - i * 0.12, u = e("vide"); r > 0 && b(176 + i * 40, 46 - (u > 0 ? u * (30 + i * 9) : 0), f(r) * (u > 0 ? Math.max(0, 1 - u * 0.7) : 1), () => { c(-13, -16, 26, 32, 3, "#fff"); for (let l = 0; l < 3; l++) c(-8, -9 + l * 7, 16, 3, 1, "#b9c4da"); }); } },
    anim(e, t) { y(S); const a = e("t3") > 0; N(a ? 1 - x(e("t3"), 0.4) : 1, () => { const i = e("con") > 0 && e("eff") < 0, r = e("deux") > 0; disque(120, 130, 1.5, k, i || r, "Disque 1"), disque(240, 130, 1.5 * f(e("mir")), k, r, "Disque 2"), e("mir") > 0 && e("eff") < 0 && v("=", 180, 128, 44, p, 800), i && I(240, 62, f(e("con"))); const u = e("eff"); u > 0 && (g([[120, 60], [240, 60]], q(u - 0.2, 1), 1, "#ffd1cc"), V(120, 60, f(u) * (u < 0.3 ? 1 : 0))); }); a && N(x(e("t3"), 0.4), () => { [["aa", "3", "copies", k], ["bb", "2", "supports", R], ["cc", "1", "ailleurs", L]].forEach(([i, r, u, l], d) => { const h = P(e(i) / 0.5); b(72 + d * 108, 130, f(e("t3") - d * 0.12) * (1 + 0.12 * Math.sin(h * 3.14)), () => { c(-44, -62, 88, 116, 14, l), v(r, 0, -18, 58, "#fff", 800), v(u, 0, 32, 17, "#fff", 800); }); }); }); },
    exemple(e, t) { y(S), c(206, -300, 400, 900, 0, "#eab043"); const a = e("vir") > 0, i = e("res") > 1; disque(58, 110, 1.15, k, a && !i, "Serveur"), disque(134, 110, 1.15, k, a && !i, "Miroir"); const r = f(e("cof")); b(284, 130, r, () => { c(-52, -66, 104, 124, 10, T), c(-44, -58, 88, 108, 6, "#e4eaf4"); ["lundi", "mardi", "mercredi"].forEach((u, l) => { const d = e("mer") > 0 && l === 2; c(-38, -50 + l * 33, 76, 27, 5, d ? L : "#fff"), v(u, 0, -36 + l * 33, 14.5, d ? "#fff" : p); }); }); r > 0.5 && v("coffre", 284, 206, 15); const u = e("soi"); u > 0 && e("cof") < 1.4 && g([[134, 110], [236, 120]], q(u, 1.2), 0.95); e("ten") > 0 && !i && e("mer") < 0 && I(332, 62, f(e("ten"))); const l = e("res"); l > 0 && g([[236, 150], [96, 110]], q(l, 1.1), 0.95, "#bff3dc"); I(96, 44, f(e("ok"))); },
    question(e, t, s, a) { y("#cfe0fb"), O(222, 400, "#b4cdf4"), Q(76, 176, 1.25, t, s); disque(200, 120, 1.1, k, 0), disque(268, 120, 1.1, k, 0), v("=", 234, 118, 30, p, 800); a.juste ? b(322, 190, f(t - a.t0), () => { c(-24, -24, 48, 44, 6, T), c(-18, -18, 36, 32, 3, "#fff"), I(0, -2, 0.9); }) : v("?", 322, 190, 44, L, 800); }
  }, jeu: { n: { c: [0, 0, 0, 0, 0] }, d(e, t, s) { y(S), c(218, -300, 500, 900, 0, "#eab043"), v("Ici", 116, 30, 17, p, 800), v("Ailleurs", 288, 30, 17, p, 800); const a = s.test ? t - s.test.t : -1, i = s.test && s.test.r; PL.forEach(([r, u], l) => { const d = s.c[l], h = d && a >= 0 && i !== "gagne" ? Math.sin(t * 30) * 1.5 : 0; N(d ? 1 : 0.35, () => { l === 2 ? b(r + h, u, 1, () => { c(-27, -20, 54, 40, 6, p), c(-22, -15, 44, 30, 3, "#e4eaf4"), M(-10, 0, 8, T), M(10, 0, 8, T), v("Bande", 0, 36, 14); }) : disque(r + h, u, 0.95, l > 2 ? L : k, 0, ["Serveur", "Miroir", "", "Coffre", "Data center"][l]); }); d && a < 0 && I(r + 22, u - 28, 0.7); }); a >= 0 && (i === "gagne" ? I : V)(180, 212, f(a) * 1.3); s.vif = a >= 0 && a < 2.5; },
    ui(e) { return `<div class="vl">${LIEUX.map((a, i) => `<button data-j="${i}" class="v${e.c[i] ? 20 : 0}" aria-pressed="${!!e.c[i]}"><b>${a[0]}</b><span>${a[2]}, ${a[1]}</span></button>`).join("")}</div><button class="go" data-j="ok">Vérifier</button>`; },
    touche(e, t) { return PL.findIndex(([a, i]) => Math.hypot(a - e, i - t) < 34); },
    j(e, t, s) { if (e !== "ok") { t.test = null, t.c[+e] = t.c[+e] ? 0 : 1, s.son(t.c[+e] ? "pose" : "debranche"); return s.maj(); } const a = LIEUX.filter((r, u) => t.c[u]), i = a.length !== 3 ? "trois" : new Set(a.map((r) => r[2])).size < 2 ? "support" : a.every((r) => r[1] === "ici") ? "ailleurs" : "gagne"; t.test = { t: s.t(), r: i }, s.son(i === "gagne" ? "ok" : "non"), s.dire(i, i === "gagne"); } },
  rep: [["Dans la sauvegarde d’hier soir", 1], ["Dans le deuxième disque du miroir"], ["Dans le câble"]] });
  const _e = (e, t) => {
    const s = o;
    o = t.getContext("2d");
    const a = pe[e], i = $(e), r = i.ch.find(([, h]) => h.includes(a.jaq)), u = re(e)[r[0]], l = i.p[a.jaq], d = l.a + l.d + 0.2;
    Ne(t) && a.scenes[r[0]]((h) => u[h] == null ? -9 : d - u[h], 1, false, {}), n && (o = s);
  };
  return { L: Object.keys(pe).map((e) => ({ id: e, n: $(e).titre, s: $(e).sous })), open: Fe, fermer: () => ce(), still: _e, FIN: Te, get etat() {
    return n && { ch: n.ch, T: +n.T.toFixed(2), run: n.run, clip: n.clip, voix: !!be(), fini: n.fini, txt: n.txt, aud: m && { t: +m.currentTime.toFixed(2), p: m.paused, m: m.error && m.error.code } };
  }, aller(e) {
    n && (n.clip = null, n.debut = true, n.run = false, z(), n.T = e, n.stop = n.B[3].f, n.ch = -1, ve(), n.sale = true);
  }, B: he, rep: re };
})();
