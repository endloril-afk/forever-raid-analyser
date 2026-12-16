const SOIREES = window.SOIREES || [];
const CLASSES={DeathKnight:"#C41E3A",DemonHunter:"#A330C9",Druid:"#FF7C0A",Evoker:"#33937F",Hunter:"#AAD372",Mage:"#3FC7EB",Monk:"#00FF98",Paladin:"#F48CBA",Priest:"#FFFFFF",Rogue:"#FFF468",Shaman:"#0070DD",Warlock:"#8788EE",Warrior:"#C69B6D"};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fr=(x,d=x>99.5&&x<100?2:1)=>x.toLocaleString("fr-FR",{maximumFractionDigits:d});
const big=x=>x>=1e6?fr(x/1e6,2)+" M":x>=1e4?fr(x/1e3,0)+" k":x>=1e3?fr(x/1e3,1)+" k":String(Math.round(x));
const mmss=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const hmin=s=>s>=3600?Math.floor(s/3600)+" h "+String(Math.floor(s%3600/60)).padStart(2,"0"):Math.round(s/60)+" min";
const dateFr=d=>new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const nom=j=>`<span class="dot" style="--c:${CLASSES[j.classe]||"#9db7bd"}"></span><span>${j.nom}</span>`;
// Images officielles des raids (captures publiées par Blizzard, affichées sans modification).
const CDN="https://bnetcmsus-a.akamaihd.net/cms/content_entry_media/";
const IMAGES={
  "Barrow Deeps":["GDL98CW02PR11792099110823.png","PFN0E6RTAMJ51792099112380.png","BANVIO5CEK0X1792099112431.png","0PFJOX8114RC1792099112557.png","AU3HQ3DRCZ2F1792099113103.png"],
  "Hyjal Summit":["3NTG3SPS5EZS1792099110937.png","DLD9HJ9TBB2B1792099111008.png"],
  "Onyxia's Lair":["yx/YXLZY2IB88LB1792099381075.png"],
};
const imageRaid=(zone,i=0)=>{const l=IMAGES[zone]||IMAGES[zone.replace("’","'")];return l?CDN+l[i%l.length]:null;};
const banniere=(img)=>img?` avecimage" style="--img:url('${img}')`:"";
const CREDIT=img=>img?`<span class="credit">Image : Blizzard Entertainment</span>`:"";
// Raid d'un boss (d'après la base de guides), sinon la zone du rapport.
const zoneBoss=(nom,r)=>{const g=GUIDES.find(x=>x.logs.includes(nom)||x.nom===nom);return g?g.raid:r.zone;};
const zonesRaid=r=>[...new Set(r.bosses.map(b=>zoneBoss(b.nom,r)))];
// Bandeau à plusieurs images : une bande par raid, dans l'ordre de la soirée.
const bandes=zones=>`<div class="bandes">${zones.map(z=>{const img=imageRaid(z);return `<div class="bande" style="${img?`--img:url('${img}')`:""}"><span>${z}</span></div>`;}).join("")}</div><div class="voile"></div>`;
const CLOUS=`<span class="clou a"></span><span class="clou b"></span><span class="clou c"></span><span class="clou d"></span>`;

// Préparation des pulls (pas de note pour l'instant)
SOIREES.forEach(s=>s.raids.forEach(r=>r.bosses.forEach(b=>{
  b.tue=b.pulls.some(p=>p.kill); b.best=Math.min(...b.pulls.map(p=>p.pv)); let rec=100;
  b.pulls.forEach((p,i)=>{p.num=i+1; const reset=!p.kill&&p.pv>99;
    p.tags=[]; if(p.kill)p.tags.push("Kill"); if(reset)p.tags.push("Reset"); if(i>0&&!p.kill&&p.pv<rec)p.tags.push("Record");
    rec=Math.min(rec,p.pv);});
})));

const etat={s:SOIREES.length-1,r:0,v:"raid",b:-1,ro:"synthese",p:null,g:null,tri:"degats",m:"degats",bo:"synthese"};
const VUES=[["raid","Raid"],["guides","Guides"]];

function barres(items,val,lbl,extra=()=>""){
  const max=Math.max(1,...items.map(val));
  return `<div class="bars">${items.map(x=>`<div class="bar"><span class="lbl">${lbl(x)}</span><span class="trk"><span class="fill" style="width:${val(x)/max*100}%"></span></span><span class="val">${big(val(x))}${extra(x)}</span></div>`).join("")}</div>`;
}


const MESURES=[["degats","Dégâts infligés"],["soins","Soins"],["subis","Dégâts subis"],["morts","Morts"]];
function vueMesure(R,coupure){
  const T=R.tempsCombat,J=R.joueurs,m=etat.m;
  const parSec=m==="degats"||m==="soins";
  const liste=[...J].filter(j=>j[m]>0).sort((a,b)=>b[m]-a[m]);
  const total=J.reduce((s,j)=>s+j[m],0)||1;
  const max=Math.max(1,...liste.map(j=>j[m]));
  const fmt=v=>m==="morts"?String(v):big(v);
  const titres={degats:"Dégâts infligés par joueur",soins:"Soins effectifs par joueur",subis:"Dégâts encaissés par joueur",morts:"Morts par joueur"};
  const sous={degats:"Total sur les combats de boss · DPS moyen · part du raid",soins:"Total sur les combats de boss · HPS moyen · part du raid",subis:"Total encaissé · part du raid",morts:`Wipes : ${coupure||"toutes les"} premières morts comptées · kills : toutes`};
  const lignes=liste.map(j=>`<div class="bar mes"><span class="lbl">${nom(j)}<span class="role">${j.role}</span></span>
      <span class="trk"><span class="fill" style="width:${j[m]/max*100}%"></span></span>
      <span class="val">${fmt(j[m])}</span><span class="val2 ps">${parSec?big(j[m]/T)+"/s":""}</span><span class="val2 pc">${fr(100*j[m]/total,1)} %</span></div>`).join("")||`<p class="muted small">Rien à afficher.</p>`;
  // panneau de contexte selon la mesure
  let ctx="";
  if(m==="degats"){
    ctx="";
  } else if(m==="soins"){
    const ps=j=>j.surSoins/((j.soins+j.surSoins)||1);
    const h=J.filter(j=>j.soins>0&&j.role==="Soins").sort((a,b)=>ps(b)-ps(a));
    ctx=`<h3>Sur-soins des soigneurs</h3><div class="muted small">Part des soins perdus en sur-soins (${fr(100*R.surSoins/(R.soins+R.surSoins),0)} % pour le raid)</div>
      <div class="bars">${h.map(j=>{const p=100*j.surSoins/((j.soins+j.surSoins)||1);return `<div class="bar"><span class="lbl">${nom(j)}</span><span class="trk"><span class="fill" style="width:${p}%;background:var(--bronze)"></span></span><span class="val">${fr(p,0)} %</span></div>`}).join("")}</div>`;
  } else if(m==="subis"){
    const ev=R.capacites.filter(c=>estEvitable(c.nom)).reduce((s,c)=>s+c.total,0);
    ctx=`<h3>D'où viennent les dégâts</h3><div class="muted small">Les 10 capacités qui ont fait le plus mal${ev?` · <b class="evtxt">${fr(100*ev/(R.subis||1),0)} % des dégâts subis étaient évitables</b>`:""}</div>${barres(R.capacites,c=>c.total,c=>`<span>${nomSort(c.nom)}</span>${tagMeca(c.nom)}${c.source?` <span class="src">· ${c.source}</span>`:""}`)}`;
  } else {
    ctx=`<h3>Coups fatals</h3><div class="muted small">Capacités qui ont achevé les joueurs</div>${barres(R.coupsFatals,c=>c.n,c=>`<span>${nomSort(c.nom)}</span>${tagMeca(c.nom)}`,()=>"")}`;
  }
  return `<section class="carte">
    <div class="mesures">${MESURES.map(([k,l])=>`<button class="${k===m?"on":""}" onclick="etat.m='${k}';rendre()">${l}</button>`).join("")}</div>
    <div class="${ctx?"grille2":"seule"}" style="margin-top:14px">
      <div><h3>${titres[m]}</h3><div class="muted small">${sous[m]}</div><div class="bars">${lignes}</div></div>
      <div class="ctx">${ctx}</div>
    </div></section>`;
}

// ── Icônes officielles (serveurs de Blizzard) et infobulles Wowhead en français ──
const SORTS={};SOIREES.forEach(s=>s.raids.forEach(r=>Object.assign(SORTS,r.sorts||{})));
const urlIcone=i=>`https://render.worldofwarcraft.com/us/icons/56/${i}`;
// Langue des infobulles = langue du client de jeu ; par défaut celle du navigateur, mémorisée si on la change.
let LANGUE=(()=>{try{const v=localStorage.getItem("raidrecap-langue");if(v==="fr"||v==="en")return v;}catch(e){}return (navigator.language||"").toLowerCase().startsWith("fr")?"fr":"en";})();
function choisirLangue(l){LANGUE=l;try{localStorage.setItem("raidrecap-langue",l)}catch(e){};majLangue();rendre();}
function majLangue(){const el=document.getElementById("langue");if(el)el.innerHTML=["fr","en"].map(l=>`<button class="${l===LANGUE?"on":""}" onclick="choisirLangue('${l}')" title="Infobulles des sorts ${l==="fr"?"en français (client FR)":"en anglais (client EN)"}">${l.toUpperCase()}</button>`).join("");}
const lienSort=(nom,contenu,cls="")=>{const x=SORTS[nom];if(!x)return contenu;const fr=LANGUE==="fr";
  return `<a class="ws ${cls}" href="https://www.wowhead.com/forever/${fr?"fr/":""}spell=${x.id}" target="_blank" rel="noopener" data-wowhead="spell=${x.id}&domain=${fr?"fr.forever":"forever"}" onclick="event.stopPropagation()">${contenu}</a>`;};
const icone=(nom,t=18)=>{const x=SORTS[nom];return x?lienSort(nom,`<img class="ico-sort" src="${urlIcone(x.icone)}" width="${t}" height="${t}" alt="" loading="lazy">`):"";};
const nomSort=nom=>`${icone(nom)}${lienSort(nom,nom,"nom-sort")}`;

// ── Guides des boss (guides.js) ──
const GUIDES=window.GUIDES||[];
const TYPES={evitable:["évitable","ev"],evitable_hors_tank:["évitable hors tank","ev"],interrompre:["à interrompre","it"],dissiper:["à dissiper","di"],tank:["tank","tk"],encaisser:["à soigner","so"],position:["placement","po"],adds:["adds","ad"],bonus:["bonus","bo"]};
const MECA=new Map();GUIDES.forEach(g=>g.mecas.forEach(m=>{if(!MECA.has(m.nom))MECA.set(m.nom,m.type)}));
const guideBoss=nom=>GUIDES.find(g=>g.logs.includes(nom)||g.nom===nom);
const guidesRaid=zone=>GUIDES.filter(g=>g.raid===zone);
const tagMeca=nom=>{const t=MECA.get(nom);return t?`<span class="tm ${TYPES[t][1]}">${TYPES[t][0]}</span>`:""};
const estEvitable=nom=>{const t=MECA.get(nom);return t==="evitable"||t==="evitable_hors_tank"};
const ROLES_G=[["tank","Tanks"],["soins","Soigneurs"],["distance","Distance"],["melee","Mêlée"]];

// ── Schémas de placement (dessins originaux, grille 100 × 70) ──
const ROLE_P={T:["Tank","#4a90d9"],H:["Soin","#3fbf5f"],D:["Distance","#b77cf0"],M:["Mêlée","#e8a23c"]};
const ZC={danger:["rgba(220,60,61,.28)","#dc3c3d"],sur:["rgba(10,172,35,.18)","#0aac23"],eau:["rgba(60,150,210,.28)","#5fb0e0"],info:["rgba(217,178,95,.08)","rgba(217,178,95,.55)"],mur:["rgba(140,150,150,.35)","#9aa"]};
function schema(s){
  const K=6,X=v=>v*K,txt=(x,y,l,c="#e9dfc8",sz=15,w=600,ancre="middle")=>{if(!l)return "";const L=l.length*sz*.55+12,h=sz+7,x0=ancre==="start"?X(x)-6:X(x)-L/2;
    return `<rect x="${x0}" y="${X(y)-sz+1}" width="${L}" height="${h}" rx="${h/2}" fill="rgba(6,23,30,.82)"/><text x="${ancre==="start"?X(x):X(x)}" y="${X(y)+2}" text-anchor="${ancre}" font-size="${sz}" font-weight="${w}" fill="${c}">${l}</text>`;};
  let g=s.salle==="rect"?`<rect x="${X(2)}" y="${X(2)}" width="${X(96)}" height="${X(66)}" rx="14" class="sol"/>`:`<ellipse cx="${X(50)}" cy="${X(35)}" rx="${X(48)}" ry="${X(33)}" class="sol"/>`;
  const fl=[],lab=[];
  for(const e of s.el){const c=ZC[e.c||"danger"]||ZC.danger;
    if(e.t==="zone") g+=`<circle cx="${X(e.x)}" cy="${X(e.y)}" r="${X(e.r)}" fill="${c[0]}" stroke="${c[1]}" stroke-dasharray="${e.c==="info"?"5 5":"0"}"/>`+txt(e.x,e.y+e.r+3.4,e.l,c[1]);
    else if(e.t==="rect") g+=`<rect x="${X(e.x)}" y="${X(e.y)}" width="${X(e.w)}" height="${X(e.h)}" rx="6" fill="${c[0]}" stroke="${c[1]}"/>`+txt(e.x+e.w/2,e.y+e.h/2+1.2,e.l,c[1]);
    else if(e.t==="cone"){const a1=(e.dir-e.a/2)*Math.PI/180,a2=(e.dir+e.a/2)*Math.PI/180,r=X(e.r),cx=X(e.x),cy=X(e.y);
      g+=`<path d="M${cx},${cy} L${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} A${r},${r} 0 0 1 ${cx+r*Math.cos(a2)},${cy+r*Math.sin(a2)} Z" fill="${c[0]}" stroke="${c[1]}"/>`;
      const m=e.dir*Math.PI/180;lab.push(txt(e.x+Math.cos(m)*e.r*.86,e.y+Math.sin(m)*e.r*.86+1,e.l,c[1],14));}
    else if(e.t==="couloir"){const dx=e.x2-e.x1,dy=e.y2-e.y1,n=Math.hypot(dx,dy)||1,ox=-dy/n*e.w/2,oy=dx/n*e.w/2;
      g+=`<polygon points="${[[e.x1+ox,e.y1+oy],[e.x2+ox,e.y2+oy],[e.x2-ox,e.y2-oy],[e.x1-ox,e.y1-oy]].map(([x,y])=>X(x)+","+X(y)).join(" ")}" fill="${c[0]}" stroke="${c[1]}"/>`;
      if(e.l) lab.push(txt((e.x1+e.x2)/2,(e.y1+e.y2)/2+1,e.l,c[1],14));}
    else if(e.t==="ecart") g+=`<circle cx="${X(e.x)}" cy="${X(e.y)}" r="${X(e.r)}" fill="none" stroke="rgba(233,223,200,.5)" stroke-dasharray="3 4"/>`;
    else if(e.t==="fleche"){const cc=e.c?(ZC[e.c]||ZC.info)[1]:"#e9dfc8";fl.push(`<line x1="${X(e.x1)}" y1="${X(e.y1)}" x2="${X(e.x2)}" y2="${X(e.y2)}" stroke="${cc}" stroke-width="2.2" marker-end="url(#pf-${cc.replace(/\W/g,"")})"/>`+(Math.abs(e.x2-e.x1)<Math.abs(e.y2-e.y1)?txt((e.x1+e.x2)/2+2.4,(e.y1+e.y2)/2+1,e.l,cc,14,600,"start"):txt((e.x1+e.x2)/2,(e.y1+e.y2)/2-3.6,e.l,cc,14)));}
  }
  for(const e of s.el){
    if(e.t==="boss") fl.push(`<circle cx="${X(e.x)}" cy="${X(e.y)}" r="15" fill="#5a1717" stroke="#dc3c3d" stroke-width="2.5"/><path d="M${X(e.x)-6},${X(e.y)-3} l3,-5 l3,4 l3,-4 l3,5 v6 h-12z" fill="#f1d48d"/>`),lab.push(txt(e.x+3.4,e.y+.9,e.l,"#f2e8d2",15,700,"start"));
    else if(e.t==="add") fl.push(`<rect x="${X(e.x)-8}" y="${X(e.y)-8}" width="16" height="16" rx="3" transform="rotate(45 ${X(e.x)} ${X(e.y)})" fill="#3d2a12" stroke="#fbb315" stroke-width="2"/>`),lab.push(txt(e.x,e.y+4.8,e.l,"#fbb315",14));
    else if(e.t==="p"){const [n,c]=ROLE_P[e.r];for(const [x,y] of e.pts) fl.push(`<circle cx="${X(x)}" cy="${X(y)}" r="11" fill="${c}" stroke="#06171e" stroke-width="2"/><text x="${X(x)}" y="${X(y)+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#06171e">${e.r==="H"?"S":e.r}</text>`);}
    else if(e.t==="txt") lab.push(txt(e.x,e.y,e.l,"#cbbf9f",14,500));
  }
  const couleurs=[...new Set(s.el.filter(e=>e.t==="fleche").map(e=>e.c?(ZC[e.c]||ZC.info)[1]:"#e9dfc8"))];
  const defs=`<defs>${couleurs.map(c=>`<marker id="pf-${c.replace(/\W/g,"")}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("")}</defs>`;
  return `<figure class="schema"><figcaption>${s.titre}</figcaption><svg viewBox="0 0 600 420" role="img" aria-label="${s.titre}">${defs}${g}${fl.join("")}${lab.join("")}</svg><p>${s.notes||""}</p></figure>`;
}
const LEGENDE_P=`<div class="leg-p">${Object.entries(ROLE_P).map(([k,[n,c]])=>`<span><i style="background:${c}">${k==="H"?"S":k}</i>${n}</span>`).join("")}<span><i class="b"></i>Boss</span><span><i class="a"></i>Add</span><span><i class="z"></i>Danger</span><span><i class="s"></i>Zone sûre / mouvement</span></div>`;
function blocPlacement(g){const L=(window.PLACEMENTS||{})[g.id];if(!L||!L.length)return "";
  return `<h4 style="margin-top:16px">Placement</h4>${LEGENDE_P}<div class="schemas">${L.map(schema).join("")}</div><div class="muted small" style="margin-top:6px">Schémas de principe dessinés pour la guilde, pas à l'échelle.</div>`;}
const portrait=(g,cls="portrait")=>g&&g.portrait?`<img class="${cls}" src="boss/${g.portrait}.jpg" alt="" loading="lazy" onerror="this.remove()">`:"";
function ficheGuide(g,complet=true){
  return `<div class="fiche">
    <div class="fiche-tete"><div class="fiche-id">${portrait(g)}<div><div class="kicker">${g.raid} · ${g.duree} · difficulté ${g.difficulte} · ${g.compo}</div><h3 class="fiche-nom">${g.nom}</h3></div></div>
      <a class="btn" href="${g.source}" target="_blank" rel="noopener">Guide complet sur Method.gg ↗</a></div>
    <p class="fiche-resume">${g.resume}</p>
    ${complet?`<div class="fiche-roles">${ROLES_G.map(([k,l])=>`<div><h4>${l}</h4><ul>${(g.roles[k]||[]).map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`:""}
    ${blocPlacement(g)}
    <h4 style="margin-top:14px">Mécaniques</h4>
    <ul class="fiche-mecas">${g.mecas.map(m=>`<li><span class="fm-nom">${nomSort(m.nom)}</span>${tagMeca(m.nom)}<span class="fm-note">${m.note}</span></li>`).join("")}</ul>
    ${(g.erreurs||[]).length?`<h4 style="margin-top:14px">Erreurs fréquentes</h4><ul class="fiche-erreurs">${g.erreurs.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
  </div>`;
}
function vueGuides(r){
  // Tous les guides du raid ; le boss tenté ce soir-là est sélectionné en premier.
  const L=guidesRaid(r.zone);
  if(!L.length) return `<div class="adefinir">Pas encore de guide pour ${r.zone}.</div>`;
  const faits=new Set(r.bosses.map(b=>guideBoss(b.nom)?.id).filter(Boolean));
  if(etat.g==null||!L[etat.g]) etat.g=Math.max(0,L.findIndex(g=>faits.has(g.id)));
  const g=L[etat.g];
  return `<div class="filtres">${L.map((x,i)=>`<button class="${i===etat.g?"on":""}" onclick="etat.g=${i};rendre()"><span class="dot" style="--c:${faits.has(x.id)?"var(--gold)":"var(--line2)"}"></span>${x.nom}</button>`).join("")}</div>
  <div class="muted small" style="margin:-6px 0 12px">Point doré : boss tenté pendant cette soirée. Synthèse rédigée pour la guilde à partir des guides de Method.gg.</div>
  <section class="carte">${ficheGuide(g)}</section>`;
}

function agreger(ds){
  const J=new Map(),C=new Map(),K=new Map();let T=0;
  ds.forEach(d=>{T+=d.tempsCombat;
    d.joueurs.forEach(x=>{const y=J.get(x.nom)||{...x,degats:0,soins:0,surSoins:0,subis:0,morts:0};["degats","soins","surSoins","subis","morts"].forEach(k=>y[k]+=x[k]);J.set(x.nom,y)});
    d.capacites.forEach(c=>{const y=C.get(c.nom)||{...c,total:0};y.total+=c.total;C.set(c.nom,y)});
    d.coupsFatals.forEach(c=>K.set(c.nom,(K.get(c.nom)||0)+c.n));});
  const L=[...J.values()].sort((a,b)=>b.degats-a.degats),S=k=>L.reduce((s,x)=>s+x[k],0);
  return {tempsCombat:Math.max(1,T),degats:S("degats"),soins:S("soins"),surSoins:S("surSoins"),subis:S("subis"),morts:[...K.values()].reduce((s,n)=>s+n,0),joueurs:L,
    capacites:[...C.values()].sort((a,b)=>b.total-a.total).slice(0,10),coupsFatals:[...K.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6).map(([nom,n])=>({nom,n}))};
}

function selecteur(r){
  return `<div class="filtres selecteur"><button class="${etat.b<0?'on':''}" onclick="etat.b=-1;etat.p=null;rendre()"><span class="dot" style="--c:var(--gold)"></span>Raid complet</button><span class="sep"></span>${r.bosses.map((x,i)=>`<button class="${i===etat.b?'on':''}" onclick="etat.b=${i};etat.p=null;rendre()">${portrait(guideBoss(x.nom),"portrait mini")}<span class="dot" style="--c:var(${x.tue?'--s-good':'--s-warn'})"></span>${x.nom}</button>`).join("")}</div>`;
}
const barreOnglets=(cle,liste,S)=>{const O=liste.filter(([k])=>S[k]);if(!S[etat[cle]]) etat[cle]=O[0][0];
  return `<nav class="onglets-boss" role="tablist">${O.map(([k,l])=>`<button role="tab" class="${etat[cle]===k?"on":""}" onclick="etat.${cle}='${k}';rendre()">${l}${S.n&&S.n[k]!=null?`<span class="nb">${S.n[k]}</span>`:""}</button>`).join("")}</nav>${S[etat[cle]]}`;};
const ONGLETS_RAID=[["synthese","Synthèse"],["joueurs","Joueurs"],["morts","Morts"]];
function vueRecap(r,s){
  const R=r.recap, T=R.tempsCombat, pulls=r.bosses.reduce((a,b)=>a+b.pulls.length,0), kills=r.bosses.filter(b=>b.tue).length;
  const J=R.joueurs, tanks=J.filter(j=>j.role==="Tank"), heals=J.filter(j=>j.role==="Soins"), dps=J.filter(j=>j.role==="DPS");
  const tri=etat.tri, cols=[["nom","Joueur"],["role","Rôle"],["degats","Dégâts"],["dps","DPS"],["soins","Soins"],["hps","HPS"],["subis","Dégâts subis"],["morts","Morts"]];
  const val=(j,k)=>k==="dps"?j.degats/T:k==="hps"?j.soins/T:j[k];
  const lignes=[...J].sort((a,b)=>typeof val(a,tri)==="string"?String(val(a,tri)).localeCompare(val(b,tri)):val(b,tri)-val(a,tri));
  return `
  ${(()=>{const Z=zonesRaid(r);return Z.length>1
    ?`<section class="banniere multi">${bandes(Z)}${CLOUS}${CREDIT(true)}
    <h2>${Z.join(" · ")} <span`
    :`<section class="banniere${banniere(imageRaid(Z[0]))}">${CLOUS}${CREDIT(imageRaid(Z[0]))}
    <h2>${Z[0]} <span`;})()} class="diff"><i></i>${r.diff.toUpperCase()}</span></h2>
    <div class="muted" style="position:relative;margin-top:4px">${dateFr(s.date)} · ${J.length} joueurs · ${pulls} pulls sur ${r.bosses.length} boss</div>
    <div class="bossrow">${r.bosses.map((b,i)=>`<button class="chip clic" onclick="etat.b=${i};etat.p=null;rendre()" style="${b.tue?"border-color:var(--s-good)":""}"><span class="dot" style="--c:var(${b.tue?"--s-good":"--s-warn"})"></span>${b.nom} · ${b.tue?"tué":fr(b.best)+" %"} <span class="muted">(${b.pulls.length})</span></button>`).join("")}</div>
  </section>
  ${barreOnglets("ro",ONGLETS_RAID,{
  n:{morts:R.morts},
  synthese:`  <div class="kpis six">
    <div class="kpi"><span>Temps de combat (boss)</span><b>${hmin(T)}</b><small>${pulls} pulls · ${kills} boss tué${kills>1?"s":""}</small></div>
    <div class="kpi clic${etat.m==="degats"?" on":""}" onclick="etat.ro='joueurs';etat.m='degats';rendre()"><span>Dégâts infligés</span><b>${big(R.degats)}</b><div class="sous"><span><b>${big(R.degats/T)}</b> DPS raid</span></div></div>
    <div class="kpi clic${etat.m==="soins"?" on":""}" onclick="etat.ro='joueurs';etat.m='soins';rendre()"><span>Soins prodigués</span><b>${big(R.soins)}</b><div class="sous"><span><b>${big(R.soins/T)}</b> HPS raid</span><span><b>${fr(100*R.surSoins/(R.soins+R.surSoins),0)} %</b> de sur-soins</span></div></div>
    <div class="kpi clic${etat.m==="subis"?" on":""}" onclick="etat.ro='joueurs';etat.m='subis';rendre()"><span>Dégâts subis</span><b>${big(R.subis)}</b><div class="sous"><span><b>${big(R.subis/T)}</b> par seconde</span></div></div>
    <div class="kpi clic${etat.m==="morts"?" on":""}" onclick="etat.ro='morts';etat.m='morts';rendre()"><span>Morts</span><b>${R.morts}</b><div class="sous"><span><b>${fr(R.morts/pulls,1)}</b> par pull</span>${r.coupureWipe?`<span>wipe : ${r.coupureWipe} premières morts</span>`:""}</div></div>
    <div class="kpi"><span>Composition</span><b>${tanks.length} · ${heals.length} · ${dps.length}</b><small>tanks · soigneurs · DPS</small></div>
  </div>


  <section class="cartes-boss">${r.bosses.map((b,i)=>{const m=b.pulls.reduce((s,p)=>s+(p.morts||0),0);return `<article class="carte-boss clic" onclick="etat.b=${i};etat.p=null;rendre()">${portrait(guideBoss(b.nom))}<div><b>${b.nom}</b><span class="muted small">${b.pulls.length} pull${b.pulls.length>1?"s":""} · ${m} mort${m>1?"s":""}</span></div><span class="res ${b.tue?"kill":""}">${b.tue?"Tué":fr(b.best)+" %"}</span></article>`;}).join("")}</section>
  <section class="carte compo">
    ${[["Tanks",tanks],["Soigneurs",heals],["DPS",dps]].map(([t,l])=>`<div><h4>${t} (${l.length})</h4><div class="liste">${l.map(j=>`<span class="chip">${nom(j)}</span>`).join("")}</div></div>`).join("")}
  </section>

`,
  joueurs:`${vueMesure(r.recap,r.coupureWipe)}
  <section class="carte"><h3>Tableau complet</h3><div class="muted small">Tous les combats de boss de la soirée · clique sur une colonne pour trier</div>
    <div class="tw"><table><thead><tr>${cols.map(([k,l])=>`<th class="${k==="nom"||k==="role"?"":"n"}" onclick="etat.tri='${k}';rendre()">${l}${tri===k?" ▾":""}</th>`).join("")}</tr></thead>
    <tbody>${lignes.map(j=>`<tr><td><span class="lbl" style="display:inline-flex;gap:8px;align-items:center">${nom(j)}</span></td><td><span class="role">${j.role}</span></td>
      <td class="n">${big(j.degats)}</td><td class="n">${big(j.degats/T)}</td><td class="n">${big(j.soins)}</td><td class="n">${big(j.soins/T)}</td><td class="n">${big(j.subis)}</td><td class="n">${j.morts}</td></tr>`).join("")}</tbody></table></div>
  </section>`,
  morts:`<div class="morts-grille">${r.bosses.map((b,i)=>{const cf={};b.pulls.forEach(p=>(p.detail?.coupsFatals||[]).forEach(c=>cf[c.nom]=(cf[c.nom]||0)+c.n));const L=Object.entries(cf).sort((x,y)=>y[1]-x[1]);const tot=L.reduce((s,x)=>s+x[1],0);
    return `<section class="carte"><h3 class="clic" onclick="etat.b=${i};etat.bo='morts';etat.p=null;rendre()">${b.nom} <span class="muted small">· ${tot} mort${tot>1?"s":""} comptée${tot>1?"s":""}</span></h3>${L.length?`<ul class="coups">${L.slice(0,8).map(([n,k])=>`<li>${nomSort(n)} ${tagMeca(n)}<b>${k}</b></li>`).join("")}</ul>`:`<div class="muted small">Aucune mort.</div>`}</section>`;}).join("")}</div>`
  })}`;
}

// ── Comparaison avec la moyenne des 10 meilleurs kills (une guilde = un kill) ──
// Les écarts se lisent « par minute » : un essai plus court qu'un kill reste comparable.
function refComparaison(b){
  if(etat.p!==null&&b.pulls[etat.p]) {const p=b.pulls[etat.p];return {pulls:[p],titre:`Pull ${p.num}${p.kill?" (kill)":""}`};}
  const k=b.pulls.find(p=>p.kill); if(k) return {pulls:[k],titre:`Kill (pull ${k.num})`};
  return {pulls:b.pulls,titre:`Ensemble des ${b.pulls.length} pulls`};
}
function ecartBadge(nous,top,sens){ // sens : 1 = plus c'est haut mieux c'est, -1 = plus c'est bas mieux c'est, 0 = neutre
  if(!(top>0)) return nous>0?`<span class="ec ${sens<0?"mauvais":"neutre"}">top : 0</span>`:`<span class="ec bon">=</span>`;
  const r=nous/top, pct=Math.round((r-1)*100);
  const txt=pct===0?"=":(pct>0?"+":"")+fr(pct,0)+" %";
  if(!sens) return `<span class="ec neutre">${txt}</span>`;
  const mieux=sens>0?r>=1:r<=1, ecart=Math.abs(r-1);
  const cls=mieux||ecart<.1?"bon":ecart<.35?"moyen":"mauvais";
  return `<span class="ec ${cls}">${txt}</span>`;
}
function valMeca(rg,pulls){
  const noms=[rg.capacite,...(rg.alias||[])];let tot=0;
  for(const p of pulls){const D=p.detail;if(!D||!D.parCapacite)continue;
    const role=Object.fromEntries((D.joueurs||[]).map(j=>[j.nom,j.role]));
    for(const n of noms) for(const [j,v] of Object.entries(D.parCapacite[n]||{})) if(rg.regle!=="hors_tank"||role[j]!=="Tank") tot+=v;}
  return tot;
}
const cpt=c=>`${c.t} tank${c.t>1?"s":""} · ${c.h} soigneur${c.h>1?"s":""} · ${c.d} DPS`;
function infoCompo(b,T){
  if(!T.compo) return `<div class="muted small" style="margin-top:6px">Guildes : ${T.guildes.join(", ")}.</div>`;
  const proches=T.n-(T.exacts??T.n);
  return `<div class="compo-top"><div><span class="muted small">Notre composition</span><b>${cpt(T.compo)}</b></div>
    <div><span class="muted small">Kills retenus</span><b>${T.exacts??T.n} identique${(T.exacts??T.n)>1?"s":""}${proches?` + ${proches} proche${proches>1?"s":""}`:""}</b></div></div>
    ${T.kills?`<details class="compo-liste"><summary>Voir les ${T.n} guildes et leur composition</summary><ul>${T.kills.map(k=>`<li><b>${k.guilde}</b><span>${cpt(k.compo)}</span><span class="muted">${mmss(k.duree)}</span>${k.ecart?`<span class="ec moyen">écart ${k.ecart}</span>`:`<span class="ec bon">identique</span>`}</li>`).join("")}</ul></details>`:""}
    ${proches?`<div class="muted small" style="margin-top:6px">Pas assez de kills avec exactement la même composition : complété avec les plus proches (au plus 2 joueurs de différence au total).</div>`:""}`;
}
function blocTop(b){
  const T=b.top; if(!T||!T.n) return "";
  const {pulls,titre}=refComparaison(b);
  const duree=pulls.reduce((s,p)=>s+(p.detail?.tempsCombat||p.d||0),0)||1, min=duree/60;
  const S=k=>pulls.reduce((s,p)=>s+(p.detail?.[k]||0),0);
  const ligne=(nom,nousT,nousM,topT,topM,sens,unite="/min")=>`<tr><th>${nom}</th><td><b>${nousT}</b>${nousM!=null?`<span class="sub">${nousM}${unite}</span>`:""}</td><td><b>${topT}</b>${topM!=null?`<span class="sub">${topM}${unite}</span>`:""}</td><td>${sens}</td></tr>`;
  const kill=pulls.length===1&&pulls[0].kill;
  let h=`<table class="cmp"><thead><tr><th></th><th>${titre}</th><th>Moyenne top ${T.n}</th><th>Écart</th></tr></thead><tbody>`;
  h+=ligne("Durée",mmss(duree),null,mmss(T.duree),null,kill?ecartBadge(duree,T.duree,-1):`<span class="ec neutre">${pulls.some(p=>p.kill)?"":"wipe"}</span>`);
  h+=ligne("Dégâts infligés",big(S("degats")),big(S("degats")/min),big(T.degats),big(T.degatsMin),ecartBadge(S("degats")/min,T.degatsMin,1));
  h+=ligne("Soins",big(S("soins")),big(S("soins")/min),big(T.soins),big(T.soinsMin),ecartBadge(S("soins")/min,T.soinsMin,0));
  h+=ligne("Dégâts subis",big(S("subis")),big(S("subis")/min),big(T.subis),big(T.subisMin),ecartBadge(S("subis")/min,T.subisMin,-1));
  h+=ligne("Morts",fr(S("morts"),0),null,fr(T.morts,1),null,ecartBadge(S("morts"),T.morts*(kill?1:pulls.length),-1));
  h+=`</tbody></table>`;
  const R=(guideBoss(b.nom)?.analyse)||[];
  if(R.length){
    h+=`<h4 style="margin:18px 0 4px">Mécaniques</h4><div class="muted small" style="margin-bottom:8px"><span class="clef nous"></span>nous · <span class="clef top"></span>moyenne du top, par minute</div><table class="cmp meca"><thead><tr><th>Mécanique</th><th>${titre}</th><th>Moyenne top ${T.n}</th><th>Écart (par minute)</th></tr></thead><tbody>`;
    for(const rg of R){
      const noms=[rg.capacite,...(rg.alias||[])], cle=rg.regle==="hors_tank"?"horsTank":"tot";
      const topT=noms.reduce((s,n)=>s+(T.caps?.[n]?.[cle]||0),0), topM=noms.reduce((s,n)=>s+(T.caps?.[n]?.[cle+"Min"]||0),0);
      const nT=valMeca(rg,pulls), nM=nT/min, mx=Math.max(nM,topM)||1;
      const barre=`<div class="cmpbar"><i class="nous" style="width:${nM/mx*100}%"></i><i class="top" style="width:${topM/mx*100}%"></i></div>`;
      h+=`<tr><th>${nomSort(rg.capacite)}<span class="sub">${rg.regle==="hors_tank"?"dégâts sur les non-tanks":rg.regle==="volume"?"dégâts encaissés par tout le raid":"dégâts subis par le raid"}</span></th><td><b>${big(nT)}</b><span class="sub">${big(nM)}/min</span></td><td><b>${big(topT)}</b><span class="sub">${big(topM)}/min</span></td><td>${ecartBadge(nM,topM,-1)}${barre}</td></tr>`;
    }
    h+=`</tbody></table>`;
  }
  return `<section class="carte topcmp"><details open><summary><h3 style="display:inline">Comparé au top ${T.n}</h3> <span class="muted small">— moyenne des ${T.n} meilleurs kills${T.compo?" à composition comparable":""} (classement Warcraft Logs, une guilde par kill)</span></summary>
    ${infoCompo(b,T)}<div class="muted small" style="margin:6px 0 12px">Les écarts sont calculés par minute de combat, pour comparer aussi un wipe à un kill.</div>${h}</details></section>`;
}
function vueBoss(r,s){
  const b=r.bosses[etat.b];
  const wipes=b.pulls.filter(p=>!p.kill), tot=b.pulls.reduce((a,p)=>a+p.d,0), kill=b.pulls.find(p=>p.kill);
  const bestW=wipes.length?Math.min(...wipes.map(p=>p.pv)):null;
  const W=Math.max(680,Math.round((document.querySelector('.wrap')?.clientWidth||1120)-80)),H=230,L=40,Rr=10,T=18,Bm=28,iw=W-L-Rr,ih=H-T-Bm,n=b.pulls.length,slot=iw/Math.max(n,8),bw=Math.min(40,slot-6);
  const y=v=>T+ih-v/100*ih; let g=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Progression pull par pull">`;
  [0,25,50,75,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#1b4757':'#275d70'}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" fill="#9db7bd" font-size="11">${v}%</text>`});
  if(!b.tue) g+=`<line x1="${L}" x2="${W-Rr}" y1="${y(100-b.best)}" y2="${y(100-b.best)}" stroke="#d9b25f" stroke-dasharray="4 4" opacity=".8"/><text x="${W-Rr}" y="${y(100-b.best)-6}" text-anchor="end" fill="#d9b25f" font-size="11">meilleur : ${fr(b.best)} % restants</text>`;
  b.pulls.forEach((p,i)=>{const v=100-p.pv,x=L+i*slot+(slot-bw)/2,t=y(v),h=T+ih-t,rr=Math.min(4,h);
    g+=`<path d="M${x},${T+ih}V${t+rr}Q${x},${t} ${x+rr},${t}H${x+bw-rr}Q${x+bw},${t} ${x+bw},${t+rr}V${T+ih}Z" fill="${p.kill?css("--s-good"):css("--teal")}" ${etat.p===i?`stroke="${css("--gold")}" stroke-width="3"`:etat.p!==null?'opacity=".45"':""}/>`;
    if(p.kill) g+=`<text x="${x+bw/2}" y="${t-5}" text-anchor="middle" fill="#f6dfa6" font-size="10" font-weight="700">KILL</text>`;
    g+=`<text x="${x+bw/2}" y="${H-9}" text-anchor="middle" fill="#9db7bd" font-size="11">${p.num}</text>`;
    g+=`<rect class="hit" style="cursor:pointer" onclick="etat.p=${i};rendre()" x="${L+i*slot}" y="${T}" width="${slot}" height="${ih}" fill="transparent" data-tip="<b>Pull ${p.num}</b><br>${p.kill?"Kill":fr(p.pv)+" % restants"} · ${mmss(p.d)}"/>`});
  g+="</svg>";
  return `
  ${(()=>{const z=zoneBoss(b.nom,r),img=imageRaid(z,r.bosses.filter((x,i)=>i<etat.b&&zoneBoss(x.nom,r)===z).length);return `<section class="banniere${banniere(img)}">${CLOUS}${CREDIT(img)}`;})()}
    ${portrait(guideBoss(b.nom),"portrait grand")}<h2>${b.nom} <span class="diff"><i></i>${b.difficulte.toUpperCase()}</span>${b.tue?`<span class="chip" style="border-color:var(--s-good);font-family:var(--f-txt)"><span class="dot" style="--c:var(--s-good)"></span>Tué</span>`:""}</h2>
    <div class="muted" style="position:relative;margin-top:4px">${zoneBoss(b.nom,r)} · ${dateFr(s.date)}</div>
    <div class="frise" role="group" aria-label="Pulls">
      <button class="tous${etat.p===null?" on":""}" onclick="etat.p=null;rendre()"><b>Tous</b><small>${b.pulls.length} pulls</small></button>
      <div class="barres">${b.pulls.map((p,i)=>`<button class="${etat.p===i?"on":""}${p.kill?" kill":""}" onclick="etat.p=${etat.p===i?"null":i};rendre()" title="Pull ${p.num} · ${p.kill?"kill":fr(p.pv)+" % restants"} · ${mmss(p.d)}${p.morts!=null?" · "+p.morts+" mort"+(p.morts>1?"s":""):""}">
        <span class="col"><i style="height:${Math.max(4,100-p.pv)}%"></i></span><span class="lib">${p.kill?"KILL":p.num}</span></button>`).join("")}</div>
      <div class="frise-info">${etat.p!==null&&b.pulls[etat.p]?(()=>{const p=b.pulls[etat.p];return `<b>Pull ${p.num}</b> · ${p.kill?"kill":fr(p.pv)+" % restants"} · ${mmss(p.d)}<span class="nav"><button ${etat.p>0?"":"disabled"} onclick="etat.p--;rendre()" aria-label="Pull précédent">◀</button><button ${etat.p<b.pulls.length-1?"":"disabled"} onclick="etat.p++;rendre()" aria-label="Pull suivant">▶</button></span>`;})():`<b>${b.tue?"Tué":"Meilleur : "+fr(b.best)+" %"}</b> · clique sur un pull pour l'ouvrir`}</div>
    </div>
  </section>
  ${(()=>{const S=etat.p!==null&&b.pulls[etat.p]?vuePull(r,b,b.pulls[etat.p],g):vueEnsemble(r,b,g,wipes,tot,kill,bestW);
    const O=ONGLETS_BOSS.filter(([k])=>S[k]);if(!S[etat.bo]) etat.bo="synthese";
    return `<nav class="onglets-boss" role="tablist">${O.map(([k,l])=>`<button role="tab" class="${etat.bo===k?"on":""}" onclick="etat.bo='${k}';rendre()">${l}${S.n&&S.n[k]!=null?`<span class="nb">${S.n[k]}</span>`:""}</button>`).join("")}</nav>${S[etat.bo]}`;})()}`;
}
const ONGLETS_BOSS=[["synthese","Synthèse"],["mecas","Mécaniques"],["top","Top 10"],["joueurs","Joueurs"],["morts","Morts"],["guide","Guide"]];
const ficheCarte=b=>guideBoss(b.nom)?`<section class="carte">${ficheGuide(guideBoss(b.nom))}</section>`:"";
const vide=t=>`<div class="adefinir">${t}</div>`;

// ── Fiche mécaniques : seules les erreurs sont affichées ──
function erreursPull(D,regle){
  if(regle.regle==="volume") return [];
  const v={};[regle.capacite,...(regle.alias||[])].forEach(n=>Object.entries((D.parCapacite||{})[n]||{}).forEach(([j,x])=>v[j]=(v[j]||0)+x));
  const role=n=>(D.joueurs.find(j=>j.nom===n)||{}).role;
  let L=Object.entries(v).filter(([,x])=>x>0);
  if(regle.regle==="hors_tank") L=L.filter(([n])=>role(n)!=="Tank");
  if(regle.regle==="anormal"){const t=L.map(([,x])=>x).sort((a,b)=>a-b);const med=t.length?t[Math.floor(t.length/2)]:0;L=L.filter(([,x])=>x>(regle.facteur||2)*med);}
  return L.map(([nom,x])=>({nom,x,classe:(D.joueurs.find(j=>j.nom===nom)||{}).classe})).sort((a,b)=>b.x-a.x);
}
function blocMecas(guide,pulls){
  const R=(guide&&guide.analyse)||[];
  if(!R.length) return "";
  const avec=pulls.filter(p=>p.detail&&p.detail.parCapacite);
  if(!avec.length) return "";
  const seul=avec.length===1;
  const cartes=R.filter(rg=>rg.regle!=="volume").map(rg=>{
    const parJ=new Map();
    avec.forEach(p=>erreursPull(p.detail,rg).forEach(e=>{const y=parJ.get(e.nom)||{nom:e.nom,classe:e.classe,x:0,n:0,pulls:[]};y.x+=e.x;y.n++;y.pulls.push(p.num);parJ.set(e.nom,y)}));
    const L=[...parJ.values()].sort((a,b)=>b.n-a.n||b.x-a.x);
    if(!L.length) return "";
    return `<div class="meca-carte" id="mc-${rg.capacite.replace(/\W+/g,"-")}"><div class="mc-tete">${icone(rg.capacite,22)}<div class="mc-txt"><span class="mc-titre">${rg.titre}</span><div class="mc-meta">${tagMeca(rg.capacite)}<span class="mc-n">${L.length} joueur${L.length>1?"s":""} en erreur</span></div></div></div>
      <div class="mc-conseil">${rg.conseil}</div>
      ${(()=>{const li=j=>`<li><span class="lbl">${nom(j)}</span><span class="mc-val">${big(j.x)}</span>${seul?"":`<span class="mc-pulls" title="Pulls : ${j.pulls.join(", ")}">${j.n} pull${j.n>1?"s":""}</span>`}</li>`;
        const k=L.length<=10?L.length:8;return `<ul class="mc-liste">${L.slice(0,k).map(li).join("")}</ul>${L.length>k?`<details class="mc-plus"><summary>voir les ${L.length-k} autres</summary><ul class="mc-liste">${L.slice(k).map(li).join("")}</ul></details>`:""}`;})()}</div>`;
  }).filter(Boolean);
  const suivies=R.map(r=>r.capacite).join(", ");
  return `<section class="carte"><h3>Mécaniques ${seul?"du pull":"sur les "+avec.length+" pulls"}</h3>
    <div class="muted small">Seules les erreurs sont affichées · mécaniques suivies : ${suivies}</div>
    ${cartes.length?`<div class="mecas-grille">${cartes.join("")}</div>`:`<div class="ok-mecas">✓ Aucune erreur sur les mécaniques suivies.</div>`}</section>`;
}

// ── En-tête « qualité » : une tuile par mécanique suivie, couleurs des objets de WoW ──
const QUALITES=[ // seuil = taux d'erreur maximum
  {max:0,    nom:"Légendaire", c:"#ff8000", txt:"aucune erreur"},
  {max:.05,  nom:"Épique",     c:"#a335ee", txt:"quasi parfait"},
  {max:.15,  nom:"Rare",       c:"#0070dd", txt:"bien géré"},
  {max:.30,  nom:"Inhabituel", c:"#1eff00", txt:"à améliorer"},
  {max:.50,  nom:"Commun",     c:"#ffffff", txt:"mal géré"},
  {max:1.01, nom:"Médiocre",   c:"#9d9d9d", txt:"très mal géré"},
];
const qualite=e=>QUALITES.find(q=>e<=q.max+1e-9)||QUALITES.at(-1);
const GLYPHES={ // icônes dessinées pour le site (pas d'icônes du jeu)
  evitable:'<path d="M5 19c3-1 4-4 4-7M9 12l3-3 3 3M12 9V4M15 19c-2-1-3-3-3-5"/>',
  dissiper:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/><circle cx="12" cy="12" r="2.5"/>',
  tank:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  interrompre:'<path d="M13 3L6 13h5l-1 8 7-10h-5z"/>',
  defaut:'<circle cx="12" cy="12" r="7"/><path d="M12 8v5M12 16v.5"/>',
};
function tauxErreur(rg,pulls,top){
  // évitable / anormal : part des joueurs en erreur, en moyenne par pull ; hors tank : part des pulls avec incident
  // volume : dégâts encaissés par le raid comparés à la moyenne du top 10 (par minute)
  const avec=pulls.filter(p=>p.detail&&p.detail.parCapacite);
  if(!avec.length) return null;
  if(rg.regle==="volume"){
    const noms=[rg.capacite,...(rg.alias||[])], topM=noms.reduce((s,n)=>s+(top?.caps?.[n]?.totMin||0),0);
    const min=avec.reduce((s,p)=>s+p.detail.tempsCombat,0)/60, nM=valMeca(rg,avec)/(min||1);
    if(!(topM>0)) return {e:0,neutre:true,detail:"pas de référence du top 10"};
    const r=nM/topM;
    return {e:Math.max(0,Math.min(1,(r-1)/2)),detail:`${r>=1?"+":""}${fr(100*(r-1),0)} % par minute vs top 10`};
  }
  if(rg.regle==="hors_tank"){const n=avec.filter(p=>erreursPull(p.detail,rg).length).length;
    if(avec.length===1){const k=erreursPull(avec[0].detail,rg).length;return {e:k?1:0,detail:k?`${k} non-tank touché${k>1?"s":""}`:"seuls les tanks l'ont prise"};}
    return {e:n/avec.length,detail:`${n} pull${n>1?"s":""} sur ${avec.length} avec un non-tank touché`};}
  const parts=avec.map(p=>erreursPull(p.detail,rg).length/Math.max(1,p.detail.joueurs.length));
  const e=parts.reduce((s,x)=>s+x,0)/parts.length;
  return {e,detail:`${fr(100*e,0)} % des joueurs en erreur${avec.length>1?", en moyenne par pull":""}`};
}
function vueSurBoss(rg,tous){const n=[rg.capacite,...(rg.alias||[])];return tous.some(p=>p.detail&&p.detail.parCapacite&&n.some(x=>Object.keys(p.detail.parCapacite[x]||{}).length));}
function enteteQualite(guide,pulls,tous=pulls,top=null){
  const R=(guide&&guide.analyse)||[];
  const tuiles=R.map(rg=>{const t=tauxErreur(rg,pulls,top);if(!t)return "";
    if(!vueSurBoss(rg,tous)||t.neutre) return `<div class="qtuile neutre" title="Personne n'a été touché sur ce boss, ou la capacité porte un autre nom dans les logs."><div class="qicone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><path d="M8 12h8"/></svg></div><div class="qnom">${rg.capacite}</div><div class="qqual">—</div><div class="qdet">${t.neutre&&vueSurBoss(rg,tous)?t.detail:"aucun dégât relevé sur ce boss"}</div></div>`;const q=qualite(t.e);const ty=MECA.get(rg.capacite);
    const gl=GLYPHES[ty==="evitable_hors_tank"?"evitable":ty]||GLYPHES.defaut;
    return `<div class="qtuile" style="--q:${q.c}" onclick="document.getElementById('mc-${rg.capacite.replace(/\W+/g,'-')}')?.scrollIntoView({behavior:'smooth',block:'center'})" title="${rg.capacite} : ${t.detail} — ${q.nom} (${q.txt})">
      <div class="qicone">${SORTS[rg.capacite]?lienSort(rg.capacite,`<img src="${urlIcone(SORTS[rg.capacite].icone)}" alt="">`):`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${gl}</svg>`}</div>
      <div class="qnom">${rg.capacite}</div><div class="qqual">${q.nom}</div><div class="qdet">${t.detail}</div></div>`;}).filter(Boolean);
  if(!tuiles.length) return "";
  return `<section class="qentete"><div class="qtitre"><h3>Mécaniques ${pulls.length===1?"de ce pull":"du combat"}</h3>
    <span class="qleg">${QUALITES.slice().reverse().map(q=>`<span style="--q:${q.c}"><i></i>${q.nom}</span>`).join("")}</span></div>
    <div class="qgrille">${tuiles.join("")}</div></section>`;
}

function vuePull(r,b,p,g){
  const graph=`<section class="carte"><h3>Progression pull par pull</h3><div class="muted small">Pull ${p.num} en surbrillance · clique sur une autre barre pour changer de pull</div><div class="chart">${g}<div class="tip"></div></div></section>`;
  if(!p.detail) return {synthese:vide("Le détail de ce pull n'est pas disponible : ce rapport a été analysé avec une ancienne version. Ajoute-le de nouveau pour obtenir le détail."),guide:ficheCarte(b)};
  const D=p.detail,T=D.tempsCombat,ML=(D.mortsListe||[]).filter(m=>m.comptee),G=guideBoss(b.nom);
  const kp=(m,c)=>`class="kpi clic${etat.m===m?" on":""}" onclick="etat.m='${m}';etat.bo='joueurs';rendre()"`;
  return {
  n:{morts:ML.length},
  synthese:`
  <div class="pullhead"><span class="n">PULL ${p.num} / ${b.pulls.length}</span>${p.tags.map(x=>`<span class="tag${x!=="Reset"?" or":""}">${x}</span>`).join("")}</div>
  <div class="kpis six">
    <div class="kpi"><span>Résultat</span><b>${p.kill?"Kill ✓":fr(p.pv)+" %"}</b><small>${p.kill?"boss tombé":"PV restants du boss"}${!p.kill&&!b.tue&&p.pv!==b.best?" · meilleur : "+fr(b.best)+" %":""}</small></div>
    <div class="kpi"><span>Durée</span><b>${mmss(T)}</b><small>${D.joueurs.length} joueurs</small></div>
    <div class="kpi clic" onclick="etat.bo='morts';rendre()"><span>Morts</span><b>${D.morts}</b><div class="sous"><span>${p.kill?"kill : toutes les morts":`wipe : ${r.coupureWipe} premières morts`}</span></div></div>
    <div ${kp("degats")}><span>Dégâts infligés</span><b>${big(D.degats)}</b><div class="sous"><span><b>${big(D.degats/T)}</b> DPS raid</span></div></div>
    <div ${kp("soins")}><span>Soins prodigués</span><b>${big(D.soins)}</b><div class="sous"><span><b>${big(D.soins/T)}</b> HPS</span><span><b>${fr(100*D.surSoins/((D.soins+D.surSoins)||1),0)} %</b> sur-soins</span></div></div>
    <div ${kp("subis")}><span>Dégâts subis</span><b>${big(D.subis)}</b><div class="sous"><span><b>${big(D.subis/T)}</b> par seconde</span></div></div>
  </div>
`,
  mecas:G&&G.analyse?enteteQualite(G,[p],b.pulls,b.top)+(blocMecas(G,[p])||""):"",
  top:blocTop(b),
  joueurs:vueMesure(D,r.coupureWipe),
  morts:`<section class="carte"><h3>Chronologie des morts</h3><div class="muted small">${ML.length?`${ML.length} mort${ML.length>1?"s":""}${p.kill?"":` · coupure de wipe : ${r.coupureWipe} premières morts`}`:"Personne n'est mort pendant ce pull."}</div>
    ${ML.length?`<ol class="morts">${ML.map(m=>`<li><span class="t">${mmss(m.t)}</span><span class="lbl">${nom(m)}</span><span class="cap">${nomSort(m.capacite)} ${tagMeca(m.capacite)}</span></li>`).join("")}</ol>`:""}
  </section>`,
  guide:ficheCarte(b)};
}

function vueEnsemble(r,b,g,wipes,tot,kill,bestW){
  const ds=b.pulls.filter(p=>p.detail).map(p=>p.detail),G=guideBoss(b.nom);
  const avecMorts=b.pulls.filter(p=>p.detail&&(p.detail.mortsListe||[]).some(m=>m.comptee));
  const nbMorts=b.pulls.reduce((s,p)=>s+(p.detail?p.detail.morts:p.morts||0),0);
  return {
  n:{morts:nbMorts},
  synthese:`
  <div class="kpis">
    <div class="kpi"><span>Pulls</span><b>${b.pulls.length}</b><small>${wipes.length} wipe(s)</small></div>
    <div class="kpi"><span>Résultat</span><b>${kill?"Kill ✓":fr(b.best)+" %"}</b><small>${kill?"au pull n°"+kill.num:"meilleur pull"}</small></div>
    <div class="kpi"><span>PV moyen en fin de wipe</span><b>${wipes.length?fr(wipes.reduce((a,p)=>a+p.pv,0)/wipes.length)+" %":"—"}</b><small>${bestW!==null?"meilleur wipe : "+fr(bestW)+" %":"aucun wipe"}</small></div>
    <div class="kpi"><span>Temps de combat</span><b>${hmin(tot)}</b><small>pull le plus long : ${mmss(Math.max(...b.pulls.map(p=>p.d)))}</small></div>
  </div>
  <div class="muted small" style="margin:14px 0 8px">Clique sur un pull pour voir son détail.</div>
  <section class="pulls">${b.pulls.map((p,i)=>`<article class="pull clic" onclick="etat.p=${i};rendre();scrollTo({top:0,behavior:'smooth'})" style="--c:var(${p.kill?"--s-good":"--teal"})">
    <header><span class="n">PULL ${p.num}</span></header>
    <div class="pv">${p.kill?"Kill":fr(p.pv)+"<small> %</small>"}</div>
    <div class="meta">${mmss(p.d)}${p.morts!=null?` · ${p.morts} mort${p.morts>1?"s":""}`:""}${p.kill?" · boss tombé":b.tue?"":p.pv===b.best?" · meilleur pull":" · +"+fr(p.pv-b.best)+" pts vs meilleur"}</div>
    <div class="barre"><i style="width:${100-p.pv}%"></i></div>
    ${p.tags.length?`<div class="tags">${p.tags.map(x=>`<span class="tag${x!=="Reset"?" or":""}">${x}</span>`).join("")}</div>`:""}
  </article>`).join("")}</section>`,
  mecas:G&&G.analyse?enteteQualite(G,b.pulls,b.pulls,b.top)+(blocMecas(G,b.pulls)||""):"",
  top:blocTop(b),
  joueurs:ds.length?vueMesure(agreger(ds),r.coupureWipe):"",
  morts:avecMorts.length?`<div class="morts-grille">${avecMorts.map(p=>{const ML=p.detail.mortsListe.filter(m=>m.comptee);return `<section class="carte"><h3 class="clic" onclick="etat.p=${b.pulls.indexOf(p)};rendre()">Pull ${p.num} <span class="muted small">· ${p.kill?"kill":fr(p.pv)+" %"} · ${ML.length} mort${ML.length>1?"s":""}</span></h3>
    <ol class="morts">${ML.map(m=>`<li><span class="t">${mmss(m.t)}</span><span class="lbl">${nom(m)}</span><span class="cap">${nomSort(m.capacite)} ${tagMeca(m.capacite)}</span></li>`).join("")}</ol></section>`;}).join("")}</div>`:vide("Personne n'est mort sur ce boss."),
  guide:ficheCarte(b)};
}

function rendre(){
  if(!SOIREES.length){document.getElementById("vue").innerHTML='<div class="adefinir">Aucune soirée analysée pour l\'instant.</div>';return;}
  const s=SOIREES[etat.s], r=s.raids[etat.r];
  document.getElementById("soirees").innerHTML=SOIREES.map((x,i)=>`<button class="chip" style="cursor:pointer;${i===etat.s?'border-color:var(--gold);color:#f6dfa6':''}" onclick="etat.s=${i};etat.r=0;etat.b=-1;etat.p=null;etat.g=null;rendre()">${dateFr(x.date)}</button>`).join("");
  document.getElementById("raids").innerHTML=s.raids.map((x,i)=>`<button class="${i===etat.r?'on':''}" onclick="etat.r=${i};etat.b=-1;etat.p=null;etat.g=null;rendre()"><span class="dot" style="--c:var(--gold)"></span>${x.zone}</button>`).join("");
  document.getElementById("vues").innerHTML=VUES.map(([k,l])=>`<button class="${etat.v===k?'on':''}" onclick="etat.v='${k}';rendre()">${l}</button>`).join("");
  const v=document.getElementById("vue");
  if(etat.v==="recap"||etat.v==="boss") etat.v="raid";
  if(etat.b>=r.bosses.length) etat.b=-1;
  v.innerHTML=etat.v==="raid"?selecteur(r)+(etat.b<0?vueRecap(r,s):vueBoss(r,s)):etat.v==="guides"?vueGuides(r):`<div class="adefinir">Onglet « ${VUES.find(x=>x[0]===etat.v)[1]} » : contenu à définir.</div>`;
  const ch=v.querySelector(".chart");
  if(ch){const tip=ch.querySelector(".tip");ch.querySelectorAll(".hit").forEach(h=>{h.onmouseenter=()=>{tip.innerHTML=h.dataset.tip;tip.style.opacity=1};
    h.onmousemove=e=>{const bb=ch.getBoundingClientRect();tip.style.left=(e.clientX-bb.left)+"px";tip.style.top=(e.clientY-bb.top-10)+"px"};h.onmouseleave=()=>tip.style.opacity=0});}
}
majLangue();
const _rendre=rendre;rendre=function(){_rendre();try{window.$WowheadPower&&$WowheadPower.refreshLinks()}catch(e){}};
rendre();
let _rz;addEventListener('resize',()=>{clearTimeout(_rz);_rz=setTimeout(rendre,150)});
