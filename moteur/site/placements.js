// Schémas de placement : dessins de principe faits pour la guilde (pas à l'échelle).
// Coordonnées sur une grille de 100 × 70. Éléments :
//   salle  : "rond" | "rect"
//   p      : pions d'un rôle  { t:"p", r:"T"|"H"|"D"|"M", pts:[[x,y],…] }
//   boss   : { t:"boss", x, y, l }            add : { t:"add", x, y, l }
//   zone   : cercle { t:"zone", x, y, r, c:"danger"|"sur"|"eau"|"info", l }
//   rect   : { t:"rect", x, y, w, h, c, l }
//   cone   : { t:"cone", x, y, dir (degrés, 0 = droite, 90 = bas), r, a (ouverture), c, l }
//   fleche : { t:"fleche", x1, y1, x2, y2, c, l }
//   ecart  : anneau pointillé d'écartement { t:"ecart", x, y, r }
//   txt    : { t:"txt", x, y, l }
window.PLACEMENTS = {
  "bandalar": [
    { titre: "Placement général", salle: "rond", notes: "Boss dos au raid, tréants ramenés sur le boss. Distance et soigneurs écartés de 10 m sur la moitié basse.", el: [
      { t: "cone", x: 50, y: 30, dir: -90, r: 24, a: 70, c: "danger", l: "Wild Slash" },
      { t: "boss", x: 50, y: 30, l: "Bandalar" },
      { t: "p", r: "T", pts: [[50, 22]] },
      { t: "p", r: "M", pts: [[44, 37], [50, 38], [56, 37]] },
      { t: "add", x: 80, y: 30, l: "Tréants" }, { t: "p", r: "T", pts: [[73, 33]] },
      { t: "fleche", x1: 70, y1: 34, x2: 59, y2: 33, l: "" },
      { t: "p", r: "D", pts: [[28, 52], [40, 56], [52, 58], [64, 56], [76, 52]] },
      { t: "p", r: "H", pts: [[34, 62], [58, 63]] },
      { t: "ecart", x: 40, y: 56, r: 5 },
      { t: "txt", x: 50, y: 67, l: "Heaven's Wrath : 5 s pour sortir du groupe" }
    ] }
  ],
  "old-gloomlurker": [
    { titre: "Placement et recherche de l'horreur", salle: "rond", notes: "Tanks au centre au milieu des marqueurs. Deux soigneurs restent, le reste part tuer l'horreur dès son apparition (vision 23 m).", el: [
      { t: "zone", x: 50, y: 35, r: 23, c: "info", l: "" },
      { t: "boss", x: 50, y: 35, l: "Gloomlurker" },
      { t: "p", r: "T", pts: [[46, 30], [54, 30]] },
      { t: "p", r: "H", pts: [[44, 44], [56, 44]] },
      { t: "txt", x: 50, y: 13, l: "Marqueurs autour du centre" },
      { t: "add", x: 82, y: 54, l: "Horreur" },
      { t: "p", r: "D", pts: [[70, 48], [74, 58], [66, 60]] }, { t: "p", r: "M", pts: [[88, 48], [90, 56]] }, { t: "p", r: "H", pts: [[64, 53], [78, 64]] },
      { t: "fleche", x1: 58, y1: 42, x2: 70, y2: 50, l: "" },
      { t: "fleche", x1: 46, y1: 40, x2: 30, y2: 48, c: "sur", l: "boss loin de l'horreur" }
    ] }
  ],
  "sylvestris-dusksong": [
    { titre: "Phases 1 et 2", salle: "rond", notes: "Tank contre le pilier (recul de Charged Shot). Tout le monde écarté de 11 m, deux groupes de mêlée à gauche et à droite.", el: [
      { t: "rect", x: 46, y: 6, w: 8, h: 6, c: "mur", l: "Pilier" },
      { t: "boss", x: 50, y: 22, l: "Sylvestris / Stormwraith" },
      { t: "p", r: "T", pts: [[50, 15], [58, 15]] },
      { t: "p", r: "M", pts: [[38, 26], [42, 32], [62, 32], [66, 26]] },
      { t: "p", r: "D", pts: [[20, 44], [34, 50], [50, 54], [66, 50], [80, 44]] },
      { t: "p", r: "H", pts: [[28, 60], [50, 64], [72, 60]] },
      { t: "ecart", x: 50, y: 54, r: 7 }, { t: "txt", x: 50, y: 46, l: "11 m entre chaque joueur" },
      { t: "zone", x: 82, y: 58, r: 6, c: "danger", l: "Rain of Arrows" }
    ] },
    { titre: "Phase 3 (les deux)", salle: "rond", notes: "Un tank par boss, bien séparés. La mêlée reste hors de Lightning Aura (10 m) autant que possible.", el: [
      { t: "boss", x: 30, y: 24, l: "Sylvestris" }, { t: "p", r: "T", pts: [[30, 16]] },
      { t: "boss", x: 70, y: 24, l: "Stormwraith" }, { t: "p", r: "T", pts: [[70, 16]] },
      { t: "zone", x: 70, y: 24, r: 10, c: "danger", l: "" },
      { t: "p", r: "M", pts: [[24, 30], [36, 30]] },
      { t: "p", r: "D", pts: [[20, 50], [36, 54], [50, 48], [64, 54], [80, 50]] },
      { t: "p", r: "H", pts: [[34, 63], [66, 63]] },
      { t: "txt", x: 70, y: 39, l: "Lightning Aura" }
    ] }
  ],
  "ancient-of-decay": [
    { titre: "Côté dissipation, côté déplacement", salle: "rond", notes: "Mycosis : aller à gauche avant d'être dissipé, les champignons s'y accumulent. Le reste du raid garde la droite libre pour bouger ensemble pendant Putrefaction.", el: [
      { t: "cone", x: 50, y: 22, dir: -90, r: 18, a: 60, c: "danger", l: "Rotting Breath" },
      { t: "boss", x: 50, y: 22, l: "Ancient of Decay" },
      { t: "p", r: "T", pts: [[50, 15], [57, 15]] },
      { t: "rect", x: 6, y: 34, w: 26, h: 28, c: "danger", l: "Champignons" },
      { t: "add", x: 14, y: 44, l: "" }, { t: "add", x: 22, y: 52, l: "" },
      { t: "p", r: "D", pts: [[22, 40]] }, { t: "fleche", x1: 40, y1: 44, x2: 26, y2: 42, l: "Mycosis" },
      { t: "p", r: "M", pts: [[44, 30], [56, 30]] },
      { t: "p", r: "D", pts: [[48, 48], [56, 52], [64, 48]] }, { t: "p", r: "H", pts: [[52, 58], [62, 60]] },
      { t: "fleche", x1: 66, y1: 62, x2: 86, y2: 54, c: "sur", l: "Putrefaction : ensemble" }
    ] }
  ],
  "time-lost-battalion": [
    { titre: "Boss actif et adds", salle: "rond", notes: "Le raid suit le boss actif. Le tank libre ramène les adds dessus. Basaltus : ne jamais être devant lui (Boulder Toss).", el: [
      { t: "boss", x: 50, y: 26, l: "Boss actif" }, { t: "p", r: "T", pts: [[50, 18]] },
      { t: "cone", x: 50, y: 26, dir: -90, r: 22, a: 26, c: "danger", l: "Boulder Toss (Basaltus)" },
      { t: "add", x: 82, y: 20, l: "Adds" }, { t: "p", r: "T", pts: [[76, 22]] },
      { t: "fleche", x1: 74, y1: 24, x2: 58, y2: 28, l: "" },
      { t: "p", r: "M", pts: [[44, 33], [56, 33]] },
      { t: "p", r: "D", pts: [[26, 48], [40, 54], [54, 54], [68, 50]] }, { t: "ecart", x: 40, y: 54, r: 6 },
      { t: "p", r: "H", pts: [[34, 63], [58, 63]] },
      { t: "zone", x: 20, y: 30, r: 6, c: "danger", l: "Fel Fire" },
      { t: "p", r: "D", pts: [[88, 44]] }, { t: "fleche", x1: 74, y1: 48, x2: 85, y2: 45, l: "" }, { t: "txt", x: 82, y: 56, l: "Arcane Bloom : sortir" }
    ] }
  ],
  "gharalis-the-abyssal": [
    { titre: "Près de l'eau", salle: "rect", notes: "Gharalis près de l'eau. Le raid écarté au bord, avec des passages libres. Reeking Miasma : un aller-retour dans l'eau claire, jamais quand elle bout.", el: [
      { t: "rect", x: 4, y: 4, w: 92, h: 18, c: "eau", l: "Eau (bout par moments)" },
      { t: "boss", x: 50, y: 30, l: "Gharalis" }, { t: "p", r: "T", pts: [[50, 24], [58, 26]] },
      { t: "p", r: "M", pts: [[44, 36], [56, 36]] },
      { t: "p", r: "D", pts: [[18, 46], [32, 50], [68, 50], [82, 46]] },
      { t: "p", r: "H", pts: [[30, 62], [50, 62], [70, 62]] },
      { t: "p", r: "D", pts: [[22, 28]] }, { t: "fleche", x1: 22, y1: 40, x2: 22, y2: 20, c: "sur", l: "Miasma" },
      { t: "zone", x: 62, y: 54, r: 5, c: "danger", l: "Rotting Spit" }
    ] }
  ],
  "kathris-the-haunted": [
    { titre: "Phase principale", salle: "rond", notes: "Placement libre : interruptions de Shriek et décurse de Tortured Mind passent avant tout.", el: [
      { t: "boss", x: 50, y: 28, l: "Kathris" }, { t: "p", r: "T", pts: [[50, 20], [58, 21]] },
      { t: "p", r: "M", pts: [[44, 35], [50, 36], [56, 35]] },
      { t: "p", r: "D", pts: [[28, 50], [42, 54], [58, 54], [72, 50]] },
      { t: "p", r: "H", pts: [[38, 63], [62, 63]] },
      { t: "txt", x: 50, y: 44, l: "Shriek : interrompre" }
    ] },
    { titre: "Intermissions (30, 20, 10 %)", salle: "rond", notes: "Soul Rip : courir loin du boss, groupés, pour que les fantômes apparaissent au même endroit et meurent avant d'atteindre Kathris.", el: [
      { t: "boss", x: 50, y: 35, l: "Kathris" }, { t: "zone", x: 50, y: 35, r: 9, c: "danger", l: "" },
      { t: "txt", x: 50, y: 24, l: "Soul Tether : pas au contact" },
      { t: "p", r: "D", pts: [[82, 30], [86, 36], [82, 42]] }, { t: "fleche", x1: 60, y1: 36, x2: 78, y2: 36, l: "Soul Rip" },
      { t: "add", x: 76, y: 52, l: "Fantômes" },
      { t: "p", r: "M", pts: [[68, 52], [70, 60]] }, { t: "p", r: "T", pts: [[64, 46]] },
      { t: "fleche", x1: 74, y1: 54, x2: 56, y2: 42, c: "danger", l: "" }
    ] }
  ],
  "anara-chillwind": [
    { titre: "Phase arcane", salle: "rond", notes: "Après chaque Starfall, tout le raid se décale ensemble dans un sens annoncé avant le pull (les guides varient : horaire ou antihoraire). Les marques se font dissiper au bord, à l'écart.", el: [
      { t: "rect", x: 40, y: 60, w: 20, h: 8, c: "mur", l: "Pont" },
      { t: "boss", x: 50, y: 22, l: "Anara" }, { t: "p", r: "T", pts: [[50, 15], [58, 16]] },
      { t: "p", r: "M", pts: [[44, 29], [56, 29]] },
      { t: "p", r: "D", pts: [[30, 40], [40, 44], [60, 44], [70, 40]] }, { t: "p", r: "H", pts: [[36, 50], [64, 50]] },
      { t: "zone", x: 22, y: 30, r: 7, c: "danger", l: "Starfall" },
      { t: "fleche", x1: 74, y1: 34, x2: 76, y2: 48, c: "sur", l: "sens annoncé" },
      { t: "p", r: "D", pts: [[50, 56]] }, { t: "fleche", x1: 50, y1: 47, x2: 50, y2: 54, l: "Marque" }
    ] },
    { titre: "Phase ombre (~50 %)", salle: "rond", notes: "Singularity attire vers une masse d'ombre : rester loin d'Anara pendant la canalisation.", el: [
      { t: "boss", x: 50, y: 30, l: "Anara" }, { t: "zone", x: 50, y: 30, r: 14, c: "danger", l: "Singularity" },
      { t: "p", r: "T", pts: [[50, 20]] },
      { t: "p", r: "D", pts: [[16, 40], [24, 54], [76, 54], [84, 40]] }, { t: "p", r: "M", pts: [[30, 58], [70, 58]] },
      { t: "p", r: "H", pts: [[40, 64], [60, 64]] },
      { t: "fleche", x1: 36, y1: 34, x2: 22, y2: 40, l: "" }, { t: "fleche", x1: 64, y1: 34, x2: 78, y2: 40, l: "" }
    ] }
  ],
  "elder-minderel": [
    { titre: "Phase 1 : sauver Ala'ro", salle: "rond", notes: "Une chasseresse par tank, éloignées l'une de l'autre. Les soigneurs entre Ala'ro et les tanks, les ours kités et tués en premier.", el: [
      { t: "add", x: 50, y: 18, l: "Ala'ro" }, { t: "p", r: "H", pts: [[42, 26], [50, 28], [58, 26]] },
      { t: "boss", x: 20, y: 40, l: "Chasseresse" }, { t: "p", r: "T", pts: [[14, 34]] },
      { t: "boss", x: 80, y: 40, l: "Chasseresse" }, { t: "p", r: "T", pts: [[86, 34]] },
      { t: "zone", x: 80, y: 40, r: 9, c: "danger", l: "" }, { t: "txt", x: 80, y: 54, l: "Lunar Rage : s'éloigner" },
      { t: "p", r: "M", pts: [[26, 46], [30, 40]] },
      { t: "p", r: "D", pts: [[40, 50], [50, 54], [60, 50]] },
      { t: "add", x: 50, y: 64, l: "Druid of the Claw" }, { t: "fleche", x1: 50, y1: 58, x2: 50, y2: 61, l: "" }
    ] },
    { titre: "Phase 2 : le boss", salle: "rond", notes: "Cyclone part du boss et revient : se placer d'avance hors de sa ligne.", el: [
      { t: "boss", x: 50, y: 26, l: "Elder Minderel" }, { t: "p", r: "T", pts: [[50, 18], [58, 19]] },
      { t: "rect", x: 72, y: 34, w: 16, h: 7, c: "danger", l: "Cyclone" }, { t: "txt", x: 80, y: 47, l: "aller-retour" },
      { t: "fleche", x1: 55, y1: 29, x2: 72, y2: 36, c: "danger", l: "" },
      { t: "p", r: "M", pts: [[44, 33], [56, 33]] },
      { t: "p", r: "D", pts: [[22, 46], [36, 52], [56, 54], [72, 50]] }, { t: "p", r: "H", pts: [[34, 62], [60, 63]] }
    ] }
  ],
  "tracker-stillwind": [
    { titre: "Phase feu", salle: "rond", notes: "Personne devant le boss (Burning Blade). Le cône de Multi-Shot part vers un joueur au hasard : en sortir.", el: [
      { t: "cone", x: 50, y: 24, dir: -90, r: 14, a: 70, c: "danger", l: "Burning Blade" },
      { t: "boss", x: 50, y: 24, l: "Stillwind" }, { t: "p", r: "T", pts: [[50, 17]] },
      { t: "cone", x: 50, y: 24, dir: 130, r: 34, a: 30, c: "danger", l: "Multi-Shot" },
      { t: "p", r: "M", pts: [[44, 31], [56, 31]] },
      { t: "p", r: "D", pts: [[54, 50], [66, 52], [78, 46]] }, { t: "p", r: "H", pts: [[60, 62], [74, 60]] },
      { t: "p", r: "D", pts: [[30, 50]] }, { t: "fleche", x1: 30, y1: 50, x2: 44, y2: 54, c: "sur", l: "" }
    ] },
    { titre: "Phase glace", salle: "rond", notes: "Ne pas déclencher les pièges. Face au vent pour Howling Wind : une plaque de glace aide à ne pas être éjecté.", el: [
      { t: "boss", x: 50, y: 28, l: "Stillwind" }, { t: "p", r: "T", pts: [[50, 20], [58, 21]] },
      { t: "zone", x: 30, y: 40, r: 3, c: "danger", l: "Piège" }, { t: "zone", x: 70, y: 46, r: 3, c: "danger", l: "Piège" },
      { t: "fleche", x1: 10, y1: 56, x2: 30, y2: 56, c: "info", l: "Howling Wind" },
      { t: "p", r: "M", pts: [[44, 35], [56, 35]] },
      { t: "p", r: "D", pts: [[40, 52], [52, 56], [64, 54]] }, { t: "p", r: "H", pts: [[46, 63], [60, 63]] }
    ] }
  ],
  "council-of-thorns": [
    { titre: "Placement général", salle: "rond", notes: "Un druide par coin, à plus de 20 m les uns des autres. Baelin derrière un pilier (Empowering Roar). Distance et soigneurs au centre, mêlée sur Sendariel. Les tréants sont ramenés au tank de Sendariel.", el: [
      { t: "boss", x: 18, y: 18, l: "Mave" }, { t: "p", r: "T", pts: [[24, 22]] }, { t: "ecart", x: 18, y: 18, r: 10 },
      { t: "boss", x: 82, y: 18, l: "Starsong" }, { t: "p", r: "T", pts: [[76, 22]] }, { t: "ecart", x: 82, y: 18, r: 10 },
      { t: "rect", x: 72, y: 46, w: 6, h: 6, c: "info", l: "Pilier" },
      { t: "boss", x: 86, y: 56, l: "Baelin" }, { t: "p", r: "T", pts: [[82, 52]] },
      { t: "boss", x: 18, y: 56, l: "Sendariel" }, { t: "p", r: "T", pts: [[24, 54]] }, { t: "p", r: "M", pts: [[14, 50], [22, 62]] },
      { t: "add", x: 32, y: 60, l: "Tréants" }, { t: "fleche", x1: 40, y1: 62, x2: 34, y2: 61, c: "info", l: "" },
      { t: "p", r: "D", pts: [[42, 30], [50, 28], [58, 30], [46, 40], [56, 40]] }, { t: "p", r: "H", pts: [[44, 48], [56, 48]] }
    ] }
  ],
  "well-of-sorrow": [
    { titre: "Placement général", salle: "rond", notes: "Toujours quelqu'un au corps à corps (Violent Swell). Avec Power Overwhelming, écartés de 8 m. Charges trop hautes : passer dans une flaque verte.", el: [
      { t: "boss", x: 50, y: 28, l: "Well of Sorrow" }, { t: "p", r: "T", pts: [[50, 20]] },
      { t: "p", r: "M", pts: [[42, 34], [50, 36], [58, 34]] },
      { t: "add", x: 80, y: 26, l: "Corrupted Tears" },
      { t: "zone", x: 18, y: 40, r: 5, c: "sur", l: "Flaque verte" },
      { t: "p", r: "D", pts: [[30, 54], [44, 56], [58, 56], [72, 52]] }, { t: "ecart", x: 44, y: 56, r: 5 },
      { t: "p", r: "H", pts: [[38, 64], [62, 64]] }
    ] }
  ],
  "amethrax": [
    { titre: "Placement général", salle: "rect", notes: "Boss dos au mur, raid derrière lui. Chaque nouveau cristal : le tank déplace le boss et le raid suit, loin du cristal.", el: [
      { t: "cone", x: 50, y: 18, dir: -90, r: 14, a: 70, c: "danger", l: "" },
      { t: "boss", x: 50, y: 18, l: "Amethrax" }, { t: "p", r: "T", pts: [[50, 10], [58, 12]] },
      { t: "txt", x: 50, y: 5, l: "Mur (Crystal Breaker : frontal + recul)" },
      { t: "p", r: "M", pts: [[44, 25], [56, 25]] },
      { t: "p", r: "D", pts: [[34, 42], [46, 46], [58, 46], [70, 42]] }, { t: "p", r: "H", pts: [[40, 56], [60, 56]] },
      { t: "zone", x: 84, y: 52, r: 9, c: "danger", l: "Unstable Amethyst" },
      { t: "fleche", x1: 70, y1: 34, x2: 30, y2: 34, c: "sur", l: "déplacer loin du cristal" }
    ] }
  ],
  "chillhowl": [
    { titre: "Placement général", salle: "rond", notes: "Écartés de 5 m en permanence, boss au bord. À la fin de Frigid Squall, être à plus de 20 m du boss.", el: [
      { t: "boss", x: 50, y: 20, l: "Chillhowl" }, { t: "p", r: "T", pts: [[50, 12], [58, 13]] },
      { t: "zone", x: 50, y: 20, r: 18, c: "danger", l: "" }, { t: "txt", x: 50, y: 41, l: "Furious Smash : 20 m" },
      { t: "p", r: "M", pts: [[42, 26], [58, 26]] },
      { t: "p", r: "D", pts: [[22, 50], [36, 54], [50, 56], [64, 54], [78, 50]] }, { t: "ecart", x: 50, y: 56, r: 4 },
      { t: "p", r: "H", pts: [[36, 64], [64, 64]] },
      { t: "fleche", x1: 58, y1: 30, x2: 70, y2: 44, c: "sur", l: "" }, { t: "fleche", x1: 42, y1: 30, x2: 30, y2: 44, c: "sur", l: "" }
    ] }
  ],
  "elder-tangleclaw": [
    { titre: "Placement et priorités", salle: "rond", notes: "Écartés de 5 m (Chain Lightning). Ordre : bulles d'eau sur soigneur ou mêlée, puis totem de feu, de vent, autres bulles, eau, terre.", el: [
      { t: "boss", x: 50, y: 26, l: "Tangleclaw" }, { t: "p", r: "T", pts: [[50, 18]] },
      { t: "add", x: 24, y: 22, l: "Totem 1" }, { t: "add", x: 76, y: 22, l: "Totem 2" },
      { t: "p", r: "M", pts: [[44, 33], [56, 33]] },
      { t: "p", r: "D", pts: [[22, 48], [36, 52], [50, 54], [64, 52], [78, 48]] }, { t: "ecart", x: 64, y: 52, r: 4 },
      { t: "p", r: "H", pts: [[38, 62], [62, 62]] },
      { t: "p", r: "T", pts: [[86, 38]] }, { t: "txt", x: 86, y: 46, l: "Rumblers" }
    ] }
  ],
  "khalith-the-dreadspinner": [
    { titre: "Fixate autour d'Arrax", salle: "rond", notes: "Arrax tanké au centre. La cible de Fixate tourne autour d'Arrax, Khalith ralenti, pour que la mêlée la cleave en même temps.", el: [
      { t: "boss", x: 50, y: 34, l: "Arrax" }, { t: "p", r: "T", pts: [[50, 26]] },
      { t: "zone", x: 50, y: 34, r: 16, c: "info", l: "" },
      { t: "boss", x: 66, y: 22, l: "Khalith" }, { t: "p", r: "D", pts: [[72, 36]] },
      { t: "fleche", x1: 70, y1: 26, x2: 72, y2: 32, c: "danger", l: "" },
      { t: "fleche", x1: 72, y1: 42, x2: 56, y2: 52, c: "sur", l: "tourner" },
      { t: "p", r: "M", pts: [[44, 40], [56, 40], [58, 28]] },
      { t: "p", r: "D", pts: [[20, 50], [30, 58], [80, 58]] }, { t: "p", r: "H", pts: [[40, 63], [62, 63]] }
    ] }
  ],
  "onyxia": [
    { titre: "Phases 1 et 3 (au sol)", salle: "rond", notes: "Onyxia au nord, dos au mur. Personne devant (souffle, Wing Buffet) ni derrière (Tail Sweep) : tout le monde sur les flancs. Phase 3 : éviter les fissures.", el: [
      { t: "cone", x: 50, y: 24, dir: -90, r: 18, a: 70, c: "danger", l: "Souffle / Wing Buffet" },
      { t: "cone", x: 50, y: 24, dir: 90, r: 18, a: 60, c: "danger", l: "Tail Sweep" },
      { t: "boss", x: 50, y: 24, l: "Onyxia" }, { t: "p", r: "T", pts: [[50, 17], [55, 18]] },
      { t: "p", r: "M", pts: [[38, 22], [38, 30], [62, 22], [62, 30]] },
      { t: "p", r: "D", pts: [[18, 22], [20, 34], [82, 22], [80, 34]] },
      { t: "p", r: "H", pts: [[22, 48], [78, 48]] }
    ] },
    { titre: "Phase 2 (en vol)", salle: "rond", notes: "Écartés de 8-10 m pour Fireball. Tanks à gauche et à droite pour les dragonnets. Au souffle, quitter sa trajectoire aussitôt.", el: [
      { t: "boss", x: 50, y: 35, l: "Onyxia (vol)" },
      { t: "rect", x: 44, y: 6, w: 12, h: 58, c: "danger", l: "" }, { t: "txt", x: 50, y: 62, l: "Trajectoire du souffle" },
      { t: "p", r: "T", pts: [[12, 34], [88, 34]] }, { t: "add", x: 12, y: 46, l: "Dragonnets" }, { t: "add", x: 88, y: 46, l: "Dragonnets" },
      { t: "p", r: "D", pts: [[26, 20], [34, 30], [28, 44], [66, 20], [74, 30], [70, 44]] }, { t: "ecart", x: 34, y: 30, r: 5 },
      { t: "p", r: "H", pts: [[30, 56], [70, 56]] }, { t: "p", r: "M", pts: [[20, 40], [80, 40]] }
    ] }
    ,
    { titre: "Souffle depuis le nord-est", salle: "rond", notes: "Onyxia vole autour de la salle et souffle à travers, depuis sa position. Dès l'alerte, se mettre sur un côté de son axe, jamais au milieu.", el: [
      { t: "couloir", x1: 78, y1: 12, x2: 24, y2: 62, w: 15, c: "danger", l: "Deep Breath" },
      { t: "boss", x: 84, y: 8, l: "" },
      { t: "p", r: "T", pts: [[50, 6]] }, { t: "p", r: "M", pts: [[38, 9], [78, 40]] },
      { t: "p", r: "D", pts: [[30, 18], [68, 58]] }, { t: "p", r: "H", pts: [[22, 32], [72, 48]] }
    ] },
    { titre: "Souffle depuis le sud", salle: "rond", notes: "Axe nord-sud : le raid se répartit à gauche et à droite du couloir.", el: [
      { t: "couloir", x1: 50, y1: 60, x2: 50, y2: 7, w: 13, c: "danger", l: "Deep Breath" },
      { t: "boss", x: 50, y: 65, l: "" },
      { t: "p", r: "D", pts: [[32, 14], [70, 16]] }, { t: "p", r: "H", pts: [[30, 22], [72, 24]] },
      { t: "p", r: "M", pts: [[32, 31], [70, 32]] }, { t: "p", r: "T", pts: [[68, 46]] }
    ] },
    { titre: "Souffle depuis le nord-ouest", salle: "rond", notes: "Axe en diagonale : un groupe au nord-est, l'autre au sud-ouest.", el: [
      { t: "couloir", x1: 22, y1: 12, x2: 78, y2: 60, w: 15, c: "danger", l: "Deep Breath" },
      { t: "boss", x: 16, y: 8, l: "" },
      { t: "p", r: "H", pts: [[50, 5], [30, 47]] }, { t: "p", r: "D", pts: [[62, 11], [32, 56]] },
      { t: "p", r: "M", pts: [[72, 20], [24, 40]] }, { t: "p", r: "T", pts: [[20, 31]] }
    ] },
    { titre: "Souffle depuis l'ouest", salle: "rond", notes: "Axe est-ouest : un groupe au nord, l'autre au sud.", el: [
      { t: "couloir", x1: 12, y1: 35, x2: 92, y2: 35, w: 14, c: "danger", l: "Deep Breath" },
      { t: "boss", x: 6, y: 35, l: "" },
      { t: "p", r: "H", pts: [[44, 12], [60, 56]] }, { t: "p", r: "D", pts: [[58, 12], [44, 58]] },
      { t: "p", r: "M", pts: [[52, 21], [52, 49]] }, { t: "p", r: "T", pts: [[32, 48]] }
    ] }
  ]
};
