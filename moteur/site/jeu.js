// Analyse de la spé : fiches de jeu (rédigées d'après les guides WoW Forever d'Icy Veins, Method et Timesaver,
// reformulées) et comparaison avec les meilleurs joueurs du monde de la même spé (window.REFS_JEU).
window.FICHES_JEU = {
  "Druid-Restoration": {
    resume: "HoT au cœur du jeu : Rejuvenation et Regrowth entretenus sur les tanks, Regrowth sur les joueurs blessés, Wild Growth quand un groupe entier est touché. Omen of Clarity rend le prochain sort gratuit : à garder pour un sort cher.",
    procs: { "Clearcasting": { bons: ["Regrowth", "Wild Growth", "Tranquility", "Hurricane"], conseil: "Dépenser Clearcasting sur Regrowth rang max, Wild Growth ou Tranquility. Pendant les temps morts, lancer Wrath rang 1 pour provoquer des procs." } },
    eviter: { "Healing Touch": "faible et cher dans Forever : à réserver à Nature's Swiftness en urgence" },
    rangs: { "Rejuvenation": "rang 8 pour l'entretien, rang max sur un tank qui prend très cher", "Regrowth": "rang max pour l'entretien, avec le rang 7 sous la main pour les cibles moins en danger" },
    utilitaires: ["Remove Curse", "Abolish Poison", "Rebirth", "Innervate", "Barkskin", "Mark of the Wild", "Gift of the Wild", "Thorns", "Faerie Fire", "Insect Swarm", "Moonfire", "Wrath", "Starfire", "Elune's Light"],
    conseils: ["Insect Swarm sur le boss si personne d'autre ne le pose (moins de toucher pour le boss).", "Innervate sur soi vers le milieu de la barre de mana, ou sur un autre soigneur.", "Swiftmend en urgence, sur une cible qui a déjà Rejuvenation ou Regrowth."],
  },
  "Priest-Holy": {
    resume: "Renew sur le tank, Prayer of Mending dès qu'il est prêt, Greater Heal comme soin principal (rangs 2 à 3 quand les dégâts sont réguliers, rang max en danger), Prayer of Healing quand le groupe est bas. Alterner les soins grâce à Litany of Light.",
    procs: { "Inner Focus": { bons: ["Greater Heal", "Prayer of Healing"], conseil: "Inner Focus dès qu'il est prêt, sur un Greater Heal rang max ou un Prayer of Healing : le garder pour une urgence gaspille de la mana." } },
    eviter: {},
    rangs: { "Greater Heal": "rangs 2 à 3 sur les dégâts réguliers, rang max (4) pour le vrai danger", "Flash Heal": "baisser le rang de Flash Heal économise peu" },
    utilitaires: ["Dispel Magic", "Abolish Disease", "Cure Disease", "Fear Ward", "Fade", "Power Word: Fortitude", "Prayer of Fortitude", "Prayer of Spirit", "Divine Spirit", "Prayer of Shadow Protection", "Shadow Protection", "Inner Fire", "Smite", "Holy Fire", "Shadow Word: Pain"],
    conseils: ["Prayer of Mending sur le tank dès qu'il est disponible.", "Power Word: Shield sur le tank quand il reste de la mana.", "Flash Heal seulement quand le tank va mourir."],
  },
  "Paladin-Holy": {
    resume: "Oath of Light sur le tank avant le pull, Flash of Light comme soin par défaut (le plus efficace), Holy Light après un proc Infusion of Light ou avec Divine Favor, Holy Shock quand le tank mourrait avant un Holy Light. En groupe : Light's Vigil puis Holy Shock sur la même cible.",
    procs: { "Infusion of Light": { bons: ["Holy Light"], conseil: "Après un crit de Holy Shock ou Flash of Light, Holy Light se lance plus vite : en profiter tant que le proc dure." },
             "Divine Favor": { bons: ["Holy Light", "Flash of Light", "Holy Shock"], conseil: "Divine Favor garantit un crit : sur un Holy Light, avec le remboursement d'Illumination." } },
    entretien: { "Oath of Light": 0.9 },
    eviter: {},
    rangs: {},
    utilitaires: ["Cleanse", "Purify", "Blessing of Wisdom", "Greater Blessing of Wisdom", "Blessing of Kings", "Greater Blessing of Kings", "Blessing of Might", "Greater Blessing of Might", "Blessing of Salvation", "Greater Blessing of Salvation", "Blessing of Light", "Blessing of Protection", "Divine Shield", "Lay on Hands", "Seal of Wisdom", "Judgement", "Hammer of Justice"],
    conseils: ["Seal of Wisdom sur soi et Judgement pour la mana (Sanctified Judgement rend une partie du coût).", "Lay on Hands en tout dernier recours."],
  },
  "Shaman-Restoration": {
    resume: "Riptide sur le tank (ou le joueur le plus touché), Healing Wave comme soin principal sur le tank, Chain Heal dès que deux joueurs sont blessés, lancé sur la cible de Riptide pour le bonus. Water Shield toujours actif.",
    procs: { "Nature's Swiftness": { bons: ["Healing Wave"], conseil: "Nature's Swiftness avec un Healing Wave rang max sur un tank qui va mourir, jamais sur un petit soin." } },
    entretien: { "Water Shield": 0.9 },
    eviter: {},
    rangs: { "Healing Wave": "rangs plus bas quand les dégâts sont légers, rang max quand le tank est très bas", "Chain Heal": "rangs plus bas sur les longs combats pour économiser la mana" },
    utilitaires: ["Mana Tide Totem", "Mana Spring Totem", "Healing Stream Totem", "Strength of Earth Totem", "Windfury Totem", "Grace of Air Totem", "Tranquil Air Totem", "Poison Cleansing Totem", "Disease Cleansing Totem", "Tremor Totem", "Purge", "Cure Poison", "Cure Disease", "Earth Shock", "Lightning Bolt", "Call of the Elements", "Totemic Projection"],
    conseils: ["Mana Tide Totem vers 80 % de mana, quand il ne fera déborder personne.", "Chain Heal lancé directement sur la cible de Riptide : sinon le bonus de 50 % est perdu."],
  },
  // Fiches courtes pour les DPS (procs et entretien) ; la comparaison avec les meilleurs vaut pour toutes les spés.
  "Mage-*": { procs: { "Clearcasting": { bons: ["Fireball", "Frostbolt", "Arcane Missiles", "Pyroblast", "Arcane Explosion", "Blizzard", "Flamestrike"], conseil: "Clearcasting (Arcane Concentration) : sur le sort le plus cher de la rotation." }, "Presence of Mind": { bons: ["Pyroblast", "Fireball", "Frostbolt"], conseil: "Presence of Mind avec un gros sort à incantation." } } },
  "Warlock-*": { procs: { "Shadow Trance": { bons: ["Shadow Bolt"], conseil: "Shadow Trance (Nightfall) : Shadow Bolt instantané, à lancer avant qu'il expire." } } },
  "Shaman-Elemental": { procs: { "Clearcasting": { bons: ["Lightning Bolt", "Chain Lightning"], conseil: "Clearcasting (Elemental Focus) : sur Lightning Bolt ou Chain Lightning." } } },
  "Druid-Balance": { procs: { "Clearcasting": { bons: ["Starfire", "Wrath", "Moonfire", "Hurricane", "Insect Swarm"], conseil: "Clearcasting : sur Starfire de préférence." } }, entretien: { "Moonkin Form": 0.9 } },
  "Rogue-*": { entretien: { "Slice and Dice": 0.8 } },
  "Warrior-*": { entretien: { "Battle Shout": 0.9 } },
  "Priest-Shadow": { entretien: { "Inner Fire": 0.9 } },
};

(function () {
  const lien = (id, txt) => `<a class="ws" href="https://www.wowhead.com/forever/spell=${id}" target="_blank" rel="noopener" data-wowhead="spell=${id}&domain=forever">${txt}</a>`;
  const pct = (v) => (v == null ? "—" : Math.round(100 * v) + "\u00a0%");
  const n1 = (v) => (v == null ? "—" : (Math.round(v * 10) / 10).toString().replace(".", ","));
  const fiche = (classe, spe) => window.FICHES_JEU[`${classe}-${spe}`] || window.FICHES_JEU[`${classe}-*`] || null;

  // Somme des pulls d'un joueur et référence moyenne des boss concernés (pondérée par la durée).
  function cumuler(x) {
    const P = x.pulls.filter((q) => q.jeu);
    if (!P.length) return null;
    const moi = { d: 0, total: 0, sorts: {}, procs: {}, entretien: {} }, entDur = {};
    const refs = [];
    for (const q of P) {
      const J = q.jeu;
      moi.d += J.d; moi.total += J.total || 0;
      for (const [nom, s] of Object.entries(J.sorts)) {
        const y = (moi.sorts[nom] ||= { n: 0, r: {}, m: 0 });
        y.n += s.n; y.m += s.m || 0;
        for (const [id, k] of Object.entries(s.r || {})) y.r[id] = (y.r[id] || 0) + k;
      }
      for (const [nom, p] of Object.entries(J.procs || {})) {
        const y = (moi.procs[nom] ||= { gagnes: 0, depenses: {}, perdus: 0 });
        y.gagnes += p.gagnes; y.perdus += p.perdus;
        for (const [s, k] of Object.entries(p.depenses)) y.depenses[s] = (y.depenses[s] || 0) + k;
      }
      for (const [nom, u] of Object.entries(J.entretien || {})) { entDur[nom] = (entDur[nom] || 0) + u * J.d; }
      const R = (window.REFS_JEU || {})[`${q.enc}|${q.diff}|${x.classe}|${q.spe || x.spe}`];
      if (R) refs.push({ R, poids: J.d });
    }
    for (const [nom, v] of Object.entries(entDur)) moi.entretien[nom] = v / moi.d;
    // Référence combinée.
    let ref = null;
    if (refs.length) {
      const W = refs.reduce((s, r) => s + r.poids, 0);
      ref = { n: Math.max(...refs.map((r) => r.R.n)), joueurs: refs.flatMap((r) => r.R.joueurs || []), sorts: {}, procs: {}, entretien: {} };
      const noms = new Set(refs.flatMap((r) => Object.keys(r.R.sorts)));
      for (const nom of noms) {
        const L = refs.map((r) => ({ s: r.R.sorts[nom], w: r.poids / W, n: r.R.n }));
        const moyenne = (k) => L.reduce((a, o) => a + (o.s?.[k] || 0) * o.w, 0);
        const principal = L.filter((o) => o.s?.rang).sort((a, b) => b.w - a.w)[0]?.s;
        ref.sorts[nom] = { cpm: moyenne("cpm"), part: moyenne("part"), usage: L.reduce((a, o) => a + ((o.s?.utilisent || 0) / o.n) * o.w, 0), rang: principal?.rang, rangPart: principal?.rangPart };
      }
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.procs || {})))) {
        const L = refs.map((r) => ({ p: r.R.procs[nom], w: r.poids / W })).filter((o) => o.p);
        const dep = {};
        for (const o of L) for (const [s, k] of Object.entries(o.p.depenses || {})) dep[s] = (dep[s] || 0) + k * o.w;
        ref.procs[nom] = { parMin: L.reduce((a, o) => a + (o.p.parMin || 0) * o.w, 0), perdus: L.reduce((a, o) => a + (o.p.perdus || 0) * o.w, 0), depenses: dep };
      }
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.entretien || {})))) ref.entretien[nom] = refs.reduce((a, r) => a + (r.R.entretien?.[nom] || 0) * (r.poids / W), 0);
    }
    return { moi, ref, nbPulls: P.length };
  }

  window.analyseSpe = function (x) {
    const C = cumuler(x);
    const F = fiche(x.classe, x.spe);
    if (!C) return `<div class="spe"><h5>Analyse de la spé</h5><p class="muted">Pas encore de données de jeu pour ce joueur : elles sont relevées sur les combats de plus de 45 secondes analysés depuis cette version.</p></div>`;
    const { moi, ref } = C, min = moi.d / 60, points = [], bons = [];
    const cpm = (nom) => (moi.sorts[nom]?.n || 0) / min;
    const part = (nom) => (moi.total ? (moi.sorts[nom]?.m || 0) / moi.total : 0);
    const util = new Set(F?.utilitaires || []);

    // Procs : dépensés sur les bons sorts, perdus.
    for (const [nom, p] of Object.entries(moi.procs)) {
      if (!p.gagnes) continue;
      const regle = F?.procs?.[nom];
      const dep = Object.values(p.depenses).reduce((a, k) => a + k, 0);
      const surBons = regle ? Object.entries(p.depenses).filter(([s]) => regle.bons.includes(s)).reduce((a, [, k]) => a + k, 0) : null;
      const perdus = p.perdus / p.gagnes;
      const R = ref?.procs?.[nom];
      const detail = Object.entries(p.depenses).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([s, k]) => `${s} ${k}`).join(", ");
      const txt = `<b>${nom}</b> : ${p.gagnes} gagné${p.gagnes > 1 ? "s" : ""}, ${dep} dépensé${dep > 1 ? "s" : ""}${detail ? ` (${detail})` : ""}, ${p.perdus} perdu${p.perdus > 1 ? "s" : ""} (${pct(perdus)}${R?.perdus != null ? `, les meilleurs : ${pct(R.perdus)}` : ""})`;
      if (perdus > Math.max(0.25, (R?.perdus ?? 0) + 0.15)) points.push(`${txt}. Trop de procs perdus.${regle ? " " + regle.conseil : ""}`);
      else if (regle && dep && surBons / dep < 0.6) points.push(`${txt}. Seulement ${pct(surBons / dep)} dépensés sur ${regle.bons.slice(0, 3).join(", ")}. ${regle.conseil}`);
      else bons.push(txt);
    }
    // Entretien.
    for (const [nom, cible] of Object.entries(F?.entretien || {})) {
      const u = moi.entretien[nom] ?? 0, R = ref?.entretien?.[nom];
      const txt = `<b>${nom}</b> actif ${pct(u)} du combat${R != null ? ` (les meilleurs : ${pct(R)})` : ""}`;
      if (u < Math.min(cible, (R ?? cible)) - 0.1) points.push(`${txt}. ${R != null && R < cible ? "Les meilleurs le gardent plus longtemps." : "À garder actif en permanence."}`); else bons.push(txt);
    }
    // Sorts à éviter.
    for (const [nom, pourquoi] of Object.entries(F?.eviter || {})) {
      const c = cpm(nom), R = ref?.sorts?.[nom];
      if (c >= 0.5 && c > (R?.cpm || 0) * 2 + 0.3) points.push(`<b>${nom}</b> lancé ${n1(c)} fois par minute${R ? ` (les meilleurs : ${n1(R.cpm)})` : ""} : ${pourquoi}.`);
    }
    // Comparaison des sorts avec les meilleurs.
    const lignes = [];
    if (ref) {
      const noms = new Set([...Object.keys(ref.sorts).filter((n) => ref.sorts[n].usage >= 0.5 && (ref.sorts[n].cpm >= 0.2 || ref.sorts[n].part >= 0.03)),
        ...Object.keys(moi.sorts).filter((n) => cpm(n) >= 0.3 || part(n) >= 0.03)]);
      for (const nom of noms) {
        const R = ref.sorts[nom] || { cpm: 0, part: 0, usage: 0 };
        const c = cpm(nom), pa = part(nom), r = moi.sorts[nom]?.r || {};
        const monRang = Object.entries(r).sort((a, b) => b[1] - a[1])[0]?.[0];
        let note = "";
        if (!util.has(nom)) {
          if (R.usage >= 0.66 && R.cpm >= 0.4 && c === 0) { note = "jamais lancé"; points.push(`<b>${nom}</b> : jamais lancé, alors que ${pct(R.usage)} des meilleurs l'utilisent (${n1(R.cpm)} par minute).`); }
          else if (R.cpm >= 0.5 && c < R.cpm * 0.5) { note = "beaucoup moins"; points.push(`<b>${nom}</b> : ${n1(c)} par minute, les meilleurs ${n1(R.cpm)}.`); }
          else if (R.cpm < 0.15 && c >= 1 && !(F?.eviter || {})[nom]) note = "rare chez les meilleurs";
        }
        let rangTxt = "";
        if (monRang && R.rang && +monRang !== +R.rang && (R.rangPart || 0) >= 0.6) {
          rangTxt = `${lien(monRang, "toi")} / ${lien(R.rang, "eux")}`;
          points.push(`<b>${nom}</b> : tu lances surtout ${lien(monRang, "ce rang")}, ${pct(R.rangPart)} des meilleurs utilisent surtout ${lien(R.rang, "celui-ci")} (survolez pour voir le rang).${F?.rangs?.[nom] ? ` Guide : ${F.rangs[nom]}.` : ""}`);
        } else if (monRang) rangTxt = lien(monRang, "même rang");
        lignes.push({ nom, c, R, pa, rangTxt, note, poids: Math.max(pa, R.part || 0) });
      }
      lignes.sort((a, b) => b.poids - a.poids || b.c - a.c);
    }
    const tableau = lignes.length ? `<table class="nd-pulls spe-sorts"><thead><tr><th>Sort</th><th class="n">Par minute</th><th class="n">Les meilleurs</th><th class="n">Part</th><th class="n">Les meilleurs</th><th>Rang</th><th></th></tr></thead><tbody>${lignes.slice(0, 14).map((l) => `<tr${util.has(l.nom) ? ' class="util"' : ""}><td>${l.nom}</td><td class="n">${n1(l.c)}</td><td class="n muted">${n1(l.R.cpm)}</td><td class="n">${pct(l.pa)}</td><td class="n muted">${pct(l.R.part)}</td><td>${l.rangTxt}</td><td class="muted">${l.note}</td></tr>`).join("")}</tbody></table>` : "";
    const qui = ref ? `Comparé à ${ref.n} des meilleurs ${x.classe} ${x.spe} du monde sur ${C.nbPulls > 1 ? "les mêmes boss" : "le même boss"}, au stuff proche${ref.joueurs.length ? ` (${[...new Set(ref.joueurs.map((j) => j.nom))].slice(0, 6).join(", ")})` : ""}.` : "Référence des meilleurs joueurs pas encore calculée pour cette spé et ce boss : elle arrive au fil des passages (calcul complet le mercredi matin). En attendant, seuls les points de la fiche sont vérifiés.";
    return `<div class="spe">
      <h5>Analyse de la spé</h5>
      ${F?.resume ? `<p class="spe-resume">${F.resume}</p>` : ""}
      <p class="muted small">${qui} Sur ${C.nbPulls} pull${C.nbPulls > 1 ? "s" : ""}, ${Math.round(min)} min de combat. Cette analyse n'entre pas dans la note pour l'instant.</p>
      ${points.length ? `<div class="spe-bloc ko"><b>À travailler</b><ul>${points.map((t) => `<li>${t}</li>`).join("")}</ul></div>` : ""}
      ${bons.length ? `<div class="spe-bloc ok"><b>Bien fait</b><ul>${bons.map((t) => `<li>${t}</li>`).join("")}</ul></div>` : ""}
      ${!points.length && !bons.length && ref ? `<p class="ok-mecas">✓ Aucun écart notable avec les meilleurs.</p>` : ""}
      ${tableau}
      ${F?.conseils?.length ? `<p class="muted small">Rappels du guide : ${F.conseils.join(" ")}</p>` : ""}
    </div>`;
  };
})();
