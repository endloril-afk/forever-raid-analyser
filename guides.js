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
    id: "bandalar", raid: "Hyjal Summit", nom: "Bandalar", logs: ["Bandalar"],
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

// ── Mécaniques suivies dans les rapports (en plus de celles déclarées dans la fiche) ──
// regle : evitable (toute personne touchée), hors_tank (un non-tank touché), anormal (plus du double de la normale du pull).
// alias : autres noms possibles de la capacité dans les logs.
(function () {
  const A = {
    "bandalar": [
      { capacite: "Wild Slash", regle: "hors_tank", titre: "Wild Slash sur un non-tank", conseil: "Le frontal ne doit toucher que le tank : rester derrière le boss, le tank le garde dos au raid." },
      { capacite: "Heaven's Wrath", regle: "anormal", facteur: 2, titre: "Heaven's Wrath : trop près des autres", conseil: "Ciblé ou voisin d'un ciblé : s'écarter de 10 m. Sont listés ceux qui en ont pris plus du double de la normale du pull." }
    ],
    "sylvestris-dusksong": [
      { capacite: "Rain of Arrows", regle: "evitable", titre: "Restés sous Rain of Arrows", conseil: "La zone dure 20 s : en sortir tout de suite." },
      { capacite: "Ruination", regle: "evitable", titre: "Ruination non dissipée", conseil: "La malédiction explose au bout de 10 s : chaque joueur touché est une dissipation manquée." },
      { capacite: "Charged Shot", regle: "hors_tank", titre: "Charged Shot sur un non-tank", conseil: "Provocation pendant l'incantation, pas après : sinon le tir part sur quelqu'un d'autre." },
      { capacite: "Ricochet", regle: "anormal", facteur: 2, titre: "Ricochet : trop groupés", conseil: "Le tir rebondit de joueur en joueur : rester à 11 m des autres." },
      { capacite: "Storm Leap", regle: "anormal", facteur: 2, titre: "Storm Leap : trop groupés", conseil: "Rester écartés de 10 m pour ne pas prendre les sauts des autres." }
    ],
    "ancient-of-decay": [
      { capacite: "Spore Explosion", alias: ["Putrefaction"], regle: "evitable", titre: "Touchés par les champignons", conseil: "Pendant Putrefaction, se déplacer en groupe, peu et dans le même sens, sans marcher sur les champignons." },
      { capacite: "Mycosis", regle: "anormal", facteur: 2, titre: "Mycosis gardé trop longtemps", conseil: "Aller vite sur la zone prévue pour être dissipé. Sont listés ceux qui en ont pris plus du double de la normale." },
      { capacite: "Rotting Breath", regle: "hors_tank", titre: "Rotting Breath sur un non-tank", conseil: "Le boss doit rester tourné dos au raid." }
    ],
    "time-lost-battalion": [
      { capacite: "Fel Fire", regle: "evitable", titre: "Debout dans le feu (Fel Fire)", conseil: "Sortir des flammes laissées par Chaos Brand." },
      { capacite: "Boulder Toss", regle: "evitable", titre: "Touchés par Boulder Toss", conseil: "Ne jamais rester dans l'axe de Basaltus." },
      { capacite: "Chaotic Attack", regle: "anormal", facteur: 2, titre: "Chaotic Attack : trop groupés", conseil: "Pendant Metamorphosis, rester écartés de 10 m." },
      { capacite: "Fel Kindling", regle: "anormal", facteur: 2, titre: "Fel Kindling dissipé trop tard", conseil: "Dissiper les 4 joueurs tout de suite, et s'en écarter en attendant." },
      { capacite: "Arcane Bloom", regle: "anormal", facteur: 2, titre: "Arcane Bloom dans le raid", conseil: "Sortir du raid avant la dissipation." }
    ],
    "kathris-the-haunted": [
      { capacite: "Shriek", regle: "evitable", titre: "Touchés par Shriek (non interrompu)", conseil: "Shriek doit être interrompu : s'il touche le raid, c'est une interruption manquée." },
      { capacite: "Tortured Mind", regle: "anormal", facteur: 2, titre: "Tortured Mind dissipé trop tard", conseil: "Décurser en priorité : au bout de 12 s, c'est le contrôle mental." },
      { capacite: "Shrouding Bolt", regle: "hors_tank", titre: "Shrouding Bolt sur un non-tank", conseil: "Le coup est pour le tank : un autre joueur touché signale une perte d'aggro." }
    ],
    "anara-chillwind": [
      { capacite: "Starfall", regle: "evitable", titre: "Touchés par Starfall", conseil: "Bouger avec le raid dès la fin de l'incantation." },
      { capacite: "Collapsing Star", regle: "evitable", titre: "Debout dans une Collapsing Star", conseil: "Ne pas rester dans les zones laissées par les marques dissipées." },
      { capacite: "Singularity", regle: "evitable", titre: "Pris dans Singularity", conseil: "Rester loin d'Anara pendant la canalisation." },
      { capacite: "Lunar Fire", alias: ["Umbral Fire"], regle: "hors_tank", titre: "Lunar / Umbral Fire dissipé près du raid", conseil: "Le tank marqué part de l'autre côté avant d'être dissipé." },
      { capacite: "Lunar Mark", alias: ["Umbral Mark"], regle: "anormal", facteur: 2, titre: "Marque gardée trop longtemps", conseil: "Aller vite à la zone prévue pour être dissipé." }
    ],
    "elder-minderel": [
      { capacite: "Cyclone", regle: "evitable", titre: "Pris dans Cyclone", conseil: "Se placer d'avance et éviter l'aller comme le retour." },
      { capacite: "Lucent Beam", regle: "evitable", titre: "Debout dans Lucent Beam", conseil: "Sortir des rayons des chasseresses." },
      { capacite: "Lunar Rage", regle: "evitable", titre: "Restés près de Lunar Rage", conseil: "S'éloigner de la chasseresse et changer de cible pendant 15 s." },
      { capacite: "Enfeeble", regle: "evitable", titre: "Enfeeble non dissipé", conseil: "La malédiction explose au bout de 10 s : chaque joueur touché est une dissipation manquée." },
      { capacite: "Bloom", alias: ["Wither"], regle: "anormal", facteur: 2, titre: "Bloom / Wither dissipés trop tard", conseil: "Poisons et maladies à retirer vite." }
    ],
    "tracker-stillwind": [
      { capacite: "Multi-Shot", regle: "evitable", titre: "Touchés par Multi-Shot", conseil: "Sortir du cône dès l'incantation." },
      { capacite: "Freezing Arrow", regle: "evitable", titre: "Pièges déclenchés", conseil: "Éviter les pièges (sauf le tank libre, à la demande)." },
      { capacite: "Burning Blade", regle: "hors_tank", titre: "Burning Blade sur un non-tank", conseil: "Ne pas rester devant le boss." }
    ],
    "well-of-sorrow": [
      { capacite: "Violent Swell", regle: "evitable", titre: "Violent Swell : personne au corps à corps", conseil: "Il suffit d'un joueur au corps à corps du boss en permanence pour ne jamais le déclencher." }
    ],
    "amethrax": [
      { capacite: "Crystal Breaker", regle: "hors_tank", titre: "Crystal Breaker sur un non-tank", conseil: "Rester derrière le boss ; l'autre tank provoque tout de suite après chaque coup." },
      { capacite: "Unstable Amethyst", regle: "evitable", titre: "Restés près d'un Unstable Amethyst", conseil: "S'éloigner des gros cristaux dès leur apparition." }
    ],
    "chillhowl": [
      { capacite: "Furious Smash", regle: "evitable", titre: "Touchés par Furious Smash", conseil: "Être à plus de 20 m du boss à la fin de Frigid Squall." },
      { capacite: "Snowlder Toss", regle: "evitable", titre: "Touchés par Snowlder Toss", conseil: "S'écarter de 5 m avant l'impact de la boule de neige." },
      { capacite: "Stalagmite Upheaval", regle: "anormal", facteur: 2, titre: "Stalagmite Upheaval : trop groupés", conseil: "Rester écartés de 5 m en permanence." }
    ],
    "elder-tangleclaw": [
      { capacite: "Chain Lightning", regle: "anormal", facteur: 2, titre: "Chain Lightning : trop groupés", conseil: "Rester écartés de 5 m pour couper les rebonds." }
    ],
    "khalith-the-dreadspinner": [
      { capacite: "Dreadful Pierce", regle: "hors_tank", titre: "Dreadful Pierce sur un non-tank", conseil: "Le coup est pour le tank d'Arrax." },
      { capacite: "Ruinous Blight", regle: "anormal", facteur: 2, titre: "Ruinous Blight gardé trop longtemps", conseil: "Retirer le poison dès que possible." }
    ],
    "onyxia": [
      { capacite: "Breath", alias: ["Deep Breath"], regle: "evitable", titre: "Touchés par le souffle (Breath)", conseil: "Dès l'alerte, quitter la trajectoire d'Onyxia." },
      { capacite: "Tail Sweep", regle: "evitable", titre: "Touchés par Tail Sweep", conseil: "Ne jamais se placer derrière Onyxia." },
      { capacite: "Flame Breath", regle: "hors_tank", titre: "Flame Breath sur un non-tank", conseil: "Rester sur le flanc, jamais devant." },
      { capacite: "Wing Buffet", regle: "hors_tank", titre: "Wing Buffet sur un non-tank", conseil: "Rester sur le flanc, jamais devant." },
      { capacite: "Cleave", regle: "hors_tank", titre: "Cleave sur un non-tank", conseil: "La mêlée tape depuis le côté." },
      { capacite: "Fireball", regle: "anormal", facteur: 2, titre: "Fireball : trop groupés", conseil: "En phase 2, rester écartés de 8-10 m." }
    ]
  };
  for (const g of window.GUIDES) if (A[g.id] && !g.analyse) g.analyse = A[g.id];
})();

// Portrait de chaque boss : identifiant de rencontre Warcraft Logs (image Blizzard servie par Warcraft Logs).
(function () {
  const P = { "bandalar": 3337, "old-gloomlurker": 3338, "time-lost-battalion": 3339, "sylvestris-dusksong": 3340, "anara-chillwind": 3341,
    "elder-minderel": 3342, "tracker-stillwind": 3343, "ancient-of-decay": 3344, "gharalis-the-abyssal": 3345, "kathris-the-haunted": 3346,
    "well-of-sorrow": 3483, "amethrax": 3484, "elder-tangleclaw": 3486, "khalith-the-dreadspinner": 3489, "chillhowl": 3491, "onyxia": 1084 };
  for (const g of window.GUIDES) if (P[g.id]) g.portrait = P[g.id];
})();
