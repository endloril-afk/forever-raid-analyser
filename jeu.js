// Analyse de la spé (WoW Forever) : fiches de jeu rédigées pour la guilde d'après les guides Forever
// (Icy Veins, Method, Timesaver), reformulées avec nos mots, et comparaison avec les meilleurs joueurs
// du monde de la même spé sur le même boss, au stuff proche (window.REFS_JEU).
//
// Champs d'une fiche (tous facultatifs) :
//   resume      : le jeu de la spé en deux phrases
//   priorite    : priorités de la rotation, dans l'ordre
//   procs       : { proc: { bons: [sorts où le dépenser], conseil } }
//   entretien   : { buff sur soi : part du combat visée }
//   dots        : { affaiblissement sur la cible : part du combat visée }
//   cds         : gros sorts à temps de recharge à lancer autant de fois que possible
//   eviter      : { sort : pourquoi }
//   rangs       : { sort : conseil de rang }
//   utilitaires : sorts de soutien (jamais reprochés)
//   conseils    : rappels du guide
window.FICHES_JEU = {
  // ───────────── Soigneurs ─────────────
  "Druid-Restoration": {
    resume: "Le druide soigne surtout dans la durée : Rejuvenation et Regrowth posés d'avance sur les tanks, Regrowth sur les blessés, Wild Growth quand tout un groupe prend des dégâts. Omen of Clarity rend le sort suivant gratuit : il se garde pour un sort cher.",
    priorite: ["Rejuvenation et Regrowth actifs sur les tanks", "Wild Growth dès qu'un groupe est touché", "Regrowth sur les joueurs blessés", "Swiftmend en urgence, sur une cible qui a déjà un soin sur la durée", "Nature's Swiftness suivi d'un soin immédiat en dernier recours"],
    procs: { "Clearcasting": { bons: ["Regrowth", "Wild Growth", "Tranquility", "Hurricane"], conseil: "Dépenser Clearcasting sur Regrowth, Wild Growth ou Tranquility, pas sur Rejuvenation ni Swiftmend qui coûtent peu. Pendant les temps morts, un Wrath rang 1 sur le boss provoque des procs pour la suite." } },
    cds: ["Innervate", "Nature's Swiftness", "Tranquility", "Barkskin"],
    eviter: { "Healing Touch": "faible et cher dans Forever : à réserver à Nature's Swiftness en urgence" },
    rangs: { "Regrowth": "un rang plus bas économise de la mana sur les cibles peu en danger" },
    utilitaires: ["Remove Curse", "Abolish Poison", "Rebirth", "Innervate", "Barkskin", "Mark of the Wild", "Gift of the Wild", "Thorns", "Faerie Fire", "Insect Swarm", "Moonfire", "Wrath", "Starfire", "Elune's Light"],
    conseils: ["Insect Swarm sur le boss si aucun autre druide ne le pose.", "Innervate sur soi vers la moitié de la barre de mana, ou sur un autre soigneur.", "Potions et runes de mana dès qu'elles sont disponibles."],
  },
  "Priest-Holy": {
    resume: "Renew sur le tank, Prayer of Mending dès qu'il est prêt, Greater Heal comme soin principal et Prayer of Healing quand le groupe est bas. Inner Focus se lance dès qu'il est prêt, sur un gros soin.",
    priorite: ["Prayer of Mending sur le tank dès qu'il est prêt", "Renew entretenu sur le tank", "Greater Heal comme soin principal (rangs bas sur les dégâts réguliers)", "Prayer of Healing quand un groupe est bas", "Flash Heal seulement quand le tank va mourir"],
    procs: { "Inner Focus": { bons: ["Greater Heal", "Prayer of Healing"], conseil: "Inner Focus dès qu'il est prêt, sur un Greater Heal ou un Prayer of Healing : le garder pour une urgence gaspille de la mana." } },
    cds: ["Inner Focus"],
    eviter: {},
    rangs: { "Greater Heal": "rangs 2 à 3 sur les dégâts réguliers, le plus haut rang pour le vrai danger" },
    utilitaires: ["Dispel Magic", "Abolish Disease", "Cure Disease", "Fear Ward", "Fade", "Power Word: Fortitude", "Prayer of Fortitude", "Prayer of Spirit", "Divine Spirit", "Prayer of Shadow Protection", "Shadow Protection", "Inner Fire", "Smite", "Holy Fire", "Shadow Word: Pain", "Shoot"],
    conseils: ["Power Word: Shield sur le tank quand il reste de la mana.", "Potions et runes de mana dès qu'elles sont disponibles."],
  },
  "Paladin-Holy": {
    resume: "Oath of Light sur le tank avant le pull, Flash of Light comme soin par défaut, Holy Light après un proc Infusion of Light ou avec Divine Favor, Holy Shock quand le tank mourrait avant un Holy Light.",
    priorite: ["Oath of Light actif sur le tank", "Flash of Light comme soin de base", "Holy Light sur Infusion of Light ou Divine Favor", "Holy Shock en urgence", "Light's Vigil puis Holy Shock sur la même cible quand un groupe est touché"],
    procs: { "Infusion of Light": { bons: ["Holy Light"], conseil: "Après un crit de Holy Shock ou Flash of Light, Holy Light se lance plus vite : en profiter tant que le proc dure." },
             "Divine Favor": { bons: ["Holy Light", "Flash of Light", "Holy Shock"], conseil: "Divine Favor garantit un crit : de préférence sur un Holy Light, pour le remboursement d'Illumination." } },
    entretien: { "Oath of Light": 0.9 },
    cds: ["Divine Favor"],
    eviter: {},
    rangs: {},
    utilitaires: ["Cleanse", "Purify", "Blessing of Wisdom", "Greater Blessing of Wisdom", "Blessing of Kings", "Greater Blessing of Kings", "Blessing of Might", "Greater Blessing of Might", "Blessing of Salvation", "Greater Blessing of Salvation", "Blessing of Light", "Blessing of Protection", "Divine Shield", "Lay on Hands", "Seal of Wisdom", "Judgement", "Hammer of Justice"],
    conseils: ["Seal of Wisdom sur soi et Judgement pour la mana (Sanctified Judgement rend une partie du coût).", "Lay on Hands en tout dernier recours."],
  },
  "Shaman-Restoration": {
    resume: "Riptide sur le tank ou le joueur le plus touché, Healing Wave comme soin principal sur le tank, Chain Heal dès que deux joueurs sont blessés, lancé sur la cible de Riptide pour le bonus. Water Shield toujours actif.",
    priorite: ["Water Shield actif en permanence", "Riptide sur le tank ou le plus blessé", "Chain Heal sur la cible de Riptide dès que deux joueurs sont touchés", "Healing Wave sur le tank", "Nature's Swiftness et Healing Wave en urgence"],
    procs: { "Nature's Swiftness": { bons: ["Healing Wave"], conseil: "Nature's Swiftness avec un Healing Wave de haut rang sur un tank qui va mourir, jamais sur un petit soin." } },
    entretien: { "Water Shield": 0.9 },
    cds: ["Mana Tide Totem", "Nature's Swiftness"],
    eviter: {},
    rangs: { "Healing Wave": "rangs plus bas quand les dégâts sont légers", "Chain Heal": "rangs plus bas sur les longs combats pour économiser la mana" },
    utilitaires: ["Mana Tide Totem", "Mana Spring Totem", "Healing Stream Totem", "Strength of Earth Totem", "Windfury Totem", "Grace of Air Totem", "Tranquil Air Totem", "Poison Cleansing Totem", "Disease Cleansing Totem", "Tremor Totem", "Purge", "Cure Poison", "Cure Disease", "Earth Shock", "Lightning Bolt", "Call of the Elements", "Totemic Projection", "Stoneskin Totem", "Nature Resistance Totem", "Frost Resistance Totem"],
    conseils: ["Mana Tide Totem après avoir dépensé environ un cinquième de sa mana, pour que rien ne déborde.", "Chain Heal lancé directement sur la cible de Riptide : sinon le bonus est perdu."],
  },

  // ───────────── Mage ─────────────
  "Mage-Arcane": {
    resume: "Arcane Fire : Arcane Blast entretenu, Fire Blast pour monter Heating Up, Pyroblast à 3 charges, Arcane Missiles seulement sous Missile Barrage. Arcane Power pour les phases de dégâts.",
    priorite: ["Pyroblast à 3 charges de Heating Up", "Fire Blast dès qu'il est prêt tant que Heating Up n'est pas à 3", "Arcane Wrath dès qu'il est prêt", "Arcane Missiles seulement sous Missile Barrage", "Arcane Blast pour garder ses charges, et en remplissage"],
    procs: { "Missile Barrage": { bons: ["Arcane Missiles"], conseil: "Missile Barrage se dépense sur Arcane Missiles, et Arcane Missiles ne se lance qu'avec lui." },
             "Clearcasting": { bons: ["Pyroblast", "Arcane Missiles", "Arcane Blast", "Arcane Explosion", "Flamestrike"], conseil: "Clearcasting sur le sort le plus cher qui suit." } },
    cds: ["Arcane Power", "Evocation"],
    eviter: {},
    utilitaires: ["Remove Lesser Curse", "Counterspell", "Blink", "Frost Nova", "Arcane Intellect", "Arcane Brilliance", "Mana Shield", "Fire Ward", "Frost Ward", "Ice Block", "Conjure Mana Ruby", "Replenish Mana", "Shoot", "Escape Artist"],
    conseils: ["Presence of Mind sert surtout en zone, pour un Flamestrike instantané.", "Gemmes de mana préparées avant le combat."],
  },
  "Mage-Fire": {
    resume: "Pyroblast à 3 charges de Heating Up, Fire Blast dès qu'il est prêt pour les monter, Improved Scorch entretenu à 5 charges sur la cible, et Frostfire Bolt ou Fireball en remplissage selon le choix de talents.",
    priorite: ["Pyroblast à 3 charges de Heating Up", "Fire Blast dès qu'il est prêt tant que Heating Up n'est pas à 3", "Scorch pour garder Improved Scorch à 5 charges", "Arcane Missiles sous Missile Barrage (version Combustion)", "Frostfire Bolt ou Fireball en remplissage"],
    procs: { "Missile Barrage": { bons: ["Arcane Missiles"], conseil: "Missile Barrage se dépense sur Arcane Missiles." },
             "Fingers of Frost": { bons: ["Fire Blast", "Frostfire Bolt"], conseil: "Fingers of Frost : un sort instantané (Fire Blast de préférence) sur la deuxième charge." },
             "Clearcasting": { bons: ["Pyroblast", "Fireball", "Frostfire Bolt", "Flamestrike"], conseil: "Clearcasting sur le sort le plus cher qui suit." } },
    dots: { "Improved Scorch": 0.9, "Fire Vulnerability": 0.9 },
    cds: ["Combustion", "Evocation"],
    eviter: {},
    utilitaires: ["Remove Lesser Curse", "Counterspell", "Blink", "Frost Nova", "Arcane Intellect", "Arcane Brilliance", "Mana Shield", "Fire Ward", "Frost Ward", "Ice Block", "Conjure Mana Ruby", "Replenish Mana", "Shoot", "Escape Artist"],
    conseils: ["Ne jamais laisser Heating Up à 3 charges sans lancer Pyroblast.", "Gemmes de mana préparées avant le combat."],
  },
  "Mage-Frost": {
    resume: "Frostbolt en continu, Ice Lance sur Fingers of Frost, Cone of Cold quand Winter's Chill atteint 5 charges, Ice Barrier relancé quand Frigid Power va expirer.",
    priorite: ["Cone of Cold à 5 charges de Winter's Chill", "Ice Lance sur la dernière charge de Fingers of Frost", "Ice Barrier quand Frigid Power a moins de 3 secondes", "Frostbolt le reste du temps"],
    procs: { "Fingers of Frost": { bons: ["Ice Lance"], conseil: "Fingers of Frost se dépense sur Ice Lance, lancée juste à la fin d'un Frostbolt." },
             "Clearcasting": { bons: ["Frostbolt", "Cone of Cold", "Blizzard"], conseil: "Clearcasting sur le sort le plus cher qui suit." } },
    entretien: { "Ice Barrier": 0.6 },
    dots: { "Winter's Chill": 0.8 },
    cds: ["Evocation"],
    eviter: { "Mana Shield": "coûte beaucoup de mana pour peu d'effet en raid" },
    utilitaires: ["Remove Lesser Curse", "Counterspell", "Blink", "Frost Nova", "Arcane Intellect", "Arcane Brilliance", "Fire Ward", "Frost Ward", "Ice Block", "Cold Snap", "Conjure Mana Ruby", "Replenish Mana", "Shoot", "Escape Artist"],
    conseils: ["Evocation vers 5 % de mana, seulement si le canal peut aller au bout.", "Cold Snap ne sert pas à gagner des dégâts en mono-cible : le garder pour un second Ice Block ou rattraper un Cone of Cold raté."],
  },

  // ───────────── Démoniste ─────────────
  "Warlock-Affliction": {
    resume: "Corruption, Bane of Agony et Siphon Life entretenus, Wrack canalisé entre deux rafraîchissements (il fait battre les DoTs deux fois plus vite), Shadow Bolt seulement quand Nightfall le rend instantané.",
    priorite: ["Malédiction assignée si elle manque", "Corruption", "Amplify Curse puis Bane of Agony", "Siphon Life", "Shadow Bolt seulement sous Nightfall", "Life Tap si besoin de mana", "Wrack le reste du temps"],
    procs: { "Shadow Trance": { bons: ["Shadow Bolt"], conseil: "Nightfall : couper Wrack pour un Shadow Bolt instantané avant qu'il expire." },
             "Nightfall": { bons: ["Shadow Bolt"], conseil: "Nightfall : couper Wrack pour un Shadow Bolt instantané avant qu'il expire." } },
    entretien: { "Demon Armor": 0.9 },
    dots: { "Corruption": 0.9, "Bane of Agony": 0.85, "Siphon Life": 0.85 },
    cds: ["Amplify Curse"],
    eviter: { "Bane of Doom": "pas de battement supplémentaire sous Wrack ni de bonus Soul Siphon : Bane of Agony fait mieux", "Hellfire": "pour la zone seulement" },
    utilitaires: ["Curse of the Elements", "Curse of Recklessness", "Curse of Weakness", "Curse of Tongues", "Shadow Ward", "Death Coil", "Fear", "Create Healthstone", "Create Soulstone", "Soulstone Resurrection", "Demonic Sacrifice", "Shoot", "Drain Soul", "Life Tap"],
    conseils: ["Ne pas rafraîchir un DoT avant qu'il expire : les derniers battements sont perdus.", "Pierres d'âme préparées avant le raid, pas pendant le boss."],
  },
  "Warlock-Demonology": {
    resume: "Bane of Doom (ou Agony sur un combat court) et la malédiction assignée, Searing Pain pour garder Demonic Brand, Immolate et Corruption rafraîchis à expiration, Shadow Bolt en remplissage.",
    priorite: ["Bane of Doom et malédiction assignée", "Searing Pain quand Demonic Brand manque", "Immolate puis Corruption, à expiration", "Life Tap si besoin de mana", "Shadow Bolt en remplissage"],
    entretien: { "Demon Armor": 0.9, "Soul Link": 0.8 },
    dots: { "Demonic Brand": 0.8, "Immolate": 0.8, "Corruption": 0.85 },
    eviter: { "Hellfire": "pour la zone seulement", "Rain of Fire": "pour la zone seulement" },
    utilitaires: ["Curse of the Elements", "Curse of Recklessness", "Curse of Weakness", "Curse of Tongues", "Shadow Ward", "Death Coil", "Fear", "Create Healthstone", "Create Soulstone", "Soulstone Resurrection", "Demonic Sacrifice", "Shoot", "Drain Soul", "Life Tap", "Health Funnel"],
    conseils: ["Ne pas remplacer Bane of Doom par Agony tant que Doom n'a pas frappé.", "Pierres d'âme préparées avant le raid."],
  },
  "Warlock-Destruction": {
    resume: "Bane of Doom et la malédiction, Immolate et Corruption entretenus, Conflagrate et Shadowburn dès qu'ils sont prêts, Incinerate en remplissage.",
    priorite: ["Bane of Doom et malédiction assignée", "Immolate puis Corruption, à expiration", "Conflagrate dès qu'il est prêt sous Immolate", "Shadowburn dès qu'il est prêt", "Incinerate en remplissage"],
    entretien: { "Demon Armor": 0.9 },
    dots: { "Immolate": 0.85, "Corruption": 0.85 },
    cds: ["Conflagrate", "Shadowburn"],
    eviter: { "Hellfire": "pour la zone seulement" },
    utilitaires: ["Curse of the Elements", "Curse of Recklessness", "Curse of Weakness", "Curse of Tongues", "Shadow Ward", "Death Coil", "Fear", "Create Healthstone", "Create Soulstone", "Soulstone Resurrection", "Demonic Sacrifice", "Shoot", "Drain Soul", "Life Tap"],
    conseils: ["Power Infusion et les gros temps de recharge alignés sur la première explosion de Bane of Doom."],
  },

  // ───────────── Prêtre ─────────────
  "Priest-Shadow": {
    resume: "Shadow Word: Pain et Devouring Plague entretenus, Mind Blast et Shadow Word: Death dès qu'ils sont prêts, Vampiric Embrace sur la cible, Mind Flay en remplissage sans jamais le couper avant la fin.",
    priorite: ["Shadow Word: Pain entretenu", "Devouring Plague entretenu", "Mind Blast dès qu'il est prêt", "Shadow Word: Death si la vie le permet", "Vampiric Embrace entretenu", "Mind Flay en remplissage"],
    procs: { "Inner Focus": { bons: ["Mind Flay", "Mind Blast"], conseil: "Inner Focus avec Mind Flay." } },
    entretien: { "Shadowform": 0.95, "Inner Fire": 0.9 },
    dots: { "Shadow Word: Pain": 0.9, "Devouring Plague": 0.75, "Vampiric Embrace": 0.8 },
    cds: ["Mind Blast", "Shadow Word: Death", "Inner Focus"],
    eviter: {},
    utilitaires: ["Fade", "Dispel Magic", "Abolish Disease", "Cure Disease", "Power Word: Shield", "Power Word: Fortitude", "Prayer of Fortitude", "Divine Spirit", "Shadow Protection", "Prayer of Shadow Protection", "Psychic Scream", "Mana Burn", "Shoot", "Fear Ward", "Shackle Undead", "Levitate", "Flash Heal"],
    conseils: ["Ne pas rafraîchir un DoT avant qu'il expire.", "Le dernier battement de Mind Flay est le plus fort : ne pas couper le canal.", "Shadow Word: Death coûte de la vie s'il ne tue pas : pas juste avant un gros coup du boss."],
  },

  // ───────────── Druide ─────────────
  "Druid-Balance": {
    resume: "Insect Swarm et Moonfire entretenus, puis Wrath pour charger Eclipse et Starfire pour la dépenser : Starfire seulement avec une charge d'Eclipse.",
    priorite: ["Insect Swarm entretenu", "Moonfire entretenu", "Starfire avec une charge d'Eclipse", "Wrath pour recharger Eclipse"],
    procs: { "Eclipse": { bons: ["Starfire"], conseil: "Les charges d'Eclipse se dépensent sur Starfire ; ne pas lancer Wrath quand elles sont pleines." },
             "Clearcasting": { bons: ["Starfire", "Wrath", "Moonfire", "Hurricane"], conseil: "Clearcasting sur Starfire de préférence." } },
    entretien: { "Moonkin Form": 0.9 },
    dots: { "Insect Swarm": 0.9, "Moonfire": 0.9, "Faerie Fire": 0.8 },
    cds: ["Innervate"],
    eviter: {},
    utilitaires: ["Remove Curse", "Abolish Poison", "Rebirth", "Innervate", "Barkskin", "Mark of the Wild", "Gift of the Wild", "Thorns", "Faerie Fire", "Hurricane", "Rejuvenation", "Regrowth", "Tranquility", "Entangling Roots", "Nature's Grasp", "Travel Form", "Cat Form", "Dash", "Shadowmeld"],
    conseils: ["Faerie Fire sur le boss si aucun autre druide ne le pose.", "Mana basse : plus de Wrath et Starfire seulement sur Eclipse ; potion de mana dès qu'elle est prête."],
  },
  "Druid-Feral": {
    resume: "Chat : Faerie Fire entretenu, Rip et Rake gardés sur la cible, Shred en dépense (Claw si on ne peut pas être derrière), Ferocious Bite à 4-5 points quand Rip a encore du temps, Shifting Power dès qu'il ne fait pas déborder l'énergie.",
    priorite: ["Faerie Fire entretenu", "Ferocious Bite à 4-5 points si Rip a encore 3 s ou plus", "Shifting Power s'il ne fait pas déborder l'énergie", "Shred sur Omen of Clarity", "Rip entretenu, idéalement à 5 points", "Rake entretenu, sans jamais l'écraser", "Shred avec l'énergie en trop"],
    procs: { "Clearcasting": { bons: ["Shred", "Ferocious Bite"], conseil: "Omen of Clarity : Shred gratuit, ou Ferocious Bite à moindre coût." } },
    dots: { "Rip": 0.85, "Rake": 0.85, "Faerie Fire": 0.85 },
    cds: ["Shifting Power"],
    eviter: { "Claw": "seulement si on ne peut pas se placer derrière la cible" },
    utilitaires: ["Rebirth", "Innervate", "Barkskin", "Faerie Fire", "Dash", "Dire Bear Form", "Cat Form", "Growl", "Frenzied Regeneration", "Feral Charge (Bear)", "Challenging Roar", "Demoralizing Roar", "Bash", "Elune's Light"],
    conseils: ["Rester derrière la cible : de face, les parades et les coups de face augmentent."],
  },

  // ───────────── Chaman ─────────────
  "Shaman-Elemental": {
    resume: "Totems posés avant le pull, Flame Shock entretenu sur la cible prioritaire, Lightning Mastery avec bijoux et potions, Chain Lightning hors Lightning Mastery dès qu'il est prêt, Lightning Bolt en remplissage.",
    priorite: ["Totems posés avant le pull (Searing Totem en dernier)", "Flame Shock entretenu", "Lightning Mastery avec bijoux, racial et potion", "Chain Lightning dès qu'il est prêt", "Lightning Bolt en remplissage"],
    procs: { "Clearcasting": { bons: ["Lightning Bolt", "Chain Lightning"], conseil: "Clearcasting sur Chain Lightning de préférence." } },
    dots: { "Flame Shock": 0.8 },
    cds: ["Lightning Mastery", "Chain Lightning"],
    eviter: {},
    utilitaires: ["Purge", "Cure Poison", "Cure Disease", "Earthbind Totem", "Tremor Totem", "Stoneform", "Windfury Totem", "Strength of Earth Totem", "Grace of Air Totem", "Mana Spring Totem", "Call of the Elements", "Totemic Call", "Frost Shock", "Earth Shock", "Lightning Shield", "Stoneskin Totem", "Nature Resistance Totem"],
    conseils: ["Major Spellblasting Potion sur les combats courts, mana et runes sur les longs."],
  },
  "Shaman-Enhancement": {
    resume: "Totem de feu actif, Flame Shock entretenu (Earth Shock sinon), Stormstrike dès qu'il est prêt, Lightning Bolt seulement à 5 charges de Maelstrom Weapon, Rage of the Farseer avec les bijoux.",
    priorite: ["Magma Totem actif (Searing Totem si la mana manque)", "Flame Shock entretenu, Earth Shock sinon", "Rage of the Farseer avec bijoux et racial", "Stormstrike dès qu'il est prêt", "Lightning Bolt à 5 charges de Maelstrom Weapon", "Earth Shock quand Flame Shock est en place"],
    procs: { "Clearcasting": { bons: ["Fire Nova", "Lightning Bolt", "Earth Shock", "Magma Totem"], conseil: "Elemental Focus : sur Fire Nova ou un sort cher." } },
    entretien: { "Lightning Shield": 0.9 },
    dots: { "Flame Shock": 0.75 },
    cds: ["Rage of the Farseer", "Stormstrike"],
    eviter: { "Flametongue Totem": "incompatible avec Windfury Totem" },
    utilitaires: ["Purge", "Cure Poison", "Cure Disease", "Earthbind Totem", "Tremor Totem", "Stoneform", "Windfury Totem", "Strength of Earth Totem", "Grace of Air Totem", "Mana Spring Totem", "Call of the Elements", "Totemic Call", "Ghost Wolf", "Lesser Healing Wave", "Stoneskin Totem", "Disease Cleansing Totem"],
    conseils: ["Lightning Bolt sous 5 charges de Maelstrom remet le coup blanc à zéro : à éviter."],
  },

  // ───────────── Chasseur ─────────────
  "Hunter-Marksmanship": {
    resume: "Hunter's Mark avant le combat, Sniper Shot et Aimed Shot dès qu'ils sont prêts, Serpent Sting entretenu, Arcane Shot dès qu'il est prêt, et le tir automatique jamais interrompu. Rapid Fire avec les bijoux.",
    priorite: ["Hunter's Mark avant le combat", "Sniper Shot dès qu'il est prêt", "Aimed Shot dès qu'il est prêt", "Serpent Sting entretenu", "Arcane Shot dès qu'il est prêt", "Rester immobile au moins une demi-seconde quand le tir automatique part"],
    entretien: { "Aspect of the Hawk": 0.9 },
    dots: { "Serpent Sting": 0.85, "Hunter's Mark": 0.9 },
    cds: ["Rapid Fire", "Sniper Shot", "Aimed Shot"],
    eviter: { "Aspect of the Cheetah": "seulement pour se déplacer quand on ne risque rien" },
    utilitaires: ["Tranquilizing Shot", "Frost Trap", "Immolation Trap", "Explosive Trap", "Freezing Trap", "Feign Death", "Distracting Shot", "Concussive Shot", "Wing Clip", "Mend Pet", "Dismiss Pet", "Call Pet", "Disengage", "Aspect of the Pack", "Track Undead", "Track Elementals", "Track Humanoids", "Track Beasts", "First Aid", "Volley", "Multi-Shot", "Flare"],
    conseils: ["Tranquilizing Shot sur les enrages du boss quand il le faut."],
  },
  "Hunter-BeastMastery": {
    resume: "Le familier tape la bonne cible, Serpent Sting entretenu, deux faucons actifs avec Summon Hawk, Aimed Shot dès qu'il est prêt, Bestial Wrath aussi souvent que possible et Rapid Fire avec les bijoux.",
    priorite: ["Hunter's Mark avant le combat", "Serpent Sting entretenu", "Summon Hawk pour garder deux faucons", "Aimed Shot dès qu'il est prêt", "Arcane Shot si les deux faucons restent plus de 6 s", "Tir automatique jamais interrompu"],
    entretien: { "Aspect of the Hawk": 0.9 },
    dots: { "Serpent Sting": 0.85, "Hunter's Mark": 0.9 },
    cds: ["Bestial Wrath", "Rapid Fire", "Summon Hawk", "Aimed Shot"],
    eviter: { "Aspect of the Cheetah": "seulement pour se déplacer quand on ne risque rien" },
    utilitaires: ["Tranquilizing Shot", "Frost Trap", "Immolation Trap", "Explosive Trap", "Freezing Trap", "Feign Death", "Distracting Shot", "Concussive Shot", "Wing Clip", "Mend Pet", "Dismiss Pet", "Call Pet", "Disengage", "Aspect of the Pack", "Aspect of the Wild", "Intimidation", "First Aid", "Volley", "Multi-Shot"],
    conseils: ["Bestial Wrath dès qu'il est prêt : c'est le principal gros sort de la spé."],
  },
  "Hunter-Survival": {
    resume: "Au corps à corps : Immolation Trap, Summon Hawk, Mongoose Bite, Strider Kick et Raptor Strike dès qu'ils sont prêts, avec Serpent Sting et Hunter's Mark entretenus. Rapid Fire avec les bijoux.",
    priorite: ["Hunter's Mark avant le combat", "Serpent Sting entretenu", "Immolation Trap au contact", "Summon Hawk dès qu'il est prêt", "Mongoose Bite, Strider Kick, Raptor Strike dès qu'ils sont prêts"],
    entretien: { "Aspect of the Beast": 0.8 },
    dots: { "Serpent Sting": 0.8, "Hunter's Mark": 0.9 },
    cds: ["Rapid Fire", "Mongoose Bite", "Strider Kick"],
    utilitaires: ["Tranquilizing Shot", "Frost Trap", "Explosive Trap", "Freezing Trap", "Feign Death", "Wing Clip", "Mend Pet", "Disengage", "Aspect of the Cheetah", "Track Humanoids", "Track Elementals", "First Aid", "Flare", "Volley"],
    conseils: ["Ne jamais rester plus d'un temps de recharge global hors du corps à corps."],
  },

  // ───────────── Voleur ─────────────
  "Rogue-Subtlety": {
    resume: "Rupture, Death Mark et Garrote gardés sur la cible, Shank et Ghostly Strike dès qu'ils sont prêts (sans gâcher de points de combo), Hemorrhage pour construire, Slice and Dice en dernier.",
    priorite: ["Rupture à 4 points ou plus, en permanence", "Death Mark à 4 points ou plus, aussi souvent que possible", "Garrote si la cible vit assez", "Shank (à 0-3 points) et Ghostly Strike dès qu'ils sont prêts", "Hemorrhage pour construire", "Slice and Dice une fois le reste en place"],
    dots: { "Rupture": 0.85, "Garrote": 0.7, "Death Mark": 0.5 },
    entretien: { "Slice and Dice": 0.5 },
    cds: ["Shank", "Ghostly Strike", "Premeditation", "Death Mark"],
    eviter: {},
    utilitaires: ["Kick", "Sprint", "Vanish", "Preparation", "Evasion", "Kidney Shot", "Blind", "Stealth", "Elune's Light", "Throw"],
    conseils: ["Ne pas lancer Shank ou Premeditation à 4 points : ils gâchent des points.", "Vanish et Preparation pour les moments dangereux."],
  },
  "Rogue-Combat": {
    resume: "Slice and Dice en permanence, Shank dès qu'il ne fait pas déborder l'énergie, Sinister Strike pour construire, Eviscerate à 5 points. Blade Flurry et Adrenaline Rush tôt dans le combat, Cold Blood sur un Eviscerate à 5 points.",
    priorite: ["Slice and Dice en permanence", "Shank s'il ne fait pas déborder l'énergie", "Sinister Strike jusqu'à 5 points", "Eviscerate à 5 points avec Slice and Dice actif"],
    entretien: { "Slice and Dice": 0.9 },
    cds: ["Adrenaline Rush", "Blade Flurry", "Cold Blood", "Shank"],
    utilitaires: ["Kick", "Sprint", "Vanish", "Evasion", "Kidney Shot", "Blind", "Gouge", "Cheap Shot", "Stealth", "Throw", "Shoot Crossbow"],
    conseils: ["Adrenaline Rush une fois l'énergie de départ dépensée et la menace installée."],
  },
  "Rogue-Assassination": {
    resume: "Slice and Dice en permanence, Shank dès qu'il est prêt pour garder Venom, Mutilate pour construire, Eviscerate à 3 points ou plus. Cold Blood sur un Eviscerate à 5 points.",
    priorite: ["Slice and Dice en permanence", "Shank dès qu'il est prêt (Venom)", "Mutilate pour construire", "Eviscerate à 3 points ou plus"],
    entretien: { "Slice and Dice": 0.9 },
    cds: ["Cold Blood", "Shank"],
    utilitaires: ["Kick", "Sprint", "Vanish", "Evasion", "Kidney Shot", "Blind", "Gouge", "Cheap Shot", "Stealth", "Throw"],
    conseils: ["Garrote rafraîchi grâce à Vanish quand c'est utile."],
  },

  // ───────────── Guerrier ─────────────
  "Warrior-Arms": {
    resume: "Rend sur la cible, Overpower sur proc, Mortal Strike dès qu'il est prêt (garder 30 de rage), Execute sous 20 %, Slam quand on peut finir l'incantation, Heroic Strike seulement avec la rage en trop.",
    priorite: ["Battle Shout et Sunder Armor si on en est chargé", "Rend sur la cible", "Spearing Strike sous 80 de rage", "Overpower sur proc", "Mortal Strike dès qu'il est prêt", "Execute sous 20 %", "Slam sans bouger", "Heroic Strike avec la rage en trop"],
    entretien: { "Battle Shout": 0.9 },
    dots: { "Rend": 0.75 },
    cds: ["Mortal Strike", "Bloodrage", "Recklessness"],
    eviter: {},
    utilitaires: ["Battle Stance", "Berserker Stance", "Defensive Stance", "Charge", "Intercept", "Pummel", "Taunt", "Sunder Armor", "Thunder Clap", "Demoralizing Shout", "Berserker Rage", "Victory Rush", "Hamstring", "Retaliation", "Shield Wall", "Sweeping Strikes", "Whirlwind", "Cleave"],
    conseils: ["Heroic Strike et Cleave remplacent le coup blanc et sa rage : seulement quand la rage déborde.", "Ne pas rafraîchir Rend avant qu'il expire."],
  },
  "Warrior-Fury": {
    resume: "Whirlwind dès qu'il est prêt, Bloodthirst dès qu'il est prêt (garder 30 de rage), Execute sous 20 %, Death Wish aussi souvent que possible, Heroic Strike seulement au-dessus de 65 de rage.",
    priorite: ["Battle Shout et Sunder Armor si on en est chargé", "Whirlwind dès qu'il est prêt", "Bloodthirst dès qu'il est prêt", "Execute sous 20 %", "Reckless Swings ou Berserker Rage pour la rage", "Overpower sur proc", "Heroic Strike au-dessus de 65 de rage"],
    entretien: { "Battle Shout": 0.9, "Flurry": 0.5 },
    cds: ["Death Wish", "Bloodthirst", "Whirlwind", "Bloodrage", "Recklessness"],
    eviter: {},
    utilitaires: ["Battle Stance", "Berserker Stance", "Defensive Stance", "Charge", "Intercept", "Pummel", "Taunt", "Sunder Armor", "Thunder Clap", "Demoralizing Shout", "Berserker Rage", "Victory Rush", "Hamstring", "Retaliation", "Shield Wall", "Intimidating Shout", "Mighty Rage", "Cleave"],
    conseils: ["Death Wish dès qu'on peut rester sur la cible : ne pas l'attendre pour Recklessness.", "Heroic Strike remplace le coup blanc et sa rage : seulement quand la rage déborde."],
  },

  // ───────────── Paladin ─────────────
  "Paladin-Retribution": {
    resume: "Judgement avec Seal of the Crusader si le débuff manque, puis le sceau de la rotation (Command ou Righteousness selon l'arme et les charges d'Echo). Hammer of Wrath sous 20 %, Consecration, Judgement, Holy Strike et Exorcism (démons, morts-vivants) dès qu'ils sont prêts.",
    priorite: ["Judgement of the Crusader si le débuff manque", "Sceau de la rotation selon les charges d'Echo", "Hammer of Wrath sous 20 %", "Consecration, Judgement, Holy Strike dès qu'ils sont prêts", "Exorcism sur les démons et morts-vivants"],
    dots: { "Judgement of the Crusader": 0.8 },
    cds: ["Judgement", "Holy Strike", "Consecration"],
    eviter: { "Holy Wrath": "seulement contre plusieurs morts-vivants ou démons" },
    utilitaires: ["Cleanse", "Purify", "Divine Shield", "Blessing of Protection", "Blessing of Freedom", "Lay on Hands", "Hammer of Justice", "Seal of Wisdom", "Holy Light", "Blessing of Might", "Blessing of Kings", "Greater Blessing of Might", "Greater Blessing of Kings"],
    conseils: ["Mana basse : Seal of Wisdom un moment, et Consecration retenue (c'est le sort le plus cher)."],
  },
};

(function () {
  const LG = () => (typeof LANGUE !== "undefined" && LANGUE === "fr");
  // Lien Wowhead : le nom est traduit dans la langue choisie (renameLinks) ; les liens de rang gardent leur texte.
  const lien = (id, txt, renomme = true) => id ? `<a class="ws" href="https://www.wowhead.com/forever/${LG() ? "fr/" : ""}spell=${id}" target="_blank" rel="noopener" data-wowhead="spell=${id}&domain=${LG() ? "fr.forever" : "forever"}"${renomme ? "" : ' data-wh-rename-link="false"'}>${txt}</a>` : txt;
  const img = (i, t = 18) => i ? `<img class="ico-sort" src="https://render.worldofwarcraft.com/us/icons/56/${String(i).replace(/\.jpg$/, "")}.jpg" width="${t}" height="${t}" alt="" loading="lazy" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='https://wow.zamimg.com/images/wow/icons/large/${String(i).replace(/\.jpg$/, "")}.jpg'}else this.style.visibility='hidden'">` : "";
  const pct = (v) => (v == null ? "—" : Math.round(100 * v) + "\u00a0%");
  const n1 = (v) => (v == null ? "—" : (Math.round(v * 10) / 10).toString().replace(".", ","));
  const mmss = (s) => (s == null ? "—" : Math.floor(s / 60) + ":" + String(Math.round(s % 60)).padStart(2, "0"));
  const base = (n) => (n || "").replace(/ \(Rank \d+\)$/, "");
  // Buffs donnés par un autre joueur qui changent le résultat (mêmes noms que côté moteur).
  const EXTERNES = ["Innervate", "Power Infusion", "Bloodlust", "Heroism", "Mana Tide", "Mana Tide Totem", "Blessing of Sacrifice", "Pain Suppression", "Symbol of Hope"];
  // Objets reconnus par leur nom quand l'icône manque (anciennes données) : potions, runes, pierres, eaux bénites…
  // Effets qui apparaissent comme des « sorts lancés » sans en être (procs, auras de boss) : hors rotation.
  const PAS_UN_SORT = /Weakness$|Ready!$|^Eureka|^Analyzing|^Missile Barrage$|^Clearcasting$|^Heating Up$|^Fingers of Frost$|^Damage Sigmoid$|^Melee$|^Auto Shot$|^Shoot$/;
  const OBJET = /Potion|Rune|Restore Mana|Restore Energy|Healthstone|Dynamite|Holy Water|Blessed Water|Elixir|Oil\b|Eureka|Bone|Sigil|Flask|Scroll|Drums/i;
  // Une référence ancienne peut séparer « Sort » et « Sort (Rank N) » : on les additionne.
  const normRef = (R) => {
    if (R.__norm) return R.__norm;
    const sorts = {};
    for (const [k, s] of Object.entries(R.sorts || {})) {
      const nom = base(k), y = sorts[nom];
      if (!y) { sorts[nom] = { ...s }; continue; }
      if ((s.cpm || 0) > (y.cpm || 0)) { y.rang = s.rang; y.rangPart = s.rangPart; }
      y.cpm = (y.cpm || 0) + (s.cpm || 0); y.part = (y.part || 0) + (s.part || 0);
      y.utilisent = Math.max(y.utilisent || 0, s.utilisent || 0); y.i = y.i || s.i; y.o = y.o || s.o;
      if (s.t1 != null) y.t1 = y.t1 == null ? s.t1 : Math.min(y.t1, s.t1);
    }
    const cpmTotal = R.cpmTotal ?? Object.values(sorts).reduce((a, s) => a + (s.cpm || 0), 0);
    return (R.__norm = { ...R, sorts, cpmTotal });
  };
  const fiche = (classe, spe) => window.FICHES_JEU[`${classe}-${spe}`] || window.FICHES_JEU[`${classe}-*`] || null;
  // Écart en % avec le top, coloré : vert à ±10 %, orange jusqu'à −30 %, rouge au-delà.
  const badge = (v, ref, sens = 1) => {
    if (v == null || !ref) return "";
    const e = (v / ref - 1) * 100 * sens;
    const c = e >= -10 ? "ok" : e >= -30 ? "moyen" : "ko";
    return `<span class="ecart ${c}">${e >= 0 ? "+" : ""}${Math.round((v / ref - 1) * 100)}\u00a0%</span>`;
  };
  const big = (v) => (v == null ? "—" : v >= 1e6 ? (Math.round(v / 1e5) / 10).toString().replace(".", ",") + " M" : v >= 1e4 ? Math.round(v / 1e3) + " k" : v >= 1e3 ? (Math.round(v / 100) / 10).toString().replace(".", ",") + " k" : String(Math.round(v)));
  const taux = (v) => { const c = v >= 0.9 ? "ok" : v >= 0.6 ? "moyen" : "ko"; return `<span class="ecart ${c}">${Math.round(v * 100)}\u00a0%</span>`; };

  // Somme des pulls d'un joueur et référence moyenne des boss concernés (pondérée par la durée).
  function cumuler(x) {
    const P = x.pulls.filter((q) => q.jeu);
    if (!P.length) return null;
    const moi = { d: 0, total: 0, sorts: {}, procs: {}, entretien: {}, externes: {}, dots: {} }, entDur = {}, dotDur = {}, t1 = {};
    const refs = [];
    for (const q of P) {
      const J = q.jeu;
      moi.d += J.d; moi.total += J.total || 0;
      for (const [nom0, s] of Object.entries(J.sorts)) {
        const nom = base(nom0);
        const y = (moi.sorts[nom] ||= { n: 0, r: {}, m: 0 });
        y.n += s.n; y.m += s.m || 0;
        if (s.i && !y.i) y.i = s.i;
        if (s.o) y.o = 1;
        if (s.t1 != null) (t1[nom] ||= []).push(s.t1);
        for (const [id, k] of Object.entries(s.r || {})) y.r[id] = (y.r[id] || 0) + k;
      }
      for (const [nom, p] of Object.entries(J.procs || {})) {
        const y = (moi.procs[nom] ||= { gagnes: 0, depenses: {}, perdus: 0 });
        y.gagnes += p.gagnes; y.perdus += p.perdus;
        for (const [s, k] of Object.entries(p.depenses)) y.depenses[base(s)] = (y.depenses[base(s)] || 0) + k;
      }
      for (const [nom, u] of Object.entries(J.entretien || {})) entDur[nom] = (entDur[nom] || 0) + u * J.d;
      for (const [nom, u] of Object.entries(J.dots || {})) dotDur[nom] = (dotDur[nom] || 0) + u * J.d;
      for (const [nom, e] of Object.entries(J.externes || {})) if (EXTERNES.includes(nom)) { const y = (moi.externes[nom] ||= { n: 0, s: 0 }); y.n += e.n; y.s += e.s; }
      const R0 = (window.REFS_JEU || {})[`${q.enc}|${q.diff}|${x.classe}|${q.spe || x.spe}`];
      if (R0) refs.push({ R: normRef(R0), poids: J.d });
    }
    for (const [nom, v] of Object.entries(entDur)) moi.entretien[nom] = v / moi.d;
    for (const [nom, v] of Object.entries(dotDur)) moi.dots[nom] = v / moi.d;
    for (const [nom, L] of Object.entries(t1)) moi.sorts[nom].t1 = L.reduce((a, b) => a + b, 0) / L.length;
    moi.cpmTotal = Object.values(moi.sorts).reduce((s, y) => s + y.n, 0) / (moi.d / 60);
    moi.externesConnus = P.some((q) => q.jeu.externes);
    moi.dotsConnus = P.some((q) => q.jeu.dots);
    // Référence combinée.
    let ref = null;
    if (refs.length) {
      const W = refs.reduce((s, r) => s + r.poids, 0);
      const moy = (f) => refs.reduce((a, r) => a + (f(r.R) || 0) * (r.poids / W), 0);
      const montants = refs.flatMap((r) => (r.R.joueurs || []).map((j) => j.montant)).filter(Boolean).sort((a, b) => a - b);
      ref = { n: Math.max(...refs.map((r) => r.R.n)), joueurs: refs.flatMap((r) => r.R.joueurs || []), sorts: {}, procs: {}, entretien: {}, externes: {}, dots: {},
        cpmTotal: refs.some((r) => r.R.cpmTotal) ? moy((R) => R.cpmTotal) : null, montant: montants.length ? montants[montants.length >> 1] : null,
        externesConnus: refs.some((r) => r.R.externes), dotsConnus: refs.some((r) => r.R.dots) };
      const noms = new Set(refs.flatMap((r) => Object.keys(r.R.sorts).map(base)));
      for (const nom of noms) {
        const L = refs.map((r) => ({ s: r.R.sorts[nom], w: r.poids / W, n: r.R.n }));
        const m = (k) => L.reduce((a, o) => a + (o.s?.[k] || 0) * o.w, 0);
        const principal = L.filter((o) => o.s?.rang).sort((a, b) => b.w - a.w)[0]?.s;
        const t1s = L.filter((o) => o.s?.t1 != null);
        ref.sorts[nom] = { cpm: m("cpm"), part: m("part"), usage: L.reduce((a, o) => a + ((o.s?.utilisent || 0) / o.n) * o.w, 0), utilisent: Math.max(...L.map((o) => o.s?.utilisent || 0)),
          rang: principal?.rang, rangPart: principal?.rangPart, i: L.find((o) => o.s?.i)?.s.i, o: L.some((o) => o.s?.o),
          t1: t1s.length ? t1s.reduce((a, o) => a + o.s.t1 * o.w, 0) / t1s.reduce((a, o) => a + o.w, 0) : null };
      }
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.procs || {})))) {
        const L = refs.map((r) => ({ p: r.R.procs[nom], w: r.poids / W })).filter((o) => o.p);
        const dep = {};
        for (const o of L) for (const [s, k] of Object.entries(o.p.depenses || {})) dep[base(s)] = (dep[base(s)] || 0) + k * o.w;
        ref.procs[nom] = { parMin: L.reduce((a, o) => a + (o.p.parMin || 0) * o.w, 0), perdus: L.reduce((a, o) => a + (o.p.perdus || 0) * o.w, 0), depenses: dep };
      }
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.entretien || {})))) ref.entretien[nom] = moy((R) => R.entretien?.[nom]);
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.dots || {})))) ref.dots[nom] = moy((R) => R.dots?.[nom]);
      for (const nom of new Set(refs.flatMap((r) => Object.keys(r.R.externes || {})))) ref.externes[nom] = { parMin: moy((R) => R.externes?.[nom]?.parMin) };
    }
    // Lancers par pull (pour estimer, pull par pull, combien de fois un gros sort pouvait être lancé).
    const parPull = P.map((q) => { const n = {}; for (const [k, s] of Object.entries(q.jeu.sorts)) n[base(k)] = (n[base(k)] || 0) + s.n; return { d: q.jeu.d, n }; });
    return { moi, ref, nbPulls: P.length, parPull };
  }

  // Évaluation : conseils classés (à travailler / bien fait / contexte), tableaux et note de maîtrise.
  // Chaque conseil : { cat, ico, txt, type: "ko" | "ok" | "info", poids (points retirés à la note) }.
  function evaluer(x) {
    const C = cumuler(x);
    if (!C) return null;
    const F = fiche(x.classe, x.spe);
    const { moi, ref } = C, min = moi.d / 60, L = [], E_parPull = C.parPull;
    const cpm = (nom) => (moi.sorts[nom]?.n || 0) / min;
    const part = (nom) => (moi.total ? (moi.sorts[nom]?.m || 0) / moi.total : 0);
    const util = new Set(F?.utilitaires || []);
    const icoDe = (nom) => moi.sorts[nom]?.i || ref?.sorts?.[nom]?.i;
    const idDe = (nom) => { const r = moi.sorts[nom]?.r || {}; return Object.entries(r).sort((a, b) => b[1] - a[1])[0]?.[0] || ref?.sorts?.[nom]?.rang; };
    const S = (nom) => `${img(icoDe(nom), 16)}${lien(idDe(nom), nom)}`;
    const add = (o) => L.push(o);

    // Procs.
    for (const [nom, p] of Object.entries(moi.procs)) {
      if (!p.gagnes) continue;
      const regle = F?.procs?.[nom];
      const dep = Object.values(p.depenses).reduce((a, k) => a + k, 0);
      const surBons = regle ? Object.entries(p.depenses).filter(([s]) => regle.bons.includes(s)).reduce((a, [, k]) => a + k, 0) : null;
      const perdus = p.perdus / p.gagnes, R = ref?.procs?.[nom];
      const detail = Object.entries(p.depenses).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([s, k]) => `${s} ×${k}`).join(", ");
      const fait = `${p.gagnes} obtenu${p.gagnes > 1 ? "s" : ""}, ${dep} utilisé${dep > 1 ? "s" : ""}${detail ? ` (${detail})` : ""}, ${p.perdus} perdu${p.perdus > 1 ? "s" : ""}${R?.perdus != null ? ` (le top en perd ${pct(R.perdus)})` : ""}`;
      if (perdus > Math.max(0.25, (R?.perdus ?? 0) + 0.15)) add({ cat: "Procs", ico: icoDe(nom), type: "ko", poids: 12, txt: `<b>${lien(idDe(nom), nom)}</b> : ${fait}. Trop de procs perdus : ${pct(perdus)}.${regle ? " " + regle.conseil : ""}` });
      else if (regle && dep >= 2 && surBons / dep < 0.6) add({ cat: "Procs", ico: icoDe(nom), type: "ko", poids: 8, txt: `<b>${lien(idDe(nom), nom)}</b> : ${fait}. Seulement ${pct(surBons / dep)} sur les bons sorts. ${regle.conseil}` });
      else add({ cat: "Procs", ico: icoDe(nom), type: "ok", txt: `<b>${lien(idDe(nom), nom)}</b> : ${fait}.` });
    }
    // Entretien (buffs sur soi) et DoTs (sur la cible).
    const tenue = [];
    const verif = (liste, mesure, refMes, cat, connu) => {
      for (const [nom, cible] of Object.entries(liste || {})) {
        if (!connu) continue;
        const u = mesure[nom] ?? 0, R = refMes?.[nom];
        tenue.push({ nom, u, R, cible, cat });
        const seuil = Math.min(cible, R != null ? R : cible) - 0.1;
        if (u < seuil) add({ cat, ico: icoDe(nom), type: "ko", poids: 10, txt: `<b>${lien(idDe(nom), nom)}</b> actif ${pct(u)} du combat${R != null ? `, le top ${pct(R)}` : ""} (objectif ${pct(cible)}).` });
        else add({ cat, ico: icoDe(nom), type: "ok", txt: `<b>${lien(idDe(nom), nom)}</b> actif ${pct(u)} du combat${R != null ? ` (top ${pct(R)})` : ""}.` });
      }
    };
    verif(F?.entretien, moi.entretien, ref?.entretien, "Entretien", true);
    verif(F?.dots, moi.dots, ref?.dots, "Sur la cible", moi.dotsConnus);
    // Sorts à éviter.
    for (const [nom, pourquoi] of Object.entries(F?.eviter || {})) {
      const c = cpm(nom), R = ref?.sorts?.[nom];
      if (c >= 0.5 && c > (R?.cpm || 0) * 2 + 0.3) add({ cat: "Rotation", ico: icoDe(nom), type: "ko", poids: 8, txt: `<b>${lien(idDe(nom), nom)}</b> lancé ${n1(c)} fois par minute${R ? ` (top ${n1(R.cpm)})` : ""} : ${pourquoi}.` });
    }
    // Rotation et rangs, comparés au top.
    const rotation = [], cds = [], objets = [];
    let pMoins = 0, pRang = 0;
    const cdsFiche = new Set(F?.cds || []);
    if (ref) {
      const noms = new Set([...Object.keys(ref.sorts).filter((n) => ref.sorts[n].usage >= 0.5 && (ref.sorts[n].cpm >= 0.05 || ref.sorts[n].part >= 0.03)),
        ...Object.keys(moi.sorts).filter((n) => cpm(n) >= 0.3 || part(n) >= 0.03 || moi.sorts[n].o), ...cdsFiche]);
      for (const nom of noms) {
        if (PAS_UN_SORT.test(nom)) continue;
        const R = ref.sorts[nom] || { cpm: 0, part: 0, usage: 0, utilisent: 0 };
        const c = cpm(nom), pa = part(nom), r = moi.sorts[nom]?.r || {};
        const monRang = Object.entries(r).sort((a, b) => b[1] - a[1])[0]?.[0];
        // Attendu pull par pull : au rythme du top, et au moins une fois si le pull dure plus longtemps que sa 1re utilisation.
        const t1top = R.t1 ?? 10;
        const attendu = E_parPull.reduce((a, q) => a + (q.d < 20 ? 0 : Math.max((R.cpm || 0) * q.d / 60, q.d >= t1top + 5 && R.usage >= 0.5 ? 1 : 0)), 0);
        // Débit du sort (par seconde de combat) et impact moyen d'un lancer, toi contre le top.
        const deb = (moi.sorts[nom]?.m || 0) / Math.max(1, moi.d), debR = ref.montant != null ? (R.part || 0) * ref.montant : null;
        const ligne = { nom, S: S(nom), c, n: moi.sorts[nom]?.n || 0, R, pa, monRang, t1: moi.sorts[nom]?.t1, attendu,
          deb, debR, plc: c > 0 && deb > 0 ? (deb * 60) / c : null, plcR: R.cpm > 0 && debR ? (debR * 60) / R.cpm : null };
        const estObjet = moi.sorts[nom]?.o || R.o || OBJET.test(nom);
        const enFiche = cdsFiche.has(nom);
        const estCd = !estObjet && (enFiche || (R.cpm > 0 && R.cpm <= 0.6 && R.usage >= 0.5 && !util.has(nom)));
        if (estObjet) { if (c > 0 || R.usage >= 0.5) objets.push(ligne); continue; }
        if (estCd) {
          ligne.fiche = enFiche;
          cds.push(ligne);
          const txtN = `${ligne.n} utilisation${ligne.n > 1 ? "s" : ""} sur tes ${E_parPull.length} pulls, le top en aurait fait environ ${n1(attendu)} sur les mêmes durées`;
          if (attendu >= 1 && ligne.n < attendu * 0.6) {
            // Seuls les gros sorts de la fiche sont reprochés ; les autres (bijoux, sorts propres à certains talents) restent informatifs.
            if (enFiche) add({ cat: "Temps de recharge", ico: icoDe(nom), type: "ko", poids: 10, txt: `<b>${lien(idDe(nom), nom)}</b> : ${txtN}. ${ligne.n ? "À relancer dès qu'il est prêt." : "Jamais lancé."}` });
            else add({ cat: "Temps de recharge", ico: icoDe(nom), type: "info", txt: `<b>${lien(idDe(nom), nom)}</b> : ${txtN} (${R.utilisent || "la plupart"} des ${ref.n} meilleurs l'utilisent : talent, bijou ou objet à vérifier).` });
          } else if (attendu >= 1 && enFiche) add({ cat: "Temps de recharge", ico: icoDe(nom), type: "ok", txt: `<b>${lien(idDe(nom), nom)}</b> : ${txtN}.` });
          continue;
        }
        if (util.has(nom)) continue;
        if (R.usage >= 0.66 && R.cpm >= 0.4 && c === 0) { add({ cat: "Rotation", ico: icoDe(nom), type: "ko", poids: 8, txt: `<b>${lien(idDe(nom), nom)}</b> : jamais lancé, alors que ${R.utilisent || Math.round(R.usage * ref.n)} des ${ref.n} meilleurs l'utilisent (${n1(R.cpm)} par minute).` }); ligne.note = "jamais lancé"; }
        else if (R.cpm >= 0.5 && c < R.cpm * 0.5) { if (pMoins < 15) add({ cat: "Rotation", ico: icoDe(nom), type: "ko", poids: 5, txt: `<b>${lien(idDe(nom), nom)}</b> : ${n1(c)} par minute, le top ${n1(R.cpm)}.` }); pMoins += 5; ligne.note = "beaucoup moins"; }
        if (monRang && R.rang && +monRang !== +R.rang && (R.rangPart || 0) >= 0.6) {
          if (pRang < 10) add({ cat: "Rangs", ico: icoDe(nom), type: "ko", poids: 5, txt: `<b>${lien(idDe(nom), nom)}</b> : tu lances surtout ${lien(monRang, "ce rang", false)}, ${pct(R.rangPart)} du top lance surtout ${lien(R.rang, "celui-ci", false)} (survolez pour comparer).${F?.rangs?.[nom] ? ` Guide : ${F.rangs[nom]}.` : ""}` });
          pRang += 5; ligne.rangDiff = true;
        }
        // Impact par lancer nettement plus faible sur un sort important : rang, talents, stuff ou surplus de soins.
        if (ligne.plc != null && ligne.plcR && Math.max(pa, R.part || 0) >= 0.1 && ligne.plc < ligne.plcR * 0.7)
          add({ cat: "Impact des sorts", ico: icoDe(nom), type: "info", txt: `<b>${lien(idDe(nom), nom)}</b> : ${big(ligne.plc)} ${x.role === "Soins" ? "de soins" : "de dégâts"} par lancer en moyenne, le top ${big(ligne.plcR)} (${Math.round((ligne.plc / ligne.plcR - 1) * 100)} %). ${x.role === "Soins" ? "À vérifier : rang lancé, soins perdus en surplus, cible déjà pleine." : "À vérifier : rang lancé, talents, moment où il est lancé (sous les bonus)."}` });
        rotation.push(ligne);
      }
      rotation.sort((a, b) => Math.max(b.pa, b.R.part || 0) - Math.max(a.pa, a.R.part || 0) || b.c - a.c);
      cds.sort((a, b) => b.attendu - a.attendu);
      objets.sort((a, b) => b.n - a.n);
    }
    // Buffs reçus : du contexte, jamais reproché.
    const recus = [];
    if (moi.externesConnus) {
      for (const nom of new Set([...Object.keys(moi.externes), ...Object.keys(ref?.externes || {})])) {
        const n = moi.externes[nom]?.n || 0, R = ref?.externes?.[nom], att = R ? R.parMin * min : null;
        recus.push({ nom, n, s: moi.externes[nom]?.s || 0, att });
        if (att != null && att >= 1 && n < att - 0.75) add({ cat: "Contexte", type: "info", txt: `<b>${lien(idDe(nom), nom)}</b> reçu ${n} fois, le top environ ${n1(att)} fois sur la même durée : une partie de l'écart de ${x.role === "Soins" ? "soins" : "dégâts"} vient de là, pas de ton jeu.` });
      }
    }
    // Note de maîtrise : 100 moins les points des écarts relevés.
    const evalue = !!ref || (F && (Object.keys(moi.procs).length || F.entretien || F.eviter));
    const retire = L.filter((c) => c.type === "ko").reduce((s, c) => s + (c.poids || 0), 0);
    const score = evalue ? Math.max(0, 100 - retire) : null;
    return { C, F, moi, ref, min, conseils: L, rotation, cds, objets, tenue, recus, score };
  }

  window.scoreSpe = (x) => { try { return evaluer(x)?.score ?? null; } catch { return null; } };

  // Panneau complet (affiché sous la note de gameplay).
  window.analyseSpe = function (x) {
    const E = evaluer(x);
    if (!E) return `<div class="spe"><h4>Analyse de la spé</h4><p class="muted">Pas encore de données de jeu pour ce joueur : elles sont relevées sur les combats de plus de 45 secondes.</p></div>`;
    const { F, moi, ref, min, conseils, rotation, cds, objets, tenue, recus } = E;
    const qui = ref ? `Comparé à ${ref.n} des meilleurs ${x.classe} ${x.spe} du monde sur ${E.C.nbPulls > 1 ? "les mêmes boss" : "le même boss"}, au stuff proche${ref.joueurs.length ? ` (${[...new Set(ref.joueurs.map((j) => j.nom))].slice(0, 6).join(", ")})` : ""}. Le top, ce sont des kills ; tout est ramené à la minute de combat.`
      : "Référence des meilleurs joueurs pas encore calculée pour cette spé et ce boss (elle arrive au fil des passages, calcul complet le mercredi matin) : seuls les points de la fiche sont vérifiés.";
    const ordre = { ko: 0, info: 1, ok: 2 };
    const liste = [...conseils].sort((a, b) => ordre[a.type] - ordre[b.type]);
    const blocConseils = liste.length ? `<section class="spe-carte"><h5>Conseils</h5>${liste.map((c) => `<div class="conseil ${c.type}">${img(c.ico, 16)}<b>${c.cat}</b> — ${c.txt}</div>`).join("")}</section>` : "";
    const unite = x.role === "Soins" ? "soins" : "dégâts";
    const tabRot = rotation.length ? `<section class="spe-carte"><h5>Rotation : sorts lancés et leur impact</h5><p class="muted small">Pour chaque sort que le top lance régulièrement, et les tiens : combien de fois par minute, combien de ${unite} par seconde de combat, combien par lancer, et sa part dans ton total. Le top, ce sont des kills ; nos pulls peuvent être des wipes : tout est ramené à la minute.</p>
      <table class="spe-t"><thead><tr><th>Sort</th><th class="n">Lancers / min</th><th class="n">Top</th><th></th><th class="n">${x.role === "Soins" ? "Soins" : "Dégâts"} / s</th><th class="n">Top</th><th></th><th class="n">Par lancer</th><th class="n">Top</th><th class="n">Part toi / top</th><th>Rang</th><th>Top</th></tr></thead><tbody>
      ${rotation.slice(0, 14).map((l) => `<tr><td>${l.S}</td><td class="n">${n1(l.c)}</td><td class="n muted">${n1(l.R.cpm)}</td><td>${l.R.cpm >= 0.1 ? badge(l.c, l.R.cpm) : ""}${l.note ? ` <small class="muted">${l.note}</small>` : ""}</td>
        <td class="n">${l.deb ? big(l.deb) : "—"}</td><td class="n muted">${l.debR ? big(l.debR) : "—"}</td><td>${l.deb && l.debR ? badge(l.deb, l.debR) : ""}</td>
        <td class="n">${big(l.plc)}</td><td class="n muted">${big(l.plcR)}</td><td class="n">${pct(l.pa)} <span class="muted">/ ${pct(l.R.part)}</span></td>
        <td>${l.monRang ? (l.rangDiff ? `<span class="ecart moyen">${lien(l.monRang, "toi", false)} / ${lien(l.R.rang, "top", false)}</span>` : `<span class="muted">${lien(l.monRang, "même rang", false)}</span>`) : ""}</td><td class="muted">${l.R.utilisent ? `${l.R.utilisent}/${ref.n}` : "—"}</td></tr>`).join("")}</tbody></table></section>` : "";
    const ligneCd = (l) => `<tr><td>${l.S}</td><td class="n">${l.n}</td><td class="n muted">${n1(l.attendu)}</td><td>${l.attendu >= 0.5 ? taux(Math.min(1.5, l.n / l.attendu)) : ""}</td><td class="n">${mmss(l.t1)}</td><td class="n muted">${mmss(l.R.t1)}</td><td class="muted">${l.R.utilisent ? `${l.R.utilisent}/${ref.n}` : "—"}</td></tr>`;
    const enteteCd = `<thead><tr><th>Sort</th><th class="n">Toi</th><th class="n">Top (mêmes durées)</th><th>Toi vs top</th><th class="n">1re utilisation</th><th class="n">Top 1re</th><th>Utilisé par le top</th></tr></thead>`;
    const tabCd = cds.length ? `<section class="spe-carte"><h5>Gros sorts à temps de recharge</h5><p class="muted small">Sorts que le top lance rarement mais régulièrement : combien de fois tu les as lancés sur l'ensemble de tes pulls, et combien le top en aurait lancé sur des combats de mêmes durées (au moins une fois par pull assez long). 1re utilisation : moyenne par pull, depuis le début du combat.</p>
      <table class="spe-t">${enteteCd}<tbody>${cds.map(ligneCd).join("")}</tbody></table></section>` : "";
    const tabObj = objets.length ? `<section class="spe-carte"><h5>Potions, runes et objets</h5><p class="muted small">Consommables et objets à utiliser (bijoux, pierres) lancés pendant le combat.</p>
      <table class="spe-t">${enteteCd}<tbody>${objets.map(ligneCd).join("")}</tbody></table></section>` : "";
    const barres = (titre, txt, L, fmt) => L.length ? `<section class="spe-carte"><h5>${titre}</h5>${txt ? `<p class="muted small">${txt}</p>` : ""}<div class="duo">${L.map((l) => `<div class="duo-l"><span class="duo-n">${l.S}</span><span class="duo-b"><span class="trk"><span class="fill toi" style="width:${Math.min(100, 100 * l.v)}%"></span><em>Toi ${fmt(l.v)}</em></span>${l.r != null ? `<span class="trk"><span class="fill top" style="width:${Math.min(100, 100 * l.r)}%"></span><em>Top ${fmt(l.r)}</em></span>` : ""}</span></div>`).join("")}</div></section>` : "";
    const S2 = (nom) => `${img(moi.sorts[nom]?.i || ref?.sorts?.[nom]?.i, 16)}${nom}`;
    const blocTenue = barres("Buffs et affaiblissements entretenus", "Part du combat où l'effet est actif (sur toi, ou sur la cible la mieux couverte), toi contre le top.", tenue.map((t) => ({ S: S2(t.nom), v: t.u, r: t.R })), pct);
    const mx = Math.max(0.0001, ...rotation.map((l) => Math.max(l.pa, l.R.part || 0)));
    const blocRep = barres(`Répartition des ${x.role === "Soins" ? "soins" : "dégâts"}`, `Part de chaque sort dans ton total, toi contre le top (barres à l'échelle du plus gros sort).`,
      rotation.filter((l) => l.pa >= 0.02 || (l.R.part || 0) >= 0.02).slice(0, 10).map((l) => ({ S: l.S, v: l.pa / mx, r: (l.R.part || 0) / mx, pv: l.pa, pr: l.R.part })), (v) => pct(v * mx));
    const blocRecus = moi.externesConnus && recus.length ? `<section class="spe-carte"><h5>Buffs reçus d'autres joueurs</h5><p class="muted small">Ils pèsent beaucoup sur le résultat (un Innervate ou un Power Infusion de plus change un combat) : c'est pour comparer à conditions égales, ce n'est jamais reproché.</p>
      <table class="spe-t"><thead><tr><th>Buff</th><th class="n">Reçu</th><th class="n">Temps actif</th><th class="n">Top (même durée)</th></tr></thead><tbody>${recus.map((r) => `<tr><td>${S2(r.nom)}</td><td class="n">${r.n}</td><td class="n">${r.s ? mmss(r.s) : "—"}</td><td class="n muted">${r.att == null ? "—" : n1(r.att)}</td></tr>`).join("")}</tbody></table></section>`
      : !moi.externesConnus ? "" : "";
    const guide = F ? `<details class="spe-carte guide"><summary><b>Fiche de la spé</b> <span class="muted small">(rappel du guide)</span></summary>
      ${F.resume ? `<p>${F.resume}</p>` : ""}${F.priorite?.length ? `<ol>${F.priorite.map((p) => `<li>${p}</li>`).join("")}</ol>` : ""}${F.conseils?.length ? `<ul>${F.conseils.map((c) => `<li>${c}</li>`).join("")}</ul>` : ""}</details>` : "";
    return `<div class="spe">
      <h4>Analyse de la spé</h4>
      <p class="muted small">${qui} Sur ${E.C.nbPulls} pull${E.C.nbPulls > 1 ? "s" : ""}, ${Math.round(min)} min de combat.${!moi.dotsConnus || !moi.externesConnus ? " DoTs et buffs reçus : relevés sur les rapports analysés depuis cette version." : ""}</p>
      ${blocConseils}${tabRot}${tabCd}${blocTenue}${blocRep}${tabObj}${blocRecus}${guide}
    </div>`;
  };

  // Chiffres clés pour l'en-tête du panneau (toi contre le top).
  window.chiffresSpe = function (x) {
    const E = (() => { try { return evaluer(x); } catch { return null; } })();
    if (!E) return null;
    return { cpm: E.moi.cpmTotal, cpmTop: E.ref?.cpmTotal ?? null, montantTop: E.ref?.montant ?? null, score: E.score, nRef: E.ref?.n || 0 };
  };
})();
