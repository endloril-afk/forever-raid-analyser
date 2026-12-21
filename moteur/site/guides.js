// Fiches des boss de WoW Forever : synthèse rédigée pour la guilde à partir des guides de Method.gg
// (lien vers le guide complet dans chaque fiche). Les noms de capacités restent en anglais pour
// correspondre à ceux des logs Warcraft Logs.
//
// Types de mécanique :
//   evitable        : dégâts qu'on peut éviter entièrement (se déplacer, s'écarter, sortir de zone)
//   evitable_hors_tank : évitable pour tout le monde sauf le tank qui l'encaisse
//   interrompre     : sort à interrompre
//   dissiper        : débuff à dissiper (au bon endroit / au bon moment)
//   tank            : mécanique de tank (changement de tank, défensifs)
//   encaisser       : dégâts de raid inévitables, à soigner
//   position        : placement / écartement
//   adds            : monstres à gérer
//   bonus           : effet utile au raid (ses « dégâts subis » sont normaux)
window.GUIDES = [
  // ───────────────────────── Hyjal Summit (20 joueurs) ─────────────────────────
  {
    id: "bandalar", raid: "Hyjal Summit", nom: "Bandalar", logs: ["Bandalar", "Bandalar, Summit Guardian"],
    duree: "3-4 min", difficulte: "2/5", compo: "2-3 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/bandalar",
    resume: "Combat sur une seule phase, aux timers réguliers. On alterne entre le boss et les vagues de tréants, et chacun doit gérer sa zone de dégâts quand il est ciblé.",
    roles: {
      tank: ["Tank principal : garder le boss dos au raid (Wild Slash frappe devant lui), défensif prêt si on est bas en vie.", "Tanks d'adds : récupérer les 7 tréants (vers 15-20 s puis chaque minute) et les ramener sur le boss pour le cleave."],
      soins: ["Prévoir des soigneurs attitrés au tank du boss et aux tanks d'adds.", "Les tréants visent d'abord les soigneurs : paladins prêts à poser Blessing of Protection.", "Dissiper Entangling Roots tout de suite : il précède Heaven's Wrath de quelques secondes."],
      distance: ["Se placer d'avance à ~10 m les uns des autres sur la moitié basse de la plateforme.", "Taper le boss pendant l'arrivée des tréants, puis basculer dessus une fois la menace prise."],
      melee: ["Si vous recevez Heaven's Wrath, vous avez 5 s pour sortir du groupe.", "Rester derrière le boss (Wild Slash), Thorns Aura renvoie un peu de dégâts au corps à corps."]
    },
    mecas: [
      { nom: "Force of Nature", type: "adds", note: "7 tréants (~30 000 PV) toutes les minutes, à ramener sur le boss." },
      { nom: "Entangling Roots", type: "dissiper", note: "Enracine 9 s, à dissiper aussitôt (magie)." },
      { nom: "Heaven's Wrath", type: "position", note: "3 cibles, gros dégâts dans un rayon de 10 m : rester écartés." },
      { nom: "Wild Slash", type: "evitable_hors_tank", note: "Frontal très violent toutes les ~20 s : personne d'autre que le tank devant." },
      { nom: "Thorns Aura", type: "encaisser", note: "Petits dégâts renvoyés aux attaques au corps à corps." }
    ]
  },
  {
    id: "old-gloomlurker", raid: "Hyjal Summit", nom: "Old Gloomlurker", logs: ["Old Gloomlurker"],
    duree: "~3 min", difficulte: "1/5", compo: "2 tanks · 4 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/old-gloomlurker",
    resume: "Une brume limite la vue à 23 m. Le cœur du combat : trouver et tuer vite l'horreur cachée dans la brume, qui fait mal à tout le raid tant qu'elle vit.",
    roles: {
      tank: ["Tanker le boss au centre, entouré de marqueurs posés avant le pull.", "Mournful Blow repousse et efface la menace : l'autre tank provoque tout de suite.", "Éloigner le boss de l'horreur, qui se soigne près de lui."],
      soins: ["Deux soigneurs partent avec les DPS chercher l'horreur, les deux autres restent avec les tanks.", "Gruesome Wail (physique) toutes les 15-20 s : soins de groupe."],
      distance: ["Dès l'apparition de l'horreur (30 s puis toutes les 45 s), la localiser grâce aux marqueurs et la tuer en priorité."],
      melee: ["Même priorité : l'horreur n'a pas besoin d'être tankée, il faut juste la tuer vite."]
    },
    mecas: [
      { nom: "Unnerving Mist", type: "position", note: "Vision limitée à 23 m tout le combat : utiliser les marqueurs." },
      { nom: "Beseech the Mists", type: "adds", note: "Invoque une Mist-Forgotten Horror à 50 m max, à tuer au plus vite." },
      { nom: "Writhing Agony", type: "encaisser", note: "Dégâts de raid toutes les 2 s tant que l'horreur vit : se réduit en la tuant vite." },
      { nom: "Renewing Fog", type: "position", note: "L'horreur se soigne près du boss : écarter le boss." },
      { nom: "Gruesome Wail", type: "encaisser", note: "~1,7 k physique à tout le raid toutes les ~20 s." },
      { nom: "Mournful Blow", type: "tank", note: "Repousse et efface la menace du tank : provocation immédiate." }
    ]
  },
  {
    id: "sylvestris-dusksong", raid: "Hyjal Summit", nom: "Sylvestris Dusksong", logs: ["Sylvestris Dusksong", "Stormwraith"],
    duree: "5-6 min", difficulte: "2/5", compo: "2 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/sylvestris-dusksong",
    resume: "Trois phases sur une vie partagée : Sylvestris (100-80 %), son hippogriffe Stormwraith (80-60 %), puis les deux ensemble. Tout se joue sur l'écartement et le placement pour éviter les dégâts qui rebondissent.",
    roles: {
      tank: ["Charged Shot (toutes les 17-22 s) : provoquer pendant l'incantation, pas après ; tanker contre le pilier pour le recul.", "Stormwraith : changer de tank après 2-3 charges de Rupture.", "Phase 3 : un tank par boss, échanger après chaque Charged Shot. Replacer le boss après Storm Leap."],
      soins: ["Rester à 11 m des autres (Ricochet, Storm Leap).", "Ruination (8 joueurs, toutes les ~20 s) tue en 10 s : décurser en priorité.", "Phase 3 : la mêlée prend Lightning Aura en continu."],
      distance: ["S'écarter d'au moins 11 m, sortir de Rain of Arrows.", "Mages et druides équilibre répartis dans la salle pour décurser Ruination partout."],
      melee: ["Deux groupes de mêlée, à gauche et à droite, à portée max.", "Sortir de Rain of Arrows ; les druides féraux aident à décurser."]
    },
    mecas: [
      { nom: "Charged Shot", type: "tank", note: "~8 k au tank, recul et menace effacée : provocation pendant l'incantation." },
      { nom: "Rain of Arrows", type: "evitable", note: "Zone de 20 s sur un joueur au hasard : en sortir." },
      { nom: "Ricochet", type: "position", note: "Rebondit jusqu'à 20 fois (~2 k chacun) : rester écartés." },
      { nom: "Storm Leap", type: "position", note: "~2,3 k au joueur ciblé et à ceux à moins de 10 m, ralentit." },
      { nom: "Ruination", type: "dissiper", note: "Malédiction sur 8 joueurs, ~8-10 k après 10 s si non dissipée (mortel)." },
      { nom: "Rupture", type: "tank", note: "Saignement cumulable : changer de tank à 2-3 charges." },
      { nom: "Lightning Aura", type: "encaisser", note: "Phase 3 : dégâts continus à moins de 10 m de Stormwraith." },
      { nom: "Elune's Grace", type: "position", note: "À 80 %, Sylvestris devient quasi invulnérable jusqu'à 60 % de Stormwraith." }
    ]
  },
  {
    id: "ancient-of-decay", raid: "Hyjal Summit", nom: "Ancient of Decay", logs: ["Ancient of Decay"],
    duree: "3-4 min", difficulte: "3/5", compo: "2-3 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/ancient-of-decay",
    resume: "Combat de placement et de dissipation. Chaque Mycosis dissipée laisse un champignon au sol : si on les pose n'importe où, la salle se bouche et le raid n'a plus de place pour bouger pendant Putrefaction.",
    roles: {
      tank: ["Boss tourné dos au raid (Rotting Breath réduit les soins reçus).", "Changer de tank à 1-2 charges de Rotting Breath ; un 3e tank aide si les charges de Spore-Scarred montent."],
      soins: ["Ne dissiper Mycosis que quand le joueur est sur la zone prévue, à l'écart du chemin du raid.", "Pendant Putrefaction, bouger le moins possible avec son groupe."],
      distance: ["Avec Mycosis : aller sur le côté attribué pour être dissipé, jamais dans le passage.", "Putrefaction : se déplacer ensemble, peu et dans le même sens."],
      melee: ["Même règle : un côté pour les dissipations, l'autre pour se déplacer pendant Putrefaction."]
    },
    mecas: [
      { nom: "Mycosis", type: "dissiper", note: "2 joueurs, dégâts nature jusqu'à dissipation ; laisse un champignon : dissiper au bon endroit." },
      { nom: "Spore-Scarred", type: "evitable", note: "Débuff permanent et cumulable des champignons : ne pas marcher dedans." },
      { nom: "Putrefaction", type: "evitable", note: "Canalisation de 7 s (toutes les 30-40 s) qui fait exploser des champignons sous les joueurs." },
      { nom: "Rotting Breath", type: "tank", note: "Frontal : -25 % de soins reçus, cumulable. Changer de tank." },
      { nom: "Putrid Strike", type: "tank", note: "~3 k au tank, dangereux avec Rotting Breath." }
    ]
  },
  {
    id: "time-lost-battalion", raid: "Hyjal Summit", nom: "Time-Lost Battalion", logs: ["Time-Lost Battalion", "Vaelorian", "Basaltus", "Astraea"],
    duree: "4-5 min", difficulte: "2/5", compo: "2-3 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/time-lost-battalion",
    resume: "Trois boss qui s'enchaînent (Vaelorian, Basaltus, Astraea) avec des vagues d'adds. Le suivant arrive quand le précédent atteint 50 % et ce dernier se retire à 40 % ; deuxième tour jusqu'à 0 %.",
    roles: {
      tank: ["Le tank libre prend les adds et les ramène au boss, puis récupère le boss suivant.", "Vaelorian : bouger pendant Chaos Brand, reprovoquer dès la fin de Metamorphosis (menace effacée).", "Mettre le tank le plus solide sur Basaltus pour ses deux passages."],
      soins: ["Un soigneur attitré au tank des adds.", "Dissiper les 4 Fel Kindling, décurser Curse of the Mountain.", "Astraea : soigner pendant Prismatic Aegis, dissiper Arcane Bloom hors du raid."],
      distance: ["Rester sur le boss actif jusqu'à ce qu'il se retire, puis changer.", "Écartés de 10 m (Chaotic Attack), éviter Boulder Toss, sortir avec Arcane Bloom.", "Tout donner sur le bouclier de Prismatic Aegis."],
      melee: ["Éviter le feu de Chaos Brand et la trajectoire de Boulder Toss.", "Cleaver les adds ramenés sur le boss."]
    },
    mecas: [
      { nom: "Fel Fire", type: "evitable", note: "Flammes laissées au sol par Chaos Brand." },
      { nom: "Chaos Brand", type: "tank", note: "Le tank enflamme le sol 8 s : il doit bouger." },
      { nom: "Fel Kindling", type: "dissiper", note: "Magie sur 4 joueurs, blesse aussi les voisins." },
      { nom: "Chaotic Attack", type: "position", note: "Pendant Metamorphosis : 1,4 k dans 10 m, rester écartés." },
      { nom: "Boulder Toss", type: "evitable", note: "Rocher lancé devant Basaltus, souvent mortel." },
      { nom: "Curse of the Mountain", type: "dissiper", note: "Enracine (souvent juste avant Boulder Toss) : décurser vite." },
      { nom: "Avalanche Wave", type: "encaisser", note: "Petits dégâts et projection, sans danger." },
      { nom: "Prismatic Aegis", type: "encaisser", note: "Bouclier d'Astraea qui blesse le raid tant qu'il tient : le casser vite." },
      { nom: "Arcane Bloom", type: "dissiper", note: "Explose à la dissipation : sortir du raid avant." },
      { nom: "Phasic Rend", type: "tank", note: "DoT sur le tank qui touche tout le raid à sa fin." }
    ]
  },
  {
    id: "gharalis-the-abyssal", raid: "Hyjal Summit", nom: "Gharalis the Abyssal", logs: ["Gharalis the Abyssal"],
    duree: "2-4 min", difficulte: "2/5", compo: "2 tanks · 4 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/gharalis-the-abyssal",
    resume: "Il faut d'abord ramasser les 4 Pearls of Elune au fond de l'eau sans réveiller les Underdusk Frenzy. Ensuite on alterne : tuer Gharalis fait sortir Kathris 30 s ; si elle n'est pas à 40 % à temps, elle revient dans Gharalis, qui repart à 100 % et plus fragile.",
    roles: {
      tank: ["Garder Gharalis près de l'eau.", "Changer de tank après chaque Vicious Bite (~toutes les 20 s) et si le tank reçoit Reeking Miasma.", "Placer Kathris près du corps de Gharalis pour enchaîner."],
      soins: ["Boiling Scream ne se dissipe pas et dure presque tout le temps : soins de raid constants.", "Prioriser les joueurs sous Reeking Miasma et le tank après Vicious Bite."],
      distance: ["Se placer près de l'eau, écartés, en laissant des passages libres.", "Reeking Miasma : courir dans l'eau pour l'enlever, puis ressortir aussitôt (l'eau bout par moments).", "Esquiver les flaques de Rotting Spit (le projectile est lent et visible)."],
      melee: ["Mêmes règles : eau pour Reeking Miasma, éviter Rotting Spit.", "Tout donner sur Kathris pendant ses 30 s."]
    },
    mecas: [
      { nom: "Rotting Spit", type: "evitable", note: "3 projectiles lents qui laissent des flaques : on peut ne jamais être touché." },
      { nom: "Reeking Miasma", type: "dissiper", note: "Sur 3 joueurs (et voisins) : s'enlève uniquement en entrant dans l'eau." },
      { nom: "Boiling Water", type: "evitable", note: "Par moments, le boss fait bouillir l'eau : y rester blesse fortement, jusqu'à tuer. Entrer dans l'eau claire pour Reeking Miasma, puis ressortir aussitôt." },
      { nom: "Boiling Scream", type: "encaisser", note: "Dégâts de raid + DoT de 30 s, non dissipable : à soigner." },
      { nom: "Vicious Bite", type: "tank", note: "~10 k au tank + saignement 20 s : changer de tank." },
      { nom: "Unstable Possesion", type: "position", note: "Si Kathris revient : Gharalis +5 % de dégâts, +20 % de dégâts subis." }
    ],
    // Analyse des pulls : seules les erreurs sont affichées.
    analyse: [
      { capacite: "Rotting Spit", regle: "evitable", titre: "Touchés par Rotting Spit", conseil: "Les crachats sont lents et bien visibles : s'écarter avant l'impact et ne pas rester dans les flaques." },
      { capacite: "Vicious Bite", regle: "hors_tank", titre: "Vicious Bite sur un non-tank", conseil: "La morsure est pour les tanks : un DPS ou un soigneur touché signale une perte d'aggro ou un changement de tank raté." },
      { capacite: "Boiling Water", regle: "evitable", titre: "Restés dans l'eau bouillante", conseil: "L'eau sert seulement à retirer Reeking Miasma : on y entre quand elle est claire et on ressort tout de suite. Quand elle bout, elle fait très mal." },
      { capacite: "Reeking Miasma", regle: "anormal", facteur: 2, titre: "Reeking Miasma gardé trop longtemps", conseil: "Courir dans l'eau (claire) dès qu'on l'a, et s'écarter des autres en attendant. Sont listés ceux qui en ont pris plus du double de la normale du pull." }
    ]
  },
  {
    id: "kathris-the-haunted", raid: "Hyjal Summit", nom: "Kathris the Haunted", logs: ["Kathris the Haunted"],
    duree: "3-4 min", difficulte: "4/5", compo: "2 tanks · 4 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/kathris-the-haunted",
    resume: "Vrai test de DPS. Une phase principale (interruption, malédictions, changement de tank) entrecoupée d'intermissions à 30, 20 et 10 % où des fantômes apparaissent et doivent mourir avant d'atteindre le boss. Chaque fantôme apparu renforce le boss pour la suite.",
    roles: {
      tank: ["Changer de tank après chaque Shrouding Bolt.", "Intermissions : ne pas rester sur Kathris (Soul Tether fait fuir), l'autre tank aide sur les fantômes."],
      soins: ["Décurser Tortured Mind en priorité (contrôle mental au bout de 12 s).", "Soigner le raid pendant Haunt."],
      distance: ["Interrompre Shriek (sinon gros dégâts et silence de 6 s).", "Soul Rip : courir loin du boss, groupé avec les autres ciblés.", "Tout sur les fantômes, étourdissements bienvenus (ils ne sont pas ralentissables)."],
      melee: ["Rien de particulier en phase principale.", "Intermissions : s'éloigner avec Soul Rip, puis tuer et étourdir les fantômes."]
    },
    mecas: [
      { nom: "Shriek", type: "interrompre", note: "2 s d'incantation : sinon dégâts de raid et silence 6 s." },
      { nom: "Tortured Mind", type: "dissiper", note: "Malédiction sur 7 joueurs, contrôle mental après 12 s." },
      { nom: "Shrouding Bolt", type: "tank", note: "Gros coup d'ombre, +100 % au suivant pendant 25 s : changer de tank." },
      { nom: "Haunt", type: "encaisser", note: "Canalisation de dégâts d'ombre sur le raid." },
      { nom: "Soul Rip", type: "position", note: "Intermissions (5, 8 puis 10 joueurs) : courir loin, un fantôme apparaît à la fin." },
      { nom: "Soul Tether", type: "evitable", note: "Ne pas être sur le boss pendant l'incantation (peur)." },
      { nom: "Soul Vigor", type: "adds", note: "+2 % de dégâts d'ombre par fantôme apparu : moins de fantômes = combat plus facile." }
    ]
  },
  {
    id: "anara-chillwind", raid: "Hyjal Summit", nom: "Anara Chillwind", logs: ["Anara Chillwind"],
    duree: "2-3 min", difficulte: "3/5", compo: "2 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/anara-chillwind",
    resume: "Combat d'exécution : des marques à dissiper au bon endroit et au bon moment, et Starfall qui tue sur place. Phase arcane (la plus dure) puis phase ombre à partir de ~50 %.",
    roles: {
      tank: ["Lunar Fire / Umbral Fire : l'autre tank provoque, le tank marqué part de l'autre côté se faire dissiper.", "Se rendre à la zone prévue avec Lunar Mark / Umbral Mark."],
      soins: ["Ne jamais dissiper une marque instantanément : attendre que le joueur soit à l'écart.", "Soigner Lunar Cascade ou s'abriter sous le pont."],
      distance: ["Après chaque Starfall, bouger avec le raid (sens horaire) : les étoiles tombent là où on était.", "Avec une marque, aller vers le pont pour être dissipé.", "Phase 2 : rester loin d'Anara pendant Singularity."],
      melee: ["Mêmes règles : Starfall = on bouge, marques dissipées à l'écart, loin de Singularity."]
    },
    mecas: [
      { nom: "Starfall", type: "evitable", note: "Tue souvent sur le coup : bouger juste après l'incantation." },
      { nom: "Collapsing Star", type: "evitable", note: "Zone laissée par une marque dissipée : ne pas rester dedans." },
      { nom: "Lunar Mark", type: "dissiper", note: "6 joueurs toutes les 15-20 s : dissiper à l'écart, ni trop tôt ni trop tard." },
      { nom: "Umbral Mark", type: "dissiper", note: "Même principe en phase 2 ; aspire les étoiles de la phase 1." },
      { nom: "Lunar Fire", type: "tank", note: "Explose sur le tank et ses voisins à la dissipation : se faire dissiper à l'écart." },
      { nom: "Umbral Fire", type: "tank", note: "Équivalent de Lunar Fire en phase 2." },
      { nom: "Lunar Cascade", type: "encaisser", note: "3 vagues avec recul vers 50 % : soigner ou se cacher sous le pont." },
      { nom: "Singularity", type: "evitable", note: "Attire vers une masse d'ombre mortelle 15 s : rester loin." }
    ]
  },
  {
    id: "elder-minderel", raid: "Hyjal Summit", nom: "Elder Minderel", logs: ["Elder Minderel"],
    duree: "6-7 min", difficulte: "3/5", compo: "2-3 tanks · 4 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/elder-minderel",
    resume: "Phase 1 : soigner Ala'ro jusqu'à 100 % en gérant deux chasseresses et des vagues d'adds. Phase 2 : le boss, toujours avec des adds, et une pluie de débuffs à dissiper.",
    roles: {
      tank: ["Phase 1 : une chasseresse chacun, tenues éloignées l'une de l'autre ; s'écarter pendant Lunar Rage.", "Prendre la menace des Druid of the Claw et les kiter.", "Phase 2 : changer de tank à chaque Faerie Fire."],
      soins: ["Phase 1 : HoT permanents sur Ala'ro, paladins entre tanks et Ala'ro.", "Phase 2 : dissiper Bloom (poison), Wither (maladie), Enfeeble (malédiction) ; Moonfire ne se dissipe pas."],
      distance: ["Priorité : Druid of the Claw > Druid of the Talon > chasseresses / boss > Blackthorne Sentinel.", "Ralentir et étourdir les Druid of the Claw (ils tuent leur cible s'ils l'atteignent).", "Se placer d'avance et esquiver Cyclone."],
      melee: ["Même priorité de cibles, changer de chasseresse quand Lunar Rage démarre.", "Esquiver Cyclone, attention à son retour vers le boss."]
    },
    mecas: [
      { nom: "Druid of the Claw", type: "adds", note: "Ours enragés qui tuent leur cible : kiter, ralentir, étourdir, tuer en premier." },
      { nom: "Druid of the Talon", type: "adds", note: "Draine Ala'ro en phase 1 (Debilitate), attaque le raid en phase 2." },
      { nom: "Lunar Rage", type: "evitable", note: "Chasseresse à 50 % : gros dégâts autour d'elle pendant 15 s, s'éloigner." },
      { nom: "Lucent Beam", type: "evitable", note: "Rayons au sol des chasseresses : en sortir." },
      { nom: "Cyclone", type: "evitable", note: "Part du boss et revient : étourdit 6 s et réduit les soins reçus." },
      { nom: "Bloom", type: "dissiper", note: "Poison sur 4 joueurs." },
      { nom: "Wither", type: "dissiper", note: "Maladie sur 4-5 joueurs." },
      { nom: "Enfeeble", type: "dissiper", note: "Malédiction sur 4 joueurs, explose après 10 s." },
      { nom: "Moonfire", type: "encaisser", note: "7 cibles, non dissipable : à soigner." },
      { nom: "Faerie Fire", type: "tank", note: "Réduit armure et résistances : changer de tank." }
    ]
  },
  {
    id: "tracker-stillwind", raid: "Hyjal Summit", nom: "Tracker Stillwind", logs: ["Tracker Stillwind"],
    duree: "3-4 min", difficulte: "4/5", compo: "2 tanks · 5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/tracker-stillwind",
    resume: "Alternance de phases feu et glace toutes les ~45 s. Exigeant pour les soigneurs, et très punitif pour les dégâts évitables : Multi-Shot en feu, pièges et vent en glace.",
    roles: {
      tank: ["Feu : Burning Blade touche aussi ceux devant le boss.", "Glace : changer de tank à chaque Pierce Armor, replacer le boss après Freezing Arrow.", "Le tank libre peut déclencher 1-2 pièges pour aider contre Howling Wind."],
      soins: ["Soigner les 4-6 joueurs touchés par Serrated Barb (la Luffa le retire).", "Biting Chill blesse tout le raid en continu."],
      distance: ["Feu : sortir du cône de Multi-Shot (surtout avec Serrated Barb).", "Glace : ne pas déclencher les pièges, se placer face au vent pour Howling Wind ; une plaque de glace aide à ne pas être éjecté."],
      melee: ["Ne pas rester devant le boss (Burning Blade).", "Mêmes règles pour Multi-Shot, les pièges et Howling Wind."]
    },
    mecas: [
      { nom: "Multi-Shot", type: "evitable", note: "Cône de 4 s vers un joueur au hasard toutes les 10 s : en sortir." },
      { nom: "Burning Blade", type: "evitable_hors_tank", note: "Frappe feu du tank qui touche aussi ceux devant." },
      { nom: "Freezing Arrow", type: "evitable", note: "Pose 2 pièges : les éviter (étourdit, laisse une plaque de glace)." },
      { nom: "Howling Wind", type: "position", note: "Pousse le raid ; être éjecté de l'arène tue." },
      { nom: "Serrated Barb", type: "encaisser", note: "4-6 joueurs, gros saignement 15 s." },
      { nom: "Biting Chill", type: "encaisser", note: "Petits dégâts de raid permanents." },
      { nom: "Pierce Armor", type: "tank", note: "-75 % d'armure 15 s : changer de tank." },
      { nom: "Chilling Blade", type: "tank", note: "DoT glace cumulable sur le tank." }
    ]
  },
  {
    id: "council-of-thorns", raid: "Hyjal Summit", nom: "Council of Thorns", logs: ["Council of Thorns", "Elder Sendariel", "Lady Starsong", "Baelin Ashleaf", "Mave Whisperwind"],
    duree: "5-6 min", difficulte: "4/5", compo: "4 tanks · 4-5 soigneurs",
    source: "https://www.method.gg/wow-forever/raids/hyjal-summit/council-of-thorns",
    resume: "Quatre druides qui partagent une seule barre de vie. Chacun renforce les autres à moins de 20 m : un tank par druide, les quatre bien séparés. Les priorités : couper chaque Tranquility de Mave, dissiper vite chez Starsong, nettoyer les tréants de Sendariel et ne jamais taper une cible sous Barkskin.",
    roles: {
      tank: ["Un druide chacun, emmené tout de suite à son coin, à plus de 20 m des autres.", "Mave (idéalement un guerrier) : couper chaque Tranquility.", "Baelin : rester presque plein de vie pour chaque Maul, et le garder derrière un pilier (Empowering Roar).", "Starsong : sortir de la flaque laissée par Moonfire une fois dissipé.", "Sendariel (idéalement un paladin) : ramasser les tréants, loin du raid à cause de Hurricane."],
      soins: ["Un soigneur dédié au tank de Baelin (Maul) et un au tank de Starsong (Starsurge).", "Dissiper tout de suite Mass Insect Swarm (poison) et le Moonfire du tank de Starsong (magie).", "Près de Sendariel, les soins reçus baissent de 15 % : prévoir ses temps de recharge.", "Sortir de Hurricane immédiatement."],
      distance: ["Rester au centre, hors de portée des auras.", "Chasseurs : Tranquilizing Shot sur Tiger's Fury de Baelin.", "Basculer sur les tréants à chaque vague, et changer de cible dès qu'un Barkskin apparaît."],
      melee: ["Sur Sendariel, mais sortir de Hurricane.", "Couper Tranquility si le tank de Mave ne peut pas.", "Basculer sur les tréants à chaque vague."]
    },
    mecas: [
      { nom: "Tranquility", type: "interrompre", note: "Mave soigne tout le conseil : incantation de 1,5 s environ toutes les 20 s, à couper à chaque fois." },
      { nom: "Mass Insect Swarm", type: "dissiper", note: "Starsong : poison sur 10 joueurs (moins de toucher, dégâts nature). Druides, chamans, paladins : tout de suite." },
      { nom: "Moonfire", type: "dissiper", note: "Starsong : gros DoT magique sur le tank. Le dissiper ; il laisse une flaque dont le tank sort." },
      { nom: "Hurricane", type: "evitable", note: "Sendariel : tempête de 30 s qui fait mal et ralentit. En sortir tout de suite." },
      { nom: "Force of Nature", type: "adds", note: "Sendariel invoque des tréants toutes les 30-35 s : les ramasser et les tuer en zone avant qu'ils s'accumulent." },
      { nom: "Barkskin", type: "position", note: "-75 % de dégâts subis 30 s sur un druide ou un tréant : changer de cible." },
      { nom: "Maul", type: "tank", note: "Baelin, ours : gros coup toutes les 6 s environ. Tank presque plein en permanence." },
      { nom: "Starsurge", type: "tank", note: "Starsong : gros coup arcane sur le tank, aggravé par son aura." },
      { nom: "Tiger's Fury", type: "tank", note: "Baelin, chat : +30 % de dégâts physiques. À retirer par Tranquilizing Shot." },
      { nom: "Emerald Weakness", type: "position", note: "Aura de Sendariel à 20 m : -15 % de soins reçus." },
      { nom: "Astral Weakness", type: "position", note: "Aura de Starsong à 20 m : dégâts arcane et nature subis augmentés." }
    ]
  },

  // ───────────────────────── The Barrow Deeps (10 joueurs) ─────────────────────────
  {
    id: "well-of-sorrow", raid: "Barrow Deeps", nom: "Well of Sorrow", logs: ["Well of Sorrow"],
    duree: "3-4 min", difficulte: "4/5", compo: "Conseil : 1 tank pour un DPS de plus",
    source: "https://www.method.gg/wow-forever/raids/the-barrow-deeps/well-of-sorrow",
    resume: "Mécaniquement simple, mais vrai test de DPS avec une enrage à 4 min. Power Overwhelming est un bonus : il faut le garder le plus longtemps possible pour taper fort, en gérant ses dégâts.",
    roles: {
      tank: ["Prendre les Corrupted Tears avant qu'elles ne tuent quelqu'un.", "Résistance au givre utile contre Hydraulic Press ; défensifs si les adds tombent en même temps."],
      soins: ["Raid au maximum avant Merciless Flood.", "Soins ciblés sur le tank après Hydraulic Press."],
      distance: ["Avec Power Overwhelming : taper au maximum, écartés de 8 m (les dégâts touchent les voisins).", "Charges trop hautes : marcher dans une flaque verte (laissée par une Corrupted Tear morte) pour repartir à zéro.", "Toujours quelqu'un au corps à corps du boss (Violent Swell)."],
      melee: ["Cleaver les Corrupted Tears pour créer les flaques.", "Rester au corps à corps : si personne n'y est, Violent Swell frappe tout le raid en boucle."]
    },
    mecas: [
      { nom: "Power Overwhelming", type: "bonus", note: "Bonus voulu (pas de coût, hâte cumulable) avec des dégâts autour de soi : les dégâts subis sont normaux." },
      { nom: "Violent Swell", type: "evitable", note: "Seulement si personne n'est au corps à corps du boss : jamais acceptable." },
      { nom: "Summon Tears", type: "adds", note: "3 adds élites ; leur flaque verte remet Power Overwhelming à zéro." },
      { nom: "Merciless Flood", type: "encaisser", note: "Gros dégâts de givre sur tout le raid." },
      { nom: "Hydraulic Press", type: "tank", note: "Gros coup instantané sur le tank." }
    ]
  },
  {
    id: "amethrax", raid: "Barrow Deeps", nom: "Amethrax", logs: ["Amethrax"],
    duree: "3-5 min", difficulte: "3/5", compo: "2 tanks",
    source: "https://www.method.gg/wow-forever/raids/the-barrow-deeps/amethrax",
    resume: "Combat de tanks, sur un cycle fixe : 2 Geode Pulse, Amethyst Attunement, 3 Crystal Breaker, Amethyst Expulsion. Course contre la montre avant que la salle ne se remplisse de cristaux.",
    roles: {
      tank: ["Tanker dos au mur au bord de la salle (recul de Crystal Breaker).", "Crystal Breaker efface la menace : l'autre tank provoque aussitôt ; l'un prendra 2 coups sur 3, défensifs sur le 3e.", "Déplacer le raid loin de chaque Unstable Amethyst."],
      soins: ["Raid au maximum pendant et après Geode Pulse.", "Soins ciblés sur le tank à chaque Crystal Breaker."],
      distance: ["Rester derrière le boss et bouger avec le raid loin des cristaux."],
      melee: ["Rester derrière le boss (Crystal Breaker est un frontal)."]
    },
    mecas: [
      { nom: "Crystal Breaker", type: "evitable_hors_tank", note: "Frontal énorme, recul et menace effacée ; +50 % au suivant pendant 20 s." },
      { nom: "Unstable Amethyst", type: "evitable", note: "Gros cristal qui blesse autour de lui : s'éloigner." },
      { nom: "Amethyst Attunement", type: "position", note: "Crée un Unstable Amethyst." },
      { nom: "Amethyst Expulsion", type: "position", note: "Crée un Unstable Amethyst." },
      { nom: "Geode Pulse", type: "encaisser", note: "Lancé deux fois : dégâts arcane sur tout le raid." }
    ]
  },
  {
    id: "chillhowl", raid: "Barrow Deeps", nom: "Chillhowl", logs: ["Chillhowl"],
    duree: "3-5 min", difficulte: "2/5", compo: "2 tanks",
    source: "https://www.method.gg/wow-forever/raids/the-barrow-deeps/chillhowl",
    resume: "Une seule phase qui se répète, mais qui frappe fort. Course contre les charges de Bitter Cold des tanks et contre les flaques de glace qui remplissent la salle.",
    roles: {
      tank: ["Défensifs pour Rime Slam quand les charges de Bitter Cold montent ; changer de tank si besoin.", "Tanker en bord de salle et déplacer le boss après chaque Furious Smash."],
      soins: ["Soins ciblés sur le tank après Rime Slam.", "Garder tout le monde haut (Stalagmite Upheaval achève les joueurs bas)."],
      distance: ["Écartés de 5 m en permanence.", "Ciblé par Snowlder Toss : bouger de 5 m avant l'impact.", "Être à plus de 20 m du boss à la fin de Frigid Squall + Blizzard."],
      melee: ["Mêmes règles : 5 m d'écart, fuir Snowlder Toss, 20 m à la fin de Frigid Squall."]
    },
    mecas: [
      { nom: "Furious Smash", type: "evitable", note: "Après Frigid Squall : énormes dégâts à moins de 20 m, laisse une flaque." },
      { nom: "Snowlder Toss", type: "evitable", note: "Boule de neige sur un joueur : s'écarter avant l'impact." },
      { nom: "Stalagmite Upheaval", type: "position", note: "Éruption sur 2 joueurs et ceux à moins de 5 m : rester écartés." },
      { nom: "Frigid Squall", type: "position", note: "Attire vers le boss 10 s : courir à l'opposé." },
      { nom: "Blizzard", type: "encaisser", note: "Zone de ~35 m autour du boss pendant Frigid Squall." },
      { nom: "Rime Slam", type: "tank", note: "Gros coup + Bitter Cold (+2 % définitif) : équilibrer les charges entre tanks." }
    ]
  },
  {
    id: "elder-tangleclaw", raid: "Barrow Deeps", nom: "Elder Tangleclaw", logs: ["Elder Tangleclaw"],
    duree: "4-6 min", difficulte: "3/5", compo: "1 ou 2 tanks",
    source: "https://www.method.gg/wow-forever/raids/the-barrow-deeps/elder-tangleclaw",
    resume: "Combat de totems : le boss en pose deux au hasard régulièrement, et les quatre d'un coup à 30 %. Tout repose sur une priorité de cibles claire.",
    roles: {
      tank: ["Défensifs quand Furious Assault monte (totem de vent).", "Prendre les Raging Rumblers du totem de terre.", "Garder ses temps de recharge pour Totemic Resurgence à 30 %."],
      soins: ["Raid au maximum pendant les totems de feu.", "Soins sur le tank pendant les totems de vent.", "Garder ses temps de recharge pour 30 %."],
      distance: ["Écartés de 5 m (Chain Lightning).", "Priorité : Crushing Waters (sur un soigneur ou une mêlée) > totem de feu > totem de vent > Crushing Waters (distance) > eau > terre."],
      melee: ["Écartés de 5 m.", "Même priorité de cibles, temps de recharge pour 30 %."]
    },
    mecas: [
      { nom: "Chain Lightning", type: "position", note: "Rebondit jusqu'à 5 fois : rester écartés." },
      { nom: "Crushing Waters", type: "adds", note: "Bulle qui neutralise un joueur : la détruire vite." },
      { nom: "Flame Nova", type: "encaisser", note: "Totem de feu : dégâts de raid de plus en plus forts tant qu'il vit." },
      { nom: "Furious Assault", type: "tank", note: "Totem de vent : vitesse d'attaque du boss cumulable." },
      { nom: "Totemic Resurgence", type: "adds", note: "À 30 % : les 4 totems d'un coup." }
    ]
  },
  {
    id: "khalith-the-dreadspinner", raid: "Barrow Deeps", nom: "Khalith the Dreadspinner", logs: ["Khalith the Dreadspinner", "Broodweaver Arrax"],
    duree: "3-5 min", difficulte: "2/5", compo: "Prévoir dissipations de poison et ralentissements",
    source: "https://www.method.gg/wow-forever/raids/the-barrow-deeps/khalith-the-dreadspinner",
    resume: "Deux boss, Khalith et Broodweaver Arrax, à tuer en même temps : la mort de l'un enrage l'autre. Khalith poursuit un joueur, qu'il faut garder ralenti en permanence.",
    roles: {
      tank: ["Le tank principal garde Arrax tout le combat.", "Défensifs et consommables pour Dreadful Pierce."],
      soins: ["Soigner fort le tank après Dreadful Pierce.", "Retirer Ruinous Blight (poison) si possible, garder le raid haut."],
      distance: ["Ciblé par Fixate : tourner autour d'Arrax pour garder Khalith à portée de cleave.", "Un responsable des ralentissements, avec un remplaçant.", "Casser vite les cocons de Coiled Gallows."],
      melee: ["Équilibrer les dégâts pour que les deux boss meurent ensemble.", "Ne pas être à côté de Khalith à la fin de Fixate (relancé très vite)."]
    },
    mecas: [
      { nom: "Fixate", type: "position", note: "Khalith poursuit un joueur 20 s : le garder ralenti, tourner autour d'Arrax." },
      { nom: "Coiled Gallows", type: "evitable", note: "Si Khalith rattrape sa cible : cocon qui neutralise, à casser." },
      { nom: "Dreadful Pierce", type: "tank", note: "Coup massif sur le tank d'Arrax." },
      { nom: "Ruinous Blight", type: "dissiper", note: "Poison sur tout le raid." },
      { nom: "Enrage", type: "adds", note: "Si Arrax meurt en premier, Khalith devient enragée." },
      { nom: "Berserk", type: "adds", note: "Si Khalith meurt en premier, Arrax devient enragé." }
    ]
  },

  // ───────────────────────── Onyxia's Lair (40 joueurs) ─────────────────────────
  {
    id: "onyxia", raid: "Onyxia's Lair", nom: "Onyxia", logs: ["Onyxia"],
    duree: "5-8 min", difficulte: "2/5", compo: "40 joueurs",
    source: "https://www.method.gg/wow-forever/raids/onyxias-lair/onyxia",
    resume: "Trois phases : au sol (100-65 %), en vol avec les dragonnets (65-40 %), puis au sol avec la peur. Placement, gestion de la menace et coordination.",
    roles: {
      tank: ["Phase 1 et 3 : Onyxia au nord, dos au mur ; un autre tank deuxième en menace (Knock Away).", "Phase 2 : tanks répartis à gauche et à droite pour les dragonnets ; ne pas être premier en menace avant la phase 3 (Fireball l'efface).", "Phase 3 : rotation de Fear Ward et totem de séisme sur le tank principal."],
      soins: ["Phase 2 : répartis dans la salle pour soigner les cibles de Fireball ; attention aux soins de tanks qui attirent les dragonnets.", "Phase 3 : soins interrompus par la peur, prévoir les éruptions de lave."],
      distance: ["Sur le flanc d'Onyxia, jamais devant ni derrière.", "Phase 2 : écartés de 8-10 m, s'éloigner LOIN de la trajectoire de Breath.", "Laisser les tanks prendre la menace au début de chaque phase."],
      melee: ["Entre les pattes avant et arrière, sur le côté.", "Phase 3 : ne pas marcher sur les fissures (lave)."]
    },
    mecas: [
      { nom: "Breath", type: "evitable", note: "Souffle en vol (Deep Breath) : dégâts massifs sur sa trajectoire, s'en éloigner tout de suite." },
      { nom: "Flame Breath", type: "evitable_hors_tank", note: "Cône de feu devant : seul le tank y est." },
      { nom: "Tail Sweep", type: "evitable", note: "Frappe et projette ceux derrière elle." },
      { nom: "Wing Buffet", type: "evitable_hors_tank", note: "Frappe et repousse devant elle." },
      { nom: "Cleave", type: "evitable_hors_tank", note: "Touche ceux autour de la cible principale." },
      { nom: "Fireball", type: "position", note: "Phase 2 : sur le premier en menace (qu'elle efface), éclaboussure : rester écartés." },
      { nom: "Bellowing Roar", type: "position", note: "Phase 3 : peur de raid ; Fear Ward, totem de séisme, Berserker Rage." },
      { nom: "Knock Away", type: "tank", note: "-25 % de menace et recul sur le tank." }
    ]
  }
];

// ── Mécaniques suivies dans les rapports, et compléments des fiches ──
// Règles :
//   evitable  : toute personne touchée est en erreur
//   hors_tank : un non-tank touché est en erreur (frontal, frappe de tank)
//   anormal   : en erreur si on en prend plus de « facteur » fois la normale du pull (trop près des autres, dissipé trop tard…)
//   volume    : dégâts que tout le raid encaisse ; pas d'erreur individuelle, comparés au top 10 par minute
// alias : autres noms possibles de la capacité dans les logs.
// Fiches recoupées avec Method.gg, Conquest Capped, Warcraft Tavern et Icy Veins (décembre 2026), reformulées pour la guilde.
(function () {
  const A = {
    "bandalar": [
      { capacite: "Entangling Roots", regle: "dissipation", delai: 4, classes: ["Priest", "Paladin"], titre: "Dissipations d'Entangling Roots", conseil: "Magie : prêtres et paladins, tout de suite (Heaven's Wrath suit)." },
      { capacite: "Force of Nature", regle: "adds", source: "Treant", nombre: 7, delai: 40, titre: "Tréants : prise par les tanks et vitesse de nettoyage", conseil: "Les tréants arrivent un par un pendant une dizaine de secondes et visent d'abord les soigneurs : le tank d'adds les récupère dès leur apparition et les ramène sur le boss, et le raid les tue en zone. Objectif : la vague entière morte moins de 40 s après le premier tréant, bien avant l'invocation suivante." },
      { capacite: "Wild Slash", regle: "hors_tank", titre: "Wild Slash sur un non-tank", conseil: "Le frontal (15 m) ne doit toucher que le tank : rester derrière Bandalar, le tank le garde dos au raid." },
      { capacite: "Heaven's Wrath", regle: "anormal", facteur: 2, titre: "Heaven's Wrath : trop près des autres", conseil: "Les trois marqués sortent du groupe et s'écartent aussi entre eux : deux éclairs qui se chevauchent tuent." },
      { capacite: "Thorns Aura", regle: "volume", titre: "Thorns Aura (dégâts renvoyés)", conseil: "Bandalar renvoie une partie des coups au corps à corps : soins réguliers sur la mêlée et le tank." },
      { capacite: "Entangling Roots", regle: "anormal", facteur: 2, titre: "Entangling Roots dissipées trop tard", conseil: "Dissiper les cinq racines tout de suite : elles infligent des dégâts tant qu'elles restent." }
    ],
    "old-gloomlurker": [
      { capacite: "Beseech the Mists", regle: "adds", source: "Mist-Forgotten Horror", nombre: 1, delai: 20, sansCoups: true, titre: "Mist-Forgotten Horror : temps pour la tuer", conseil: "Tant qu'elle vit, l'horreur canalise Writhing Agony sur tout le raid : la trouver, l'annoncer et la tuer en moins de 20 s, loin du boss (Renewing Fog le soigne si elle est près de lui)." },
      { capacite: "Gruesome Wail", regle: "anormal", facteur: 2.5, titre: "Gruesome Wail : distance trop près", conseil: "Le cri touche tout le monde à moins de 30 m : distance et soigneurs restent au-delà, seule la mêlée l'encaisse." },
      { capacite: "Mournful Blow", regle: "hors_tank", titre: "Mournful Blow sur un non-tank", conseil: "Coup de tank avec recul : personne d'autre devant le boss." },
      { capacite: "Writhing Agony", regle: "volume", titre: "Writhing Agony (horreurs laissées en vie)", conseil: "Chaque seconde d'horreur en vie coûte des dégâts à tout le raid : la trouver et la tuer en priorité." }
    ],
    "sylvestris-dusksong": [
      { capacite: "Ruination", regle: "dissipation", delai: 5, classes: ["Mage", "Druid"], titre: "Dissipations de Ruination", conseil: "Malédiction qui explose au bout de 10 s : mages et druides la retirent vite." },
      { capacite: "Rain of Arrows", regle: "evitable", titre: "Restés sous Rain of Arrows", conseil: "La zone tombe sur un joueur : en sortir aussitôt." },
      { capacite: "Ruination", regle: "volume", titre: "Ruination", conseil: "Dégâts du Stormwraith : en retirer le plus possible (dissipation) et soigner le reste." },
      { capacite: "Lightning Aura", regle: "anormal", facteur: 2, titre: "Trop longtemps dans Lightning Aura", conseil: "L'aura du Stormwraith touche à 10 m : seule la mêlée qui le frappe y reste." },
      { capacite: "Charged Shot", regle: "hors_tank", titre: "Charged Shot sur un non-tank", conseil: "Provocation pendant l'incantation, pas après, sinon le tir part sur quelqu'un d'autre." },
      { capacite: "Ricochet", regle: "anormal", facteur: 2, titre: "Ricochet : trop groupés", conseil: "La flèche rebondit sur jusqu'à 20 joueurs : distance écartée pour couper les rebonds." },
      { capacite: "Storm Leap", regle: "anormal", facteur: 2, titre: "Storm Leap : trop groupés", conseil: "Rester écartés de 10 m pour ne pas prendre les sauts des autres." }
    ],
    "ancient-of-decay": [
      { capacite: "Spore Explosion", alias: ["Putrefaction"], regle: "evitable", titre: "Touchés par les champignons", conseil: "S'éloigner d'un champignon qui commence son incantation ; pendant Putrefaction, bouger tous ensemble vers une zone propre." },
      { capacite: "Mycosis", regle: "dissipation", delai: 6, classes: ["Priest", "Paladin", "Shaman"], titre: "Dissipations de Mycosis", conseil: "Maladie qui tue en quelques secondes : le joueur va au bord de la zone propre, puis prêtres, paladins ou chamans la retirent aussitôt (la flaque de champignons reste là où il se tient)." },
      { capacite: "Mycosis", regle: "anormal", facteur: 2, titre: "Mycosis gardé trop longtemps", conseil: "Sortir du raid vers le bord prévu, puis se faire dissiper vite. Sont listés ceux qui en ont pris plus du double de la normale." },
      { capacite: "Rotting Breath", regle: "hors_tank", titre: "Rotting Breath sur un non-tank", conseil: "Le souffle réduit les soins reçus de 25 % : personne devant le boss." },
      { capacite: "Putrid Strike", regle: "hors_tank", titre: "Putrid Strike sur un non-tank", conseil: "Frappe de tank : un autre joueur touché signale une perte d'aggro." },
      { capacite: "Breath of Decay", regle: "hors_tank", titre: "Breath of Decay sur un non-tank", conseil: "Frontal de tank ; le tank touché passe la main à l'autre." }
    ],
    "time-lost-battalion": [
      { capacite: "Fel Kindling", regle: "dissipation", delai: 5, classes: ["Priest", "Paladin"], titre: "Dissipations de Fel Kindling", conseil: "Magie : prêtres et paladins, vite, car le feu brûle aussi les voisins." },
      { capacite: "Curse of the Mountain", regle: "dissipation", delai: 4, classes: ["Mage", "Druid"], titre: "Dissipations de Curse of the Mountain", conseil: "Malédiction qui enracine, souvent juste avant un rocher : mages et druides." },
      { capacite: "Fel Fire", regle: "evitable", titre: "Debout dans le feu (Fel Fire)", conseil: "Le porteur de Chaos Brand s'écarte sur le côté ; le tank sort le boss des flammes." },
      { capacite: "Boulder Toss", regle: "evitable", titre: "Touchés par Boulder Toss", conseil: "Ne jamais rester dans l'axe de Basaltus ; s'écarter dès l'incantation." },
      { capacite: "Chaotic Attack", regle: "anormal", facteur: 2, titre: "Chaotic Attack : trop groupés", conseil: "Pendant Metamorphosis, garder 10 m entre chaque joueur." },
      { capacite: "Fel Kindling", regle: "anormal", facteur: 2, titre: "Fel Kindling dissipé trop tard", conseil: "Dissiper vite ; en attendant, s'écarter des autres (le feu brûle aussi les voisins)." },
      { capacite: "Arcane Bloom", regle: "anormal", facteur: 2, titre: "Arcane Bloom dans le raid", conseil: "Sortir du raid avant la dissipation." },
      { capacite: "Curse of the Mountain", regle: "anormal", facteur: 2, titre: "Curse of the Mountain gardée", conseil: "Malédiction à retirer vite (mages, druides), surtout sur un joueur enraciné dans l'axe d'un rocher." },
      { capacite: "Avalanche Wave", regle: "volume", titre: "Avalanche Wave", conseil: "Inévitable : remonter tout le raid après la retombée." }
    ],
    "gharalis-the-abyssal": [
      { capacite: "Rotting Spit", regle: "evitable", titre: "Touchés par Rotting Spit", conseil: "S'écarter avant l'impact et ne pas rester dans les flaques d'acide, qui restent au sol." },
      { capacite: "Vicious Bite", regle: "hors_tank", titre: "Vicious Bite sur un non-tank", conseil: "La morsure est pour les tanks : changement de tank à chaque morsure." },
      { capacite: "Boiling Water", regle: "evitable", titre: "Restés dans l'eau bouillante", conseil: "L'eau sert seulement à retirer Reeking Miasma : y entrer quand elle est claire et ressortir aussitôt." },
      { capacite: "Reeking Miasma", regle: "anormal", facteur: 2, titre: "Reeking Miasma gardé trop longtemps", conseil: "Courir dans l'eau (claire) dès qu'on l'a, et s'écarter des autres en attendant. Il ne se dissipe pas." },
      { capacite: "Boiling Scream", regle: "volume", titre: "Boiling Scream", conseil: "Inévitable : un temps de recharge de soins par cri." }
    ],
    "kathris-the-haunted": [
      { capacite: "Soul Rip", regle: "eloignement", distMin: 40, groupe: 12, eclat: "Fractured Soul", ecart: 7, titre: "Soul Rip : placement des ciblés", conseil: "À la fin des 5 s, l'âme apparaît là où on se tient : être à plus de 40 m de Kathris, packés avec les autres ciblés (moins de 12 m du centre du groupe) pour que les fantômes sortent ensemble, mais à 7 m les uns des autres : en se détachant, chaque âme blesse tout le monde dans 7 m (Fractured Soul)." },
      { capacite: "Tortured Mind", regle: "dissipation", delai: 5, classes: ["Mage", "Druid"], titre: "Dissipations de Tortured Mind", conseil: "Malédiction : contrôle mental au bout de 12 s. Mages et druides la retirent, si possible en moins de 5 s." },
      { capacite: "Shriek", regle: "interruption", titre: "Interruptions de Shriek", conseil: "Chaque Shriek qui passe blesse tout le raid, le réduit au silence 6 s et pose Tortured Mind : rotation d'interruptions fixée avant le pull, avec un remplaçant si le premier est en recharge." },
      { capacite: "Tortured Mind", regle: "anormal", facteur: 2, titre: "Tortured Mind retiré trop tard", conseil: "Décurser en priorité : au bout de 12 s, c'est le contrôle mental." },
      { capacite: "Shrouding Bolt", regle: "hors_tank", titre: "Shrouding Bolt sur un non-tank", conseil: "Le trait est pour le tank (changement à chaque trait) : un autre joueur touché signale une perte d'aggro." },
      { capacite: "Malady", regle: "volume", titre: "Malady (âmes arrivées jusqu'à Kathris)", conseil: "Chaque âme qui atteint Kathris ajoute une charge de Malady à tout le raid : tuer ou étourdir les âmes avant." },
      { capacite: "Haunt", regle: "volume", titre: "Haunt", conseil: "Inévitable : soigner à travers, surtout s'il tombe avec Malady." },
      { capacite: "Fractured Soul", regle: "volume", titre: "Fractured Soul (Soul Rip)", conseil: "Dégâts quand l'âme se détache : courir tous du même côté pour que les âmes apparaissent groupées." },
      { capacite: "Shadow Vent", regle: "volume", titre: "Shadow Vent", conseil: "Dégâts d'ombre de Kathris : soigner à travers." }
    ],
    "anara-chillwind": [
      { capacite: "Starfall", regle: "evitable", titre: "Touchés par Starfall", conseil: "Écartés de 3 m, et tout le raid se décale ensemble à la fin de l'incantation." },
      { capacite: "Collapsing Star", regle: "evitable", titre: "Debout dans une Collapsing Star", conseil: "Ne pas rester dans les zones laissées par les marques dissipées." },
      { capacite: "Umbral Collapse", alias: ["Umbral Void"], regle: "evitable", titre: "Pris par un Umbral Void", conseil: "Dissiper les Umbral Mark à 20 m des autres, et ne jamais repasser par un vide." },
      { capacite: "Singularity", alias: ["Gravity Well"], regle: "evitable", titre: "Pris dans Singularity", conseil: "Courir loin d'Anara dès le début de l'incantation." },
      { capacite: "Lunar Expulsion", alias: ["Umbral Expulsion"], regle: "hors_tank", titre: "Explosion de Lunar / Umbral Fire dans le raid", conseil: "À la fin de Lunar / Umbral Fire, explosion à 20 m : le tank marqué s'éloigne avant ; l'autre tank provoque." },
      { capacite: "Lunar Mark", alias: ["Umbral Mark"], regle: "anormal", facteur: 2, titre: "Marque gardée trop longtemps", conseil: "Aller vite au bord prévu pour être dissipé." },
      { capacite: "Lunar Cascade", regle: "volume", titre: "Lunar Cascade", conseil: "Inévitable : raid au maximum avant, et se placer pour que le recul ne pousse pas dans une étoile." }
    ],
    "elder-minderel": [
      { capacite: "Enfeeble", regle: "dissipation", delai: 5, classes: ["Mage", "Druid"], titre: "Dissipations d'Enfeeble", conseil: "Malédiction qui explose au bout de 10 s." },
      { capacite: "Bloom", regle: "dissipation", delai: 6, classes: ["Druid", "Shaman", "Paladin"], titre: "Dissipations de Bloom", conseil: "Poison : druides, chamans et paladins." },
      { capacite: "Wither", regle: "dissipation", delai: 6, classes: ["Priest", "Shaman", "Paladin"], titre: "Dissipations de Wither", conseil: "Maladie : prêtres, chamans et paladins." },
      { capacite: "Cyclonic Winds", alias: ["Cyclone"], regle: "evitable", titre: "Pris dans Cyclone", conseil: "Se placer d'avance hors de la ligne ; le cyclone fait l'aller et le retour." },
      { capacite: "Lucent Beam", regle: "evitable", titre: "Debout dans Lucent Beam", conseil: "Sortir des rayons des chasseresses." },
      { capacite: "Lunar Rage", regle: "evitable", titre: "Restés près de Lunar Rage", conseil: "La mêlée quitte la chasseresse pendant sa canalisation." },
      { capacite: "Enfeeble", regle: "evitable", titre: "Enfeeble non retiré", conseil: "La malédiction explose au bout de 10 s : chaque joueur touché est un décurse manqué." },
      { capacite: "Bloom", alias: ["Wither"], regle: "anormal", facteur: 2, titre: "Bloom / Wither retirés trop tard", conseil: "Poison et maladie à retirer vite, en priorité sur les tanks." },
      { capacite: "Moonfire", regle: "volume", titre: "Moonfire", conseil: "Dégâts répartis sur le raid : remonter tout le monde avant chaque Cyclone." }
    ],
    "tracker-stillwind": [
      { capacite: "Multi-Shot", regle: "evitable", titre: "Touchés par Multi-Shot", conseil: "Rester près du boss : le cône est étroit de près, on en sort en quelques pas." },
      { capacite: "Freezing Trap", alias: ["Freezing Arrow"], regle: "evitable", titre: "Pièges déclenchés", conseil: "S'éloigner avant que le piège s'arme (3 s) et annoncer chaque nouveau piège." },
      { capacite: "Burning Blade", alias: ["Chilling Blade"], regle: "hors_tank", titre: "Burning / Chilling Blade sur un non-tank", conseil: "Lames de tank (feu puis givre) : ne pas rester devant le boss." },
      { capacite: "Pierce Armor", regle: "hors_tank", titre: "Pierce Armor sur un non-tank", conseil: "Coup de tank qui réduit l'armure : changement de tank à chaque coup." },
      { capacite: "Serrated Barb", regle: "volume", titre: "Serrated Barb", conseil: "Gros coup puis saignement sur un joueur au hasard : soins ciblés." },
      { capacite: "Biting Chill", regle: "volume", titre: "Biting Chill", conseil: "Froid léger sur tout le raid : soigner à travers." }
    ],
    "council-of-thorns": [
      { capacite: "Tranquility", regle: "interruption", titre: "Interruptions de Tranquility", conseil: "Chaque Tranquility qui passe remonte la barre de vie commune : le tank de Mave coupe, avec un ou deux remplaçants désignés avant le pull." },
      { capacite: "Mass Insect Swarm", regle: "dissipation", delai: 4, classes: ["Druid", "Shaman", "Paladin"], titre: "Dissipations de Mass Insect Swarm", conseil: "Poison sur 10 joueurs : druides, chamans et paladins le retirent tout de suite." },
      { capacite: "Moonfire", regle: "dissipation", delai: 4, classes: ["Priest", "Paladin"], titre: "Dissipations de Moonfire", conseil: "Magie sur le tank de Starsong : à retirer vite, puis le tank sort de la flaque." },
      { capacite: "Hurricane", regle: "evitable", titre: "Restés dans Hurricane", conseil: "Sortir dès la première seconde : la tempête ralentit, chaque pas compte. Le tank de Sendariel le garde loin du raid." },
      { capacite: "Force of Nature", regle: "adds", source: "Treant", nombre: 3, delai: 30, titre: "Tréants : prise et nettoyage", conseil: "Les tréants de Sendariel arrivent toutes les 30-35 s et ne s'arrêtent jamais : le tank les ramasse, le raid les tue en zone avant la vague suivante, et personne ne les laisse atteindre les soigneurs." },
      { capacite: "Maul", alias: ["Rake", "Rip"], regle: "hors_tank", titre: "Coups de Baelin sur un non-tank", conseil: "Baelin ne doit taper que son tank : un autre joueur touché signale une perte d'aggro." },
      { capacite: "Starsurge", regle: "hors_tank", titre: "Starsurge sur un non-tank", conseil: "Le coup est pour le tank de Starsong : un autre joueur touché signale une perte d'aggro." },
      { capacite: "Arcane Wrath", alias: ["Sunfire"], regle: "volume", titre: "Sorts de Starsong et de Mave", conseil: "Dégâts réguliers sur les cibles des deux lanceuses : rester hors de leurs auras et soigner leurs tanks." }
    ],
    "well-of-sorrow": [
      { capacite: "Violent Swell", regle: "evitable", titre: "Violent Swell : personne au corps à corps", conseil: "Il suffit d'un joueur au corps à corps en permanence (le tank ne quitte jamais le boss) pour ne jamais le déclencher." },
      { capacite: "Power Overwhelming", regle: "volume", titre: "Power Overwhelming (charges trop hautes)", conseil: "Les impulsions touchent tout le monde à 8 m : rester isolé, et vider ses charges dans une flaque verte quand les soins ne suivent plus." },
      { capacite: "Hydraulic Press", regle: "hors_tank", titre: "Hydraulic Press sur un non-tank", conseil: "Le coup est pour le tank : un autre joueur touché signale une perte d'aggro." },
      { capacite: "Merciless Flood", regle: "volume", titre: "Merciless Flood", conseil: "Inévitable : remonter le raid avant la suivante ; la résistance au givre aide." }
    ],
    "amethrax": [
      { capacite: "Crystal Breaker", regle: "hors_tank", titre: "Crystal Breaker sur un non-tank", conseil: "Rester derrière ou sur le côté ; seul le tank actif, dos au mur, est devant." },
      { capacite: "Unstable Amethyst", regle: "evitable", titre: "Restés près d'un Unstable Amethyst", conseil: "S'éloigner du gros cristal dès son apparition et ne jamais combattre à côté." },
      { capacite: "Geode Pulse", regle: "volume", titre: "Geode Pulse", conseil: "Inévitable (deux par cycle) : soins de groupe, raid au maximum avant la deuxième." }
    ],
    "chillhowl": [
      { capacite: "Furious Smash", regle: "evitable", titre: "Touchés par Furious Smash", conseil: "Être à plus de 20 m du boss quand il retombe à la fin de Frigid Squall." },
      { capacite: "Snowlder Toss", regle: "evitable", titre: "Touchés par Snowlder Toss", conseil: "Sortir de l'ombre au sol avant l'impact de la boule de neige." },
      { capacite: "Snowdrift", regle: "evitable", titre: "Debout dans Snowdrift", conseil: "Ne jamais combattre sur la neige laissée par le saut : le tank sort le boss tout de suite." },
      { capacite: "Blizzard", regle: "anormal", facteur: 2, titre: "Restés dans le Blizzard (Frigid Squall)", conseil: "Pendant les 10 s de Frigid Squall, tout le monde court loin du boss, tanks compris." },
      { capacite: "Stalagmite Upheaval", regle: "anormal", facteur: 2, titre: "Stalagmite Upheaval : trop groupés", conseil: "Distance écartée de 8 m : une stalagmite ne doit toucher qu'un joueur." },
      { capacite: "Rime Slam", regle: "hors_tank", titre: "Rime Slam sur un non-tank", conseil: "Coup de tank ; changement de tank vers 8 à 10 charges de Bitter Cold." }
    ],
    "elder-tangleclaw": [
      { capacite: "Chain Lightning", regle: "anormal", facteur: 2, titre: "Chain Lightning : trop groupés", conseil: "Distance écartée de 5 m pour couper les rebonds." },
      { capacite: "Flame Nova", regle: "volume", titre: "Flame Nova (totem de feu laissé en vie)", conseil: "Chaque impulsion est plus forte que la précédente : le totem de feu meurt en premier, à chaque fois." },
      { capacite: "Crushing Waters", regle: "volume", titre: "Crushing Waters (bulles d'eau)", conseil: "La bulle reste après la mort du totem : la casser tout de suite, soigneur prisonnier en premier." }
    ],
    "khalith-the-dreadspinner": [
      { capacite: "Ruinous Blight", regle: "dissipation", delai: 6, classes: ["Druid", "Shaman", "Paladin"], titre: "Dissipations de Ruinous Blight", conseil: "Poison : druides, chamans et paladins, sans laisser le tank sans soins." },
      { capacite: "Dreadful Pierce", regle: "hors_tank", titre: "Dreadful Pierce sur un non-tank", conseil: "Le coup est pour le tank d'Arrax : défensif avant l'impact." },
      { capacite: "Ruinous Blight", regle: "anormal", facteur: 2, titre: "Ruinous Blight gardé trop longtemps", conseil: "Retirer le poison vite, sans laisser le tank sans soigneur." },
      { capacite: "Coiled Gallows", regle: "evitable", titre: "Pris dans une toile (Coiled Gallows)", conseil: "Ne pas marcher dans les toiles au sol ; libérer tout de suite un joueur pris." }
    ],
    "onyxia": [
      { capacite: "Deep Breath", alias: ["Breath"], regle: "evitable", titre: "Touchés par le souffle (Deep Breath)", conseil: "Dès l'alerte, quitter l'axe entre Onyxia et le centre de la salle." },
      { capacite: "Tail Sweep", regle: "evitable", titre: "Touchés par Tail Sweep", conseil: "Ne jamais se placer derrière Onyxia." },
      { capacite: "Flame Breath", regle: "hors_tank", titre: "Flame Breath sur un non-tank", conseil: "Rester sur le flanc, jamais devant." },
      { capacite: "Wing Buffet", regle: "hors_tank", titre: "Wing Buffet sur un non-tank", conseil: "Rester sur le flanc, jamais devant." },
      { capacite: "Cleave", regle: "hors_tank", titre: "Cleave sur un non-tank", conseil: "La mêlée tape depuis le côté." },
      { capacite: "Fireball", regle: "anormal", facteur: 2, titre: "Fireball : trop groupés", conseil: "En phase 2, rester écartés de 8 à 10 m." },
      { capacite: "Lava Eruption", alias: ["Eruption"], regle: "evitable", titre: "Touchés par les éruptions (phase 3)", conseil: "Ne pas rester sur les fissures du sol en phase 3." }
    ]
  };

  // Compléments des fiches : mécaniques absentes, conseils de rôle et erreurs fréquentes.
  const C = {
    "bandalar": {
      mecas: [
        ["Entangling Roots", "dissiper", "Cinq joueurs enracinés qui prennent des dégâts de nature : dissiper tout de suite."],
        ["Force of Nature", "adds", "Sept tréants (35 000 PV) : le second tank les regroupe et le raid les tue en zone avant l'invocation suivante."]
      ],
      roles: { soins: ["Résistance à la nature utile (chaman, chasseur) : beaucoup de dégâts de nature."] },
      erreurs: ["Quelqu'un d'autre que le tank devant Bandalar.", "Racines non dissipées.", "Marqués de Heaven's Wrath qui restent groupés.", "Tréants encore en vie à l'invocation suivante."]
    },
    "old-gloomlurker": {
      mecas: [
        ["Mournful Blow", "tank", "Recul du tank principal et menace remise à zéro (~40 s) : l'autre tank provoque aussitôt."],
        ["Gruesome Wail", "encaisser", "Dégâts physiques à moins de 30 m : distance et soigneurs restent au-delà."],
        ["Renewing Fog", "position", "Soigne le boss et les adds proches de 10 % par seconde : garder le Foglurker loin du boss."]
      ],
      roles: { tank: ["Le second tank garde le Foglurker loin du boss, avec un soigneur dédié."], distance: ["Rester à plus de 30 m du boss (Gruesome Wail)."] },
      erreurs: ["Sortir de l'eau : le combat se réinitialise.", "Laisser une horreur en vie.", "Distance ou soigneurs à moins de 30 m pendant les cris.", "Perdre l'aggro après Mournful Blow."]
    },
    "sylvestris-dusksong": {
      mecas: [
        ["Everlasting Bond", "bonus", "Les deux boss partagent leurs PV : taper celui que Elune's Grace ne protège pas."],
        ["Elune's Grace", "position", "Sylvestris subit 99 % de dégâts en moins : basculer sur le Stormwraith."]
      ],
      roles: { soins: ["Bouclier ou soin lancé avant chaque Charged Shot."] },
      erreurs: ["Continuer à taper Sylvestris sous Elune's Grace.", "Distance groupée pendant Ricochet.", "Tank sans défensif sur Charged Shot."]
    },
    "ancient-of-decay": {
      mecas: [
        ["Breath of Decay", "tank", "Frontal de nature + 60 % de dégâts de nature subis pendant 30 s : changement de tank."]
      ],
      roles: { soins: ["Prêtres, paladins et chamans dissipent Mycosis (pas les druides), seulement une fois le joueur sorti du groupe."] },
      erreurs: ["Dissiper Mycosis au milieu du raid.", "Laisser les champignons prendre le centre de la salle.", "Mêlée dissipée au pied du boss."]
    },
    "time-lost-battalion": {
      mecas: [
        ["Chaos Brand", "position", "Un joueur brûle et laisse des flammes (Fel Fire) : il se décale sur le côté."],
        ["Curse of the Mountain", "dissiper", "Enracine 10 s et inflige de l'ombre : malédiction à retirer (mages, druides)."],
        ["Avalanche Wave", "encaisser", "Projette tout le raid : remonter tout le monde après la retombée."],
        ["Prismatic Aegis", "adds", "Bouclier de 100 000 points sur Astraea : le casser vite, éviter les orbes."]
      ],
      roles: { tank: ["Vaelorian revient vers la moitié d'Astraea avec sa menace : être prêt à provoquer."] },
      erreurs: ["Se tenir devant Basaltus.", "Rester groupés pendant Chaotic Attack.", "Garder Arcane Bloom ou Chaos Brand dans le groupe.", "Oublier de reprendre Vaelorian à son retour."]
    },
    "gharalis-the-abyssal": {
      mecas: [
        ["Boiling Scream", "encaisser", "Dégâts sur tout le raid puis dégâts sur la durée, non dissipables : un temps de recharge de soins par cri."],
        ["Abyssal Shield", "dissiper", "Boss insensible un court moment : Purge ou Dissipation de la magie pour le retirer."]
      ],
      roles: { distance: ["Chamans et prêtres : retirer Abyssal Shield (Purge, Dissipation)."] },
      erreurs: ["Rester dans l'acide.", "Dissiper Reeking Miasma au lieu d'aller dans l'eau.", "Garder le même tank pendant le saignement de Vicious Bite."]
    },
    "kathris-the-haunted": {
      mecas: [
        ["Aura of Fear", "position", "Peur de 3 s à 50 m : protection contre la peur (Gardien de peur, totem de séisme, Rage berserker)."],
        ["Soul Rip", "position", "Plusieurs joueurs laissent une âme au bout de 5 s : courir tous du même côté avant la fin."],
        ["Soul Tether", "adds", "Pendant 30 s, les âmes avancent vers Kathris : les tuer ou les étourdir avant qu'elles arrivent."],
        ["Malady", "encaisser", "Chaque âme arrivée ajoute une charge de dégâts d'ombre à tout le raid (jusqu'à 10)."]
      ],
      roles: { tank: ["Changement de tank à chaque Shrouding Bolt ; protection contre la peur sur le tank principal."], distance: ["Basculer sur les âmes dès Soul Tether et utiliser les dégâts de zone."] },
      erreurs: ["Rater une interruption de Shriek.", "Laisser des âmes atteindre Kathris.", "Tank qui reste apeuré ou prend deux traits de suite."]
    },
    "anara-chillwind": {
      mecas: [
        ["Umbral Void", "evitable", "Laissé par une Umbral Mark dissipée : attire, ralentit, et y entrer tue (dégâts : Umbral Collapse)."],
        ["Lunar Expulsion", "evitable_hors_tank", "Explosion à 20 m à la fin de Lunar / Umbral Fire (Umbral Expulsion en phase ombre)."],
        ["Lunar Cascade", "encaisser", "Vers 55 %, trois étoiles touchent tout le raid avec recul : remonter tout le monde avant."],
        ["Astral Bulwark", "position", "Bouclier qui absorbe les dégâts physiques : les physiques arrêtent, les sorts continuent."]
      ],
      roles: { melee: ["Arrêter les dégâts physiques pendant Astral Bulwark."] },
      erreurs: ["Dissiper les marques trop près du groupe.", "Ramener Anara à travers des vides.", "Rester là où le joueur se tenait quand Starfall tombe.", "Ne pas courir dès l'incantation de Singularity."]
    },
    "elder-minderel": {
      mecas: [
        ["Thorns Aura", "position", "Minderel subit 99 % de dégâts en moins et renvoie des dégâts tant qu'Ala'ro n'est pas soigné au maximum."],
        ["Crystallize", "bonus", "Minderel figé 10 s et +25 % de dégâts de feu subis : fenêtre de dégâts."],
        ["Faerie Fire", "tank", "Réduit armure et résistances 25 s : changement de tank."]
      ],
      roles: { tank: ["Trois tanks conseillés : une chasseresse chacun, le troisième regroupe les adds, loin de l'eau (elle réinitialise les adds)."] },
      erreurs: ["Taper Minderel sous Thorns Aura.", "Mêlée qui reste dans Lunar Rage.", "Enfeeble ou Bloom non retirés.", "Adds tirés dans l'eau."]
    },
    "tracker-stillwind": {
      mecas: [
        ["Howling Wind", "position", "Le vent pousse de plus en plus fort et le boss ne prend plus de dégâts : se regrouper au centre, marcher face au vent, arrêter de taper."],
        ["Pierce Armor", "tank", "Réduit fortement l'armure 15 s : changement de tank à chaque coup."],
        ["Serrated Barb", "encaisser", "Gros coup puis saignement 15 s sur un joueur au hasard."]
      ],
      roles: { soins: ["Priorité au joueur sous Serrated Barb et aux joueurs pris dans un piège."] },
      erreurs: ["Se tenir près du bord ou de l'entrée pendant Howling Wind.", "Taper pendant Howling Wind.", "Raid trop étalé pour esquiver le cône et le vent."]
    },
    "council-of-thorns": {
      mecas: [
        ["Empowering Roar", "position", "Baelin en ours : +10 % de dégâts pour les druides proches, cumulable. Bloqué par la ligne de vue : derrière un pilier."],
        ["Lunar Guidance", "position", "Aura de Mave : +15 % de dégâts pour les autres druides à 20 m."],
        ["Savage Guidance", "position", "Aura de Baelin : -5 % de dégâts subis pour les druides à 20 m."]
      ],
      roles: { tank: ["Après sa forme d'ours, Baelin est étourdi 10 s et prend 25 % de dégâts en plus : l'annoncer, c'est la fenêtre de dégâts."] },
      erreurs: ["Deux druides à moins de 20 m l'un de l'autre.", "Tranquility qui passe.", "Tréants qui s'accumulent et finissent sur les soigneurs.", "Taper une cible sous Barkskin.", "Rester dans Hurricane."]
    },
    "well-of-sorrow": {
      mecas: [
        ["Fel Drenched", "bonus", "Effet d'une flaque verte : retire les charges de Power Overwhelming et en protège 30 s ; une personne par flaque."],
        ["Enrage", "encaisser", "Enrage à 4 min : tout le monde aux potions et temps de recharge, en particulier sous 30 %."]
      ],
      roles: { tank: ["Un seul tank suffit : le second joue DPS pour battre l'enrage."], soins: ["Décider qui vide ses charges ; avec Power Overwhelming, les soins ne coûtent rien."] },
      erreurs: ["Joueurs trop proches pendant Power Overwhelming.", "Laisser monter les charges trop haut.", "Tuer deux Corrupted Tears au même endroit (une flaque gâchée)."]
    },
    "amethrax": {
      mecas: [
        ["Geode Pulse", "encaisser", "Fait éclater les cristaux : gros dégâts d'arcane sur le raid puis dégâts sur 5 s, deux fois par cycle."],
        ["Jagged Wounds", "tank", "Après Crystal Breaker, +50 % de dégâts sur le coup suivant : changer de tank à chaque coup."],
        ["Amethyst Attunement", "position", "Fait apparaître un gros cristal : s'en éloigner dès qu'il apparaît."]
      ],
      roles: { tank: ["Jamais trois Crystal Breaker de suite sur le même tank ; défensif si deux d'affilée."] },
      erreurs: ["Se tenir devant Amethrax.", "Rater la provocation après un coup.", "Rester près du gros cristal.", "Basculer sur les Crystal Revenants au lieu de finir le boss."]
    },
    "chillhowl": {
      mecas: [
        ["Rime Slam", "tank", "Coup de givre sur le tank ; chaque coup ajoute une charge de Bitter Cold (+2 %, permanente)."],
        ["Frigid Squall", "position", "Canalisation de 10 s qui attire vers le boss avec un Blizzard autour : tout le monde court."],
        ["Snowdrift", "evitable", "Neige laissée par le saut : y rester fait mal, le tank sort le boss."]
      ],
      roles: { tank: ["Changement vers 8 à 10 charges de Bitter Cold ; défensifs en fin de tour."] },
      erreurs: ["Élémentaires de glace non nettoyés avant le pull.", "Distance groupée pour les stalagmites.", "Arrêter de courir avant 20 m.", "Combattre sur Snowdrift."]
    },
    "elder-tangleclaw": {
      mecas: [
        ["Totemic Resurgence", "adds", "En fin de combat, tous les totems reviennent : ordre feu, vent, eau, terre."]
      ],
      roles: { distance: ["Un joueur désigné casse les bulles tout de suite, soigneur en premier."] },
      erreurs: ["Dégâts de zone sur les totems (ils nourrissent les Rumblers).", "Distance groupée pour Chain Lightning.", "Croire que la bulle disparaît avec son totem."]
    },
    "khalith-the-dreadspinner": {
      mecas: [
        ["Coiled Gallows", "evitable", "Toile au sol : y entrer immobilise ; libérer tout de suite un joueur pris."],
        ["Berserk", "encaisser", "À 5 min, Arrax frappe beaucoup plus fort : garder le combat court."]
      ],
      roles: { soins: ["Répartir les dissipations : un soigneur reste toujours sur le tank."], melee: ["Ralentir Khalith en premier et cleave les deux araignées."] },
      erreurs: ["Laisser tomber le ralentissement de Khalith.", "Tuer Khalith trop tôt (Arrax lui survit).", "Tout le monde qui dissipe en même temps."]
    },
    "onyxia": {
      mecas: [
        ["Deep Breath", "evitable", "Version retravaillée dans Forever : le souffle traverse la salle depuis la position d'Onyxia, on quitte son axe."],
        ["Bellowing Roar", "position", "Peur sur tout le raid en phase 3 : protections contre la peur."],
        ["Eruption", "evitable", "Éruptions des fissures du sol en phase 3."]
      ],
      roles: { tank: ["Résistance au feu ; un autre tank prêt à reprendre après Wing Buffet."] },
      erreurs: ["Se tenir devant ou derrière Onyxia.", "Rester dans l'axe d'un souffle.", "Laisser les dragonnets atteindre les soigneurs."]
    }
  };

  const ROLES = { tank: "tank", soins: "soins", distance: "distance", melee: "melee" };
  for (const g of window.GUIDES) {
    if (A[g.id]) {
      // Une mécanique suivie en « dissipation » remplace ses autres règles (une seule tuile par débuff).
      const PRIO = ["dissipation", "interruption"];
      const dis = new Set(A[g.id].filter((r) => PRIO.includes(r.regle)).map((r) => r.capacite));
      g.analyse = A[g.id].filter((r) => PRIO.includes(r.regle) || !dis.has(r.capacite));
    }
    const c = C[g.id];
    if (!c) continue;
    const deja = new Set(g.mecas.map((m) => m.nom));
    for (const [nom, type, note] of c.mecas || []) if (!deja.has(nom)) g.mecas.push({ nom, type, note });
    for (const [k, l] of Object.entries(c.roles || {})) (g.roles[ROLES[k]] ||= []).push(...l);
    g.erreurs = c.erreurs || [];
  }
})();

// Portrait de chaque boss : identifiant de rencontre Warcraft Logs (image Blizzard servie par Warcraft Logs).
(function () {
  const P = { "bandalar": 3337, "old-gloomlurker": 3338, "time-lost-battalion": 3339, "sylvestris-dusksong": 3340, "anara-chillwind": 3341,
    "elder-minderel": 3342, "tracker-stillwind": 3343, "council-of-thorns": 3347, "ancient-of-decay": 3344, "gharalis-the-abyssal": 3345, "kathris-the-haunted": 3346,
    "well-of-sorrow": 3483, "amethrax": 3484, "elder-tangleclaw": 3486, "khalith-the-dreadspinner": 3489, "chillhowl": 3491, "onyxia": 1084 };
  for (const g of window.GUIDES) if (P[g.id]) g.portrait = P[g.id];
})();
