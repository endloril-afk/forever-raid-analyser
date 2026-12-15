const SOIREES = window.SOIREES || [];
const CLASSES={DeathKnight:"#C41E3A",DemonHunter:"#A330C9",Druid:"#FF7C0A",Evoker:"#33937F",Hunter:"#AAD372",Mage:"#3FC7EB",Monk:"#00FF98",Paladin:"#F48CBA",Priest:"#FFFFFF",Rogue:"#FFF468",Shaman:"#0070DD",Warlock:"#8788EE",Warrior:"#C69B6D"};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fr=(x,d=x>99.5&&x<100?2:1)=>x.toLocaleString("fr-FR",{maximumFractionDigits:d});
const big=x=>x>=1e6?fr(x/1e6,2)+" M":x>=1e4?fr(x/1e3,0)+" k":x>=1e3?fr(x/1e3,1)+" k":String(Math.round(x));
const mmss=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const hmin=s=>s>=3600?Math.floor(s/3600)+" h "+String(Math.floor(s%3600/60)).padStart(2,"0"):Math.round(s/60)+" min";
const dateFr=d=>new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const nom=j=>`<span class="dot" style="--c:${CLASSES[j.classe]||"#9db7bd"}"></span><span>${j.nom}</span>`;
const CLOUS=`<span class="clou a"></span><span class="clou b"></span><span class="clou c"></span><span class="clou d"></span>`;

// Préparation des pulls (pas de note pour l'instant)
SOIREES.forEach(s=>s.raids.forEach(r=>r.bosses.forEach(b=>{
  b.tue=b.pulls.some(p=>p.kill); b.best=Math.min(...b.pulls.map(p=>p.pv)); let rec=100;
  b.pulls.forEach((p,i)=>{p.num=i+1; const reset=!p.kill&&p.pv>99;
    p.tags=[]; if(p.kill)p.tags.push("Kill"); if(reset)p.tags.push("Reset"); if(i>0&&!p.kill&&p.pv<rec)p.tags.push("Record");
    rec=Math.min(rec,p.pv);});
})));

const etat={s:SOIREES.length-1,r:0,v:"recap",b:0,tri:"degats",m:"degats"};
const VUES=[["recap","Récapitulatif"],["boss","Boss"]];

function barres(items,val,lbl,extra=()=>""){
  const max=Math.max(1,...items.map(val));
  return `<div class="bars">${items.map(x=>`<div class="bar"><span class="lbl">${lbl(x)}</span><span class="trk"><span class="fill" style="width:${val(x)/max*100}%"></span></span><span class="val">${big(val(x))}${extra(x)}</span></div>`).join("")}</div>`;
}


const MESURES=[["degats","Dégâts infligés"],["soins","Soins"],["subis","Dégâts subis"],["morts","Morts"]];
function vueMesure(r){
  const R=r.recap,T=R.tempsCombat,J=R.joueurs,m=etat.m;
  const parSec=m==="degats"||m==="soins";
  const liste=[...J].filter(j=>j[m]>0).sort((a,b)=>b[m]-a[m]);
  const total=J.reduce((s,j)=>s+j[m],0)||1;
  const max=Math.max(1,...liste.map(j=>j[m]));
  const fmt=v=>m==="morts"?String(v):big(v);
  const titres={degats:"Dégâts infligés par joueur",soins:"Soins effectifs par joueur",subis:"Dégâts encaissés par joueur",morts:"Morts par joueur"};
  const sous={degats:"Total sur les combats de boss · DPS moyen · part du raid",soins:"Total sur les combats de boss · HPS moyen · part du raid",subis:"Total encaissé · part du raid",morts:`Wipes : ${r.coupureWipe||"toutes les"} premières morts comptées · kills : toutes`};
  const lignes=liste.map(j=>`<div class="bar mes"><span class="lbl">${nom(j)}<span class="role">${j.role}</span></span>
      <span class="trk"><span class="fill" style="width:${j[m]/max*100}%"></span></span>
      <span class="val">${fmt(j[m])}</span><span class="val2 ps">${parSec?big(j[m]/T)+"/s":""}</span><span class="val2 pc">${fr(100*j[m]/total,1)} %</span></div>`).join("")||`<p class="muted small">Rien à afficher.</p>`;
  // panneau de contexte selon la mesure
  let ctx="";
  if(m==="degats"){
    const roles=["DPS","Tank","Soins"].map(ro=>({nom:ro,total:J.filter(j=>j.role===ro).reduce((s,j)=>s+j.degats,0)}));
    ctx=`<h3>Répartition par rôle</h3><div class="muted small">Part des dégâts infligés</div>${barres(roles,x=>x.total,x=>`<span>${x.nom}</span>`,x=>` <span class="src">${fr(100*x.total/total,0)} %</span>`)}`;
  } else if(m==="soins"){
    const h=J.filter(j=>j.soins>0&&j.role==="Soins").sort((a,b)=>b.soins-a.soins);
    ctx=`<h3>Sur-soins des soigneurs</h3><div class="muted small">Part des soins perdus en sur-soins (${fr(100*R.surSoins/(R.soins+R.surSoins),0)} % pour le raid)</div>
      <div class="bars">${h.map(j=>{const p=100*j.surSoins/((j.soins+j.surSoins)||1);return `<div class="bar"><span class="lbl">${nom(j)}</span><span class="trk"><span class="fill" style="width:${p}%;background:var(--bronze)"></span></span><span class="val">${fr(p,0)} %</span></div>`}).join("")}</div>`;
  } else if(m==="subis"){
    ctx=`<h3>D'où viennent les dégâts</h3><div class="muted small">Les 10 capacités qui ont fait le plus mal</div>${barres(R.capacites,c=>c.total,c=>`<span>${c.nom}</span>${c.source?` <span class="src">· ${c.source}</span>`:""}`)}`;
  } else {
    ctx=`<h3>Coups fatals</h3><div class="muted small">Capacités qui ont achevé les joueurs</div>${barres(R.coupsFatals,c=>c.n,c=>`<span>${c.nom}</span>`,()=>"")}`;
  }
  return `<section class="carte">
    <div class="mesures">${MESURES.map(([k,l])=>`<button class="${k===m?"on":""}" onclick="etat.m='${k}';rendre()">${l}</button>`).join("")}</div>
    <div class="grille2" style="margin-top:14px">
      <div><h3>${titres[m]}</h3><div class="muted small">${sous[m]}</div><div class="bars">${lignes}</div></div>
      <div class="ctx">${ctx}</div>
    </div></section>`;
}

function vueRecap(r,s){
  const R=r.recap, T=R.tempsCombat, pulls=r.bosses.reduce((a,b)=>a+b.pulls.length,0), kills=r.bosses.filter(b=>b.tue).length;
  const J=R.joueurs, tanks=J.filter(j=>j.role==="Tank"), heals=J.filter(j=>j.role==="Soins"), dps=J.filter(j=>j.role==="DPS");
  const tri=etat.tri, cols=[["nom","Joueur"],["role","Rôle"],["degats","Dégâts"],["dps","DPS"],["soins","Soins"],["hps","HPS"],["subis","Dégâts subis"],["morts","Morts"]];
  const val=(j,k)=>k==="dps"?j.degats/T:k==="hps"?j.soins/T:j[k];
  const lignes=[...J].sort((a,b)=>typeof val(a,tri)==="string"?String(val(a,tri)).localeCompare(val(b,tri)):val(b,tri)-val(a,tri));
  return `
  <section class="banniere">${CLOUS}
    <h2>${r.zone} <span class="diff"><i></i>${r.diff.toUpperCase()}</span></h2>
    <div class="muted" style="position:relative;margin-top:4px">${dateFr(s.date)} · ${J.length} joueurs · ${pulls} pulls sur ${r.bosses.length} boss</div>
    <div class="art">Emplacement de l'illustration du raid<br>(image officielle Blizzard, non modifiée)</div>
    <div class="bossrow">${r.bosses.map(b=>`<span class="chip" style="${b.tue?"border-color:var(--s-good)":""}"><span class="dot" style="--c:var(${b.tue?"--s-good":"--s-warn"})"></span>${b.nom} · ${b.tue?"tué":fr(b.best)+" %"} <span class="muted">(${b.pulls.length})</span></span>`).join("")}</div>
  </section>

  <div class="kpis six">
    <div class="kpi"><span>Temps de combat (boss)</span><b>${hmin(T)}</b><small>${pulls} pulls · ${kills} boss tué${kills>1?"s":""}</small></div>
    <div class="kpi clic${etat.m==="degats"?" on":""}" onclick="etat.m='degats';rendre()"><span>Dégâts infligés</span><b>${big(R.degats)}</b><div class="sous"><span><b>${big(R.degats/T)}</b> DPS raid</span></div></div>
    <div class="kpi clic${etat.m==="soins"?" on":""}" onclick="etat.m='soins';rendre()"><span>Soins prodigués</span><b>${big(R.soins)}</b><div class="sous"><span><b>${big(R.soins/T)}</b> HPS raid</span><span><b>${fr(100*R.surSoins/(R.soins+R.surSoins),0)} %</b> de sur-soins</span></div></div>
    <div class="kpi clic${etat.m==="subis"?" on":""}" onclick="etat.m='subis';rendre()"><span>Dégâts subis</span><b>${big(R.subis)}</b><div class="sous"><span><b>${big(R.subis/T)}</b> par seconde</span></div></div>
    <div class="kpi clic${etat.m==="morts"?" on":""}" onclick="etat.m='morts';rendre()"><span>Morts</span><b>${R.morts}</b><div class="sous"><span><b>${fr(R.morts/pulls,1)}</b> par pull</span>${r.coupureWipe?`<span>wipe : ${r.coupureWipe} premières morts</span>`:""}</div></div>
    <div class="kpi"><span>Composition</span><b>${tanks.length} · ${heals.length} · ${dps.length}</b><small>tanks · soigneurs · DPS</small></div>
  </div>

  <section class="carte compo">
    ${[["Tanks",tanks],["Soigneurs",heals],["DPS",dps]].map(([t,l])=>`<div><h4>${t} (${l.length})</h4><div class="liste">${l.map(j=>`<span class="chip">${nom(j)}</span>`).join("")}</div></div>`).join("")}
  </section>

  ${vueMesure(r)}

  <section class="carte"><h3>Tableau complet</h3><div class="muted small">Tous les combats de boss de la soirée · clique sur une colonne pour trier</div>
    <div class="tw"><table><thead><tr>${cols.map(([k,l])=>`<th class="${k==="nom"||k==="role"?"":"n"}" onclick="etat.tri='${k}';rendre()">${l}${tri===k?" ▾":""}</th>`).join("")}</tr></thead>
    <tbody>${lignes.map(j=>`<tr><td><span class="lbl" style="display:inline-flex;gap:8px;align-items:center">${nom(j)}</span></td><td><span class="role">${j.role}</span></td>
      <td class="n">${big(j.degats)}</td><td class="n">${big(j.degats/T)}</td><td class="n">${big(j.soins)}</td><td class="n">${big(j.soins/T)}</td><td class="n">${big(j.subis)}</td><td class="n">${j.morts}</td></tr>`).join("")}</tbody></table></div>
  </section>`;
}

function vueBoss(r,s){
  const b=r.bosses[etat.b];
  const wipes=b.pulls.filter(p=>!p.kill), tot=b.pulls.reduce((a,p)=>a+p.d,0), kill=b.pulls.find(p=>p.kill);
  const bestW=wipes.length?Math.min(...wipes.map(p=>p.pv)):null;
  const W=1080,H=230,L=40,Rr=10,T=18,Bm=28,iw=W-L-Rr,ih=H-T-Bm,n=b.pulls.length,slot=iw/Math.max(n,8),bw=Math.min(40,slot-6);
  const y=v=>T+ih-v/100*ih; let g=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Progression pull par pull">`;
  [0,25,50,75,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#1b4757':'#275d70'}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" fill="#9db7bd" font-size="11">${v}%</text>`});
  if(!b.tue) g+=`<line x1="${L}" x2="${W-Rr}" y1="${y(100-b.best)}" y2="${y(100-b.best)}" stroke="#d9b25f" stroke-dasharray="4 4" opacity=".8"/><text x="${W-Rr}" y="${y(100-b.best)-6}" text-anchor="end" fill="#d9b25f" font-size="11">meilleur : ${fr(b.best)} % restants</text>`;
  b.pulls.forEach((p,i)=>{const v=100-p.pv,x=L+i*slot+(slot-bw)/2,t=y(v),h=T+ih-t,rr=Math.min(4,h);
    g+=`<path d="M${x},${T+ih}V${t+rr}Q${x},${t} ${x+rr},${t}H${x+bw-rr}Q${x+bw},${t} ${x+bw},${t+rr}V${T+ih}Z" fill="${p.kill?css("--s-good"):css("--teal")}"/>`;
    if(p.kill) g+=`<text x="${x+bw/2}" y="${t-5}" text-anchor="middle" fill="#f6dfa6" font-size="10" font-weight="700">KILL</text>`;
    g+=`<text x="${x+bw/2}" y="${H-9}" text-anchor="middle" fill="#9db7bd" font-size="11">${p.num}</text>`;
    g+=`<rect class="hit" x="${L+i*slot}" y="${T}" width="${slot}" height="${ih}" fill="transparent" data-tip="<b>Pull ${p.num}</b><br>${p.kill?"Kill":fr(p.pv)+" % restants"} · ${mmss(p.d)}"/>`});
  g+="</svg>";
  return `
  <div class="filtres">${r.bosses.map((x,i)=>`<button class="${i===etat.b?'on':''}" onclick="etat.b=${i};rendre()"><span class="dot" style="--c:var(${x.tue?'--s-good':'--s-warn'})"></span>${x.nom}</button>`).join("")}</div>
  <section class="banniere">${CLOUS}
    <h2>${b.nom} <span class="diff"><i></i>${b.difficulte.toUpperCase()}</span>${b.tue?`<span class="chip" style="border-color:var(--s-good);font-family:var(--f-txt)"><span class="dot" style="--c:var(--s-good)"></span>Tué</span>`:""}</h2>
    <div class="muted" style="position:relative;margin-top:4px">${r.zone} · ${dateFr(s.date)}</div>
    <div class="art">Emplacement de l'illustration du boss<br>(image officielle via l'API Blizzard, non modifiée)</div>
    <div class="controles"><b style="font-size:14px">Pulls :</b>
      <select><option>Tous les pulls (${b.pulls.length})</option>${b.pulls.map(p=>`<option>Pull ${p.num} · ${p.kill?"kill":fr(p.pv)+" %"}</option>`).join("")}</select>
      <button class="btn">Meilleur pull</button></div>
  </section>
  <div class="kpis">
    <div class="kpi"><span>Pulls</span><b>${b.pulls.length}</b><small>${wipes.length} wipe(s)</small></div>
    <div class="kpi"><span>Résultat</span><b>${kill?"Kill ✓":fr(b.best)+" %"}</b><small>${kill?"au pull n°"+kill.num:"meilleur pull"}</small></div>
    <div class="kpi"><span>PV moyen en fin de wipe</span><b>${wipes.length?fr(wipes.reduce((a,p)=>a+p.pv,0)/wipes.length)+" %":"—"}</b><small>${bestW!==null?"meilleur wipe : "+fr(bestW)+" %":"aucun wipe"}</small></div>
    <div class="kpi"><span>Temps de combat</span><b>${hmin(tot)}</b><small>pull le plus long : ${mmss(Math.max(...b.pulls.map(p=>p.d)))}</small></div>
  </div>
  <section class="carte"><h3>Progression pull par pull</h3><div class="muted small">Hauteur = part des PV du boss retirée · en vert : le kill</div>
    <div class="chart">${g}<div class="tip"></div></div>
</section>
  <div class="adefinir">Détail du combat (morts, mécaniques, joueurs…) : prochaine étape, à définir ensemble.</div>
  <section class="pulls">${b.pulls.map(p=>`<article class="pull" style="--c:var(${p.kill?"--s-good":"--teal"})">
    <header><span class="n">PULL ${p.num}</span></header>
    <div class="pv">${p.kill?"Kill":fr(p.pv)+"<small> %</small>"}</div>
    <div class="meta">${mmss(p.d)}${p.morts!=null?` · ${p.morts} mort${p.morts>1?"s":""}`:""}${p.kill?" · boss tombé":b.tue?"":p.pv===b.best?" · meilleur pull":" · +"+fr(p.pv-b.best)+" pts vs meilleur"}</div>
    <div class="barre"><i style="width:${100-p.pv}%"></i></div>
    ${p.tags.length?`<div class="tags">${p.tags.map(x=>`<span class="tag${x!=="Reset"?" or":""}">${x}</span>`).join("")}</div>`:""}
  </article>`).join("")}</section>`;
}

function rendre(){
  if(!SOIREES.length){document.getElementById("vue").innerHTML='<div class="adefinir">Aucune soirée analysée pour l\'instant.</div>';return;}
  const s=SOIREES[etat.s], r=s.raids[etat.r];
  document.getElementById("soirees").innerHTML=SOIREES.map((x,i)=>`<button class="chip" style="cursor:pointer;${i===etat.s?'border-color:var(--gold);color:#f6dfa6':''}" onclick="etat.s=${i};etat.r=0;etat.b=0;rendre()">${dateFr(x.date)}</button>`).join("");
  document.getElementById("raids").innerHTML=s.raids.map((x,i)=>`<button class="${i===etat.r?'on':''}" onclick="etat.r=${i};etat.b=0;rendre()"><span class="dot" style="--c:var(--gold)"></span>${x.zone}</button>`).join("");
  document.getElementById("vues").innerHTML=VUES.map(([k,l])=>`<button class="${etat.v===k?'on':''}" onclick="etat.v='${k}';rendre()">${l}</button>`).join("");
  const v=document.getElementById("vue");
  v.innerHTML=etat.v==="recap"?vueRecap(r,s):etat.v==="boss"?vueBoss(r,s):`<div class="adefinir">Onglet « ${VUES.find(x=>x[0]===etat.v)[1]} » : contenu à définir.</div>`;
  const ch=v.querySelector(".chart");
  if(ch){const tip=ch.querySelector(".tip");ch.querySelectorAll(".hit").forEach(h=>{h.onmouseenter=()=>{tip.innerHTML=h.dataset.tip;tip.style.opacity=1};
    h.onmousemove=e=>{const bb=ch.getBoundingClientRect();tip.style.left=(e.clientX-bb.left)+"px";tip.style.top=(e.clientY-bb.top-10)+"px"};h.onmouseleave=()=>tip.style.opacity=0});}
}
rendre();
