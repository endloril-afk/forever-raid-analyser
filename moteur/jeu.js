// Analyse du jeu de chaque joueur (toutes spés) : sorts lancés avec leurs rangs, procs (gagnés, dépensés sur quel sort,
// perdus), buffs à entretenir. Les mêmes calculs servent pour nos joueurs et pour les meilleurs joueurs du monde
// de la même spé, qui servent de référence.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

// Procs et effets « prochain sort » : un buff gagné puis dépensé par un sort (ou perdu à expiration).
export const PROCS = {
  "Clearcasting": 15, // druide, mage, chaman : Omen of Clarity, Arcane Concentration, Elemental Focus
  "Inner Focus": 0,
  "Infusion of Light": 15,
  "Divine Favor": 0,
  "Nature's Swiftness": 0,
  "Shadow Trance": 10, // démoniste : Nightfall, à dépenser sur Shadow Bolt
  "Nightfall": 10,
  "Presence of Mind": 0,
  "Missile Barrage": 15, // mage : à dépenser sur Arcane Missiles
  "Fingers of Frost": 15, // mage givre : à dépenser sur Ice Lance
  "Heating Up": 0, // mage : Pyroblast à 3 charges
  "Eclipse": 0, // druide équilibre : charges dépensées sur Starfire
  "Cold Blood": 0,
};
// Buffs à garder actifs (sur soi, ou posés par le joueur sur un allié pour Oath of Light).
export const ENTRETIEN = ["Water Shield", "Lightning Shield", "Inner Fire", "Slice and Dice", "Oath of Light", "Battle Shout", "Flurry", "Enrage", "Seal of Wisdom", "Moonkin Form",
  "Shadowform", "Aspect of the Hawk", "Aspect of the Beast", "Demon Armor", "Soul Link", "Ice Barrier", "Mage Armor", "Ice Armor", "Seal of Righteousness", "Seal of Command"];
// Buffs reçus d'un autre joueur (ils changent beaucoup le résultat : à comparer à conditions égales).
export const EXTERNES = ["Innervate", "Power Infusion", "Bloodlust", "Heroism", "Mana Tide", "Mana Tide Totem", "Blessing of Sacrifice", "Pain Suppression", "Symbol of Hope"];
// DoTs et affaiblissements posés par le joueur sur la cible : temps de présence sur la cible la plus couverte.
export const DOTS = ["Corruption", "Bane of Agony", "Bane of Doom", "Siphon Life", "Immolate", "Curse of the Elements", "Curse of Recklessness", "Demonic Brand",
  "Shadow Word: Pain", "Devouring Plague", "Vampiric Embrace", "Insect Swarm", "Moonfire", "Faerie Fire", "Flame Shock", "Serpent Sting", "Hunter's Mark",
  "Rend", "Sunder Armor", "Rupture", "Garrote", "Death Mark", "Rip", "Rake", "Lacerate", "Expose Armor", "Winter's Chill", "Improved Scorch", "Fire Vulnerability",
  "Judgement of the Crusader", "Seal of the Crusader", "Demoralizing Shout", "Demoralizing Roar", "Thunder Clap"];
const SUIVIS = [...Object.keys(PROCS), ...ENTRETIEN, ...EXTERNES];
// Filtre Warcraft Logs (guillemets doubles : certains noms ont une apostrophe) ; à échapper avec esc() dans une requête.
export const FILTRE_BUFFS = `ability.name in (${SUIVIS.map((n) => `"${n}"`).join(", ")})`;
export const FILTRE_DOTS = `ability.name in (${DOTS.map((n) => `"${n}"`).join(", ")})`;
// Les journaux de Forever donnent parfois le rang dans le nom (« Regrowth (Rank 9) ») : on compte par sort.
export const base = (n) => (n || "").replace(/ \(Rank \d+\)$/, "");
// Les noms des buffs et affaiblissements portent souvent leur rang (« Flame Shock (Rank 5) ») : un filtre par nom les rate.
// On filtre donc par identifiant, à partir de la liste des sorts du rapport (masterData).
export const filtreIds = (AB, noms) => {
  const set = new Set(noms);
  const ids = Object.values(AB).filter((a) => set.has(base(a.name))).map((a) => a.gameID);
  return ids.length ? `ability.id in (${ids.join(", ")})` : "ability.id = -1";
};
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

const DUREE_MIN = 45000; // pulls trop courts ignorés (ms)

// Construit l'analyse d'un joueur à partir des événements de son combat.
//   casts : événements « cast » du joueur ; buffs : événements de buffs suivis dont il est la source ;
//   recus : buffs suivis posés sur lui ; dots : affaiblissements qu'il pose sur les ennemis ;
//   montants : abilities de sa ligne de tableau (dégâts ou soins) ; AB : gameID → {name, icon}
// Chaque sort : n lancers, r lancers par identifiant (rang), m montant, i icône, o objet (potion, rune, bijou…), t1 1er lancer (s).
export function analyserJoueur({ casts, buffs, recus = [], dots = [], montants, AB, debut, fin, id }) {
  const duree = Math.max(1, fin - debut);
  const sorts = {};
  for (const e of casts) {
    const ab = AB[e.abilityGameID];
    const nom = base(ab?.name) || `Sort ${e.abilityGameID}`;
    const s = (sorts[nom] ||= { n: 0, r: {} });
    s.n++;
    s.r[e.abilityGameID] = (s.r[e.abilityGameID] || 0) + 1;
    if (ab?.icon && !s.i) s.i = ab.icon;
    if (/^inv_/.test(ab?.icon || "")) s.o = 1;
    if (s.t1 == null) s.t1 = Math.round((e.timestamp - debut) / 1000);
  }
  let total = 0;
  for (const a of montants || []) total += a.total || 0;
  for (const a of montants || []) if (a.total) { const s = (sorts[base(a.name)] ||= { n: 0, r: {} }); s.m = (s.m || 0) + a.total; if (a.abilityIcon && !s.i) s.i = a.abilityIcon; }

  // Procs : appliqué → retiré. Dépensé si un sort du joueur est lancé dans les 300 ms, perdu sinon.
  const procs = {};
  const ouverts = {};
  const castsT = casts.map((e) => ({ t: e.timestamp, nom: base(AB[e.abilityGameID]?.name) || `Sort ${e.abilityGameID}` }));
  const sortProche = (t) => {
    let best = null;
    for (const c of castsT) { const d = Math.abs(c.t - t); if (d <= 300 && (!best || d < best.d)) best = { d, nom: c.nom }; }
    return best?.nom || null;
  };
  // Entretien : intervalles où le buff est actif.
  const actifs = {}, intervalles = {};
  for (const e of buffs.sort((a, b) => a.timestamp - b.timestamp)) {
    const nom = base(AB[e.abilityGameID]?.name);
    if (!nom) continue;
    if (nom in PROCS && e.targetID === id) {
      const p = (procs[nom] ||= { gagnes: 0, depenses: {}, perdus: 0, ecrases: 0 });
      if (e.type === "applybuff") { p.gagnes++; ouverts[nom] = e.timestamp; }
      else if (e.type === "refreshbuff") { p.gagnes++; p.ecrases++; ouverts[nom] = e.timestamp; }
      else if (e.type === "removebuff") {
        const s = sortProche(e.timestamp);
        if (s) p.depenses[s] = (p.depenses[s] || 0) + 1; else p.perdus++;
        delete ouverts[nom];
      }
    }
    if (ENTRETIEN.includes(nom)) {
      const k = nom + ">" + e.targetID;
      if ((e.type === "applybuff" || e.type === "refreshbuff") && actifs[k] == null) actifs[k] = e.timestamp;
      else if (e.type === "removebuff") { (intervalles[nom] ||= []).push([actifs[k] ?? debut, e.timestamp]); delete actifs[k]; }
    }
  }
  for (const [k, t] of Object.entries(actifs)) (intervalles[k.split(">")[0]] ||= []).push([t, fin]);
  const couverture = (iv) => {
    iv.sort((a, b) => a[0] - b[0]);
    let couvert = 0, cur = null;
    for (const [a0, b0] of iv) {
      const a = Math.max(a0, debut), b = Math.min(b0, fin);
      if (b <= a) continue;
      if (!cur || a > cur[1]) { if (cur) couvert += cur[1] - cur[0]; cur = [a, b]; } else cur[1] = Math.max(cur[1], b);
    }
    if (cur) couvert += cur[1] - cur[0];
    return Math.round((couvert / duree) * 1000) / 1000;
  };
  const entretien = {};
  for (const [nom, iv] of Object.entries(intervalles)) entretien[nom] = couverture(iv);

  // Buffs reçus d'un autre joueur : nombre d'applications et temps actif (s).
  const externes = {};
  const ouvertsR = {};
  for (const e of recus.sort((a, b) => a.timestamp - b.timestamp)) {
    const nom = base(AB[e.abilityGameID]?.name);
    if (!nom || e.sourceID === id || !EXTERNES.includes(nom)) continue;
    const x = (externes[nom] ||= { n: 0, s: 0 });
    if (e.type === "applybuff") { x.n++; ouvertsR[nom] = e.timestamp; }
    else if (e.type === "removebuff") { x.s += (e.timestamp - (ouvertsR[nom] ?? debut)) / 1000; delete ouvertsR[nom]; }
  }
  for (const [nom, t] of Object.entries(ouvertsR)) externes[nom].s += (fin - t) / 1000;
  for (const x of Object.values(externes)) x.s = Math.round(x.s);

  // DoTs : intervalles par cible, on garde la cible la mieux couverte.
  const dotsIv = {}, dotsOuv = {};
  for (const e of dots.sort((a, b) => a.timestamp - b.timestamp)) {
    const nom = base(AB[e.abilityGameID]?.name);
    if (!nom) continue;
    const k = nom + ">" + e.targetID + "." + (e.targetInstance || 0);
    if ((e.type === "applydebuff" || e.type === "applydebuffstack" || e.type === "refreshdebuff") && dotsOuv[k] == null) dotsOuv[k] = e.timestamp;
    else if (e.type === "removedebuff") { ((dotsIv[nom] ||= {})[k] ||= []).push([dotsOuv[k] ?? debut, e.timestamp]); delete dotsOuv[k]; }
  }
  for (const [k, t] of Object.entries(dotsOuv)) ((dotsIv[k.split(">")[0]] ||= {})[k] ||= []).push([t, fin]);
  const dotsU = {};
  for (const [nom, cibles] of Object.entries(dotsIv)) dotsU[nom] = Math.max(...Object.values(cibles).map(couverture));

  return { d: Math.round(duree / 100) / 10, total, sorts, procs, entretien, externes, dots: dotsU };
}

// Données de jeu de tous les joueurs d'un combat (une requête, deux listes d'événements, avec pagination).
export async function jeuDuCombat(wcl, code, f, AB, acteurs, tables) {
  if (f.endTime - f.startTime < DUREE_MIN) return null;
  const tous = async (dataType, filtre, hostilite = "Friendlies") => {
    let start = f.startTime, out = [];
    for (let page = 0; page < 5 && start != null; page++) {
      const r = await wcl.gql(`query { reportData { report(code: "${code}") { events(fightIDs: [${f.id}], startTime: ${start}, endTime: ${f.endTime}, dataType: ${dataType}, hostilityType: ${hostilite}, filterExpression: "${esc(filtre)}", limit: 10000) { data nextPageTimestamp } } } }`);
      const ev = r.reportData?.report?.events;
      out = out.concat(ev?.data || []);
      start = ev?.nextPageTimestamp ?? null;
    }
    return out;
  };
  const casts = await tous("Casts", 'type = "cast"');
  const buffs = await tous("Buffs", filtreIds(AB, SUIVIS));
  const dots = await tous("Debuffs", filtreIds(AB, DOTS), "Enemies");
  const parActeur = (L, champ) => { const m = {}; for (const e of L) (m[e[champ]] ||= []).push(e); return m; };
  const C = parActeur(casts, "sourceID"), B = parActeur(buffs, "sourceID"), R = parActeur(buffs, "targetID"), D = parActeur(dots, "sourceID");
  const res = {};
  for (const [id, a] of Object.entries(acteurs)) {
    if (!C[id]) continue;
    const ligne = (t) => (tables?.[t]?.entries || tables?.[t]?.data?.entries || []).find((e) => e.name === a.nom);
    const montants = (ligne("hl")?.total || 0) > (ligne("dd")?.total || 0) ? ligne("hl")?.abilities : ligne("dd")?.abilities;
    res[a.nom] = analyserJoueur({ casts: C[id], buffs: B[id] || [], recus: R[id] || [], dots: D[id] || [], montants, AB, debut: f.startTime, fin: f.endTime, id: +id });
  }
  return res;
}

// ── Référence : les meilleurs joueurs du monde de la même spé, sur le même boss, au stuff proche ──
const mediane = (t) => { const s = t.filter((x) => x != null).sort((a, b) => a - b); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

export function agregerReference(analyses) {
  const ref = { n: analyses.length, sorts: {}, procs: {}, entretien: {}, externes: {}, dots: {},
    cpmTotal: mediane(analyses.map((a) => Object.values(a.sorts).reduce((s, x) => s + (x.n || 0), 0) / (a.d / 60))) };
  const noms = new Set(analyses.flatMap((a) => Object.keys(a.sorts)));
  for (const nom of noms) {
    const cpm = analyses.map((a) => (a.sorts[nom]?.n || 0) / (a.d / 60));
    const part = analyses.map((a) => (a.total ? (a.sorts[nom]?.m || 0) / a.total : null));
    const principaux = analyses.map((a) => { const r = a.sorts[nom]?.r || {}; return Object.entries(r).sort((x, y) => y[1] - x[1])[0]?.[0]; }).filter(Boolean);
    const compte = {};
    for (const id of principaux) compte[id] = (compte[id] || 0) + 1;
    const [rang, n] = Object.entries(compte).sort((x, y) => y[1] - x[1])[0] || [];
    const utilisent = analyses.filter((a) => a.sorts[nom]?.n).length;
    const avec = analyses.map((a) => a.sorts[nom]).filter(Boolean);
    ref.sorts[nom] = { cpm: mediane(cpm), part: mediane(part), utilisent, rang: rang ? +rang : null, rangPart: n ? n / principaux.length : null,
      i: avec.find((s) => s.i)?.i, o: avec.some((s) => s.o) ? 1 : undefined, t1: mediane(avec.map((s) => s.t1)) };
  }
  for (const nom of new Set(analyses.flatMap((a) => Object.keys(a.procs)))) {
    const L = analyses.map((a) => a.procs[nom]).filter(Boolean);
    const dep = {};
    let totDep = 0, totGain = 0, totPerdu = 0;
    for (const p of L) { totGain += p.gagnes; totPerdu += p.perdus; for (const [s, k] of Object.entries(p.depenses)) { dep[s] = (dep[s] || 0) + k; totDep += k; } }
    ref.procs[nom] = { parMin: mediane(analyses.map((a) => (a.procs[nom]?.gagnes || 0) / (a.d / 60))), perdus: totGain ? totPerdu / totGain : null,
      depenses: Object.fromEntries(Object.entries(dep).map(([s, k]) => [s, k / (totDep || 1)])) };
  }
  for (const nom of new Set(analyses.flatMap((a) => Object.keys(a.entretien)))) ref.entretien[nom] = mediane(analyses.map((a) => a.entretien[nom] ?? 0));
  for (const nom of new Set(analyses.flatMap((a) => Object.keys(a.externes || {})))) {
    const L = analyses.map((a) => a.externes?.[nom]?.n || 0);
    ref.externes[nom] = { parMin: mediane(analyses.map((a) => (a.externes?.[nom]?.n || 0) / (a.d / 60))), recoivent: L.filter((k) => k > 0).length, moyenne: L.reduce((s, k) => s + k, 0) / L.length };
  }
  for (const nom of new Set(analyses.flatMap((a) => Object.keys(a.dots || {})))) ref.dots[nom] = mediane(analyses.map((a) => a.dots?.[nom] ?? 0));
  return ref;
}

const VALIDITE = () => (+process.env.RR_TOP_VALIDITE_JOURS || 3) * 864e5;
const SPE_WCL = { "Beast Mastery": "BeastMastery" };

// Référence pour une spé sur un boss. Mise en cache (fichier par boss, difficulté, classe et spé).
export async function chargerJeuRef(wcl, { enc, diff, classe, spe, role, ilvl }, dossier, { forcer = false, max = 6 } = {}) {
  const fichier = path.join(dossier, `jeu-${enc}-${diff}-${classe}-${spe}.json`.replace(/\s+/g, ""));
  if (!forcer) { try { const c = JSON.parse(await readFile(fichier, "utf8")); if (Date.now() - c.date < VALIDITE()) return c; } catch {} }
  const metric = role === "Soins" ? "hps" : "dps";
  const r = await wcl.gql(`query { worldData { encounter(id: ${enc}) { characterRankings(className: "${classe}", specName: "${SPE_WCL[spe] || spe}", metric: ${metric}, difficulty: ${diff}, page: 1) } } }`);
  let L = r.worldData?.encounter?.characterRankings?.rankings || [];
  if (!L.length) return null;
  // Stuff proche du nôtre d'abord (± 2 niveaux d'objet), puis le plus proche ; un joueur par guilde.
  const vus = new Set();
  L = L.filter((x) => { const g = x.guild?.id || x.name; if (vus.has(g)) return false; vus.add(g); return true; });
  const proches = ilvl ? L.filter((x) => Math.abs((x.bracketData || 0) - ilvl) <= 2) : L;
  const choisis = (proches.length >= 3 ? proches : [...L].sort((a, b) => Math.abs((a.bracketData || 0) - (ilvl || 0)) - Math.abs((b.bracketData || 0) - (ilvl || 0)))).slice(0, max);
  const analyses = [], joueurs = [];
  for (const x of choisis) {
    try {
      const filtreNom = `source.name = "${x.name}"`;
      const q = await wcl.gql(`query { reportData { report(code: "${x.report.code}") {
        masterData { abilities { gameID name icon } }
        fights(fightIDs: [${x.report.fightID}]) { id startTime endTime }
        t: table(fightIDs: [${x.report.fightID}], dataType: ${role === "Soins" ? "Healing" : "DamageDone"})
        c: events(fightIDs: [${x.report.fightID}], dataType: Casts, filterExpression: "${esc(filtreNom + ' and type = "cast"')}", limit: 10000) { data } } } }`);
      const rep = q.reportData?.report;
      const f = rep?.fights?.[0];
      if (!f) continue;
      const AB = Object.fromEntries((rep.masterData?.abilities || []).map((a) => [a.gameID, a]));
      // Deuxième requête : buffs, buffs reçus et affaiblissements, filtrés par identifiant de sort.
      const fb = filtreIds(AB, SUIVIS), fd = filtreIds(AB, DOTS);
      const q2 = await wcl.gql(`query { reportData { report(code: "${x.report.code}") {
        b: events(fightIDs: [${x.report.fightID}], dataType: Buffs, filterExpression: "${esc(filtreNom + " and " + fb)}", limit: 10000) { data }
        r: events(fightIDs: [${x.report.fightID}], dataType: Buffs, filterExpression: "${esc(`target.name = "${x.name}" and ` + fb)}", limit: 10000) { data }
        d: events(fightIDs: [${x.report.fightID}], dataType: Debuffs, hostilityType: Enemies, filterExpression: "${esc(filtreNom + " and " + fd)}", limit: 10000) { data } } } }`).catch(() => null);
      const rep2 = q2?.reportData?.report || {};
      const ligne = (rep.t?.data?.entries || []).find((e) => e.name === x.name);
      const casts = rep.c?.data || [];
      const id = casts[0]?.sourceID ?? ligne?.id;
      analyses.push(analyserJoueur({ casts, buffs: rep2.b?.data || [], recus: rep2.r?.data || [], dots: rep2.d?.data || [], montants: ligne?.abilities, AB, debut: f.startTime, fin: f.endTime, id }));
      joueurs.push({ nom: x.name, guilde: x.guild?.name, ilvl: x.bracketData, montant: Math.round(x.amount) });
    } catch {}
  }
  if (!analyses.length) return null;
  const ref = { date: Date.now(), enc, diff, classe, spe, role, ilvl, joueurs, ...agregerReference(analyses) };
  await mkdir(dossier, { recursive: true });
  await writeFile(fichier, JSON.stringify(ref));
  return ref;
}
