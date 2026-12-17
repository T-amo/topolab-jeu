/* Mode démonstration de TopoLab : le bouton « Avancer » joue la mission suivante tout seul.
   Le jeu public n'a pas besoin de ce fichier : sans lui, rien ne change pour les joueurs.
   Pour l'activer : ouvrir le jeu avec #demo, ou toucher cinq fois la ligne « version » dans Entreprise. */
window.TopoDemo=J=>{const{$,A,ALL,LV,Son,attaque,arret,apply,bulle,close,conf,deliver,dlg,draw,fill,link,montre,nextM,open,prochaine,ptB,ptD,render,sheet}=J,wait=J.att0,T={marche:0};
try{localStorage.setItem('topolab-demo','1')}catch(e){}
const css=document.createElement('style');css.textContent='#av{position:fixed;left:12px;top:calc(124px + env(safe-area-inset-top,0px));z-index:13;background:#14264a;color:#fff;border:2px dashed #ffcb55;border-radius:24px;padding:8px 16px 8px 12px;display:flex;gap:8px;align-items:center;box-shadow:0 4px 14px #0a122655}#av.on{background:var(--hot);color:#1d0d02;border-style:solid}@media(orientation:landscape) and (max-height:500px){#av{top:60px}}';document.head.append(css);
const bouton=T.bouton=()=>{let b=$('av');if(!b){b=document.createElement('button');b.id='av';b.dataset.a='avancer';document.body.append(b)}b.className=T.marche?'on':'';const t=T.marche?'Stop':'Avancer';if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=`<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">${T.marche?'<path d="M4 4h12v12H4z"/>':'<path d="M2 4l8 6-8 6zM10 4l8 6-8 6z"/>'}</svg>${t}`}};
T.quitte=()=>{T.marche=0;arret();try{localStorage.setItem('topolab-demo','0')}catch(e){}const b=$('av');b&&b.remove();css.remove()};
const att=async(f,max=15000)=>{const t0=performance.now();while(T.marche&&performance.now()-t0<max){const v=f();if(v)return v;await wait(80)}return null};
async function faire(e){const go=async(...a)=>{await montre(...a)};bulle();J.lien=null;J.sel=null;
 if(e.t==='pose'){await go([ptD('_slot')]);if(!T.marche)return;A.shop();await wait(450);const b=sheet.querySelector(`[data-a="buy:${e.k}"]`);b&&(b.classList.add('guide'),b.scrollIntoView({block:'center'}));await wait(650);if(T.marche)A.buy(e.k);await wait(700)}
 else if(e.t==='rendre'){A.sell();await wait(400)}
 else if(e.t==='cable'){J.mode='cable';draw();await go([ptD(e.a),ptD(e.b)],1);if(T.marche)link(e.a,e.b);await wait(260)}
 else if(e.t==='coupe'){J.mode='cable';J.lien=e.l;draw();await go([ptD(e.l)]);if(T.marche)A.coupe(e.l);await wait(260)}
 else if(e.t==='regle'){J.mode='conf';draw();await go([ptD(e.d)]);if(!T.marche)return;conf(e.d);await wait(420);for(const k in e.v){const L=k==='pool'?[['on',e.v.pool.on],['a',e.v.pool.a],['b',e.v.pool.b]]:[[k,e.v[k]]];for(const[f,v]of L){const i=$('f_'+f);if(!i)continue;const l=i.closest('label')||i;l.classList.add('guide');l.scrollIntoView({block:'center'});await wait(260);if(i.type==='checkbox'){if(i.checked!==!!v)i.click()}else i.value=v;Son.play('outil');await wait(420);l.classList.remove('guide')}}if(T.marche)apply(e.d);await wait(350)}
 else if(e.t==='livre'){J.mode=null;draw();await go([ptB('[data-a="deliver"]')]);if(!T.marche)return;const c=J.S.cur;deliver();await att(()=>J.S.cur!==c||$('pir')||$('msg')?.className==='bad',40000);if($('msg')?.className==='bad'&&J.S.cur===c)T.marche=0}}
const avancer=T.avancer=async()=>{if(T.marche){T.marche=0;arret();return bouton()}T.marche=1;window.__auto=1;bouton();let fait=0;
 try{for(let i=0;i<120&&T.marche;i++){
  if($('pir')){const b=$('pir').querySelector('.pn');if(b){await wait(1500);if(!$('pir'))continue;const t=$('pir').querySelector('.pn');t&&t.click();await wait(120);const p=$('pir')?.querySelector('.pn');p&&p.click();await wait(250)}else{const p=$('pir'),q=[...p.querySelectorAll('[data-r]')].find(b=>b.juste),g=p.querySelector('.pm:not([hidden]) .go');await wait(q?900:g?1100:300);if(T.marche&&q&&q.isConnected)q.click();else if(T.marche&&g&&g.isConnected&&!q)g.click()}continue}
  if(dlg.open){const q=sheet.querySelector('.ans button');if(q){await wait(1100);const id=q.dataset.a.split(':')[1].split('-')[0],m=ALL.find(x=>x.id===id);if(T.marche&&sheet.querySelector('.ans'))A.quiz(id+'-'+m.q[2]);await att(()=>!sheet.querySelector('.ans'));await wait(1300)}else await wait(1200);if(T.marche)close();await wait(500);continue}
  if(document.querySelector('.evo')){if(fait){await wait(400);break}A.evosuite();await wait(700);continue}
  if(J.S.evo&&J.S.evo.length&&!J.S.cur){await wait(300);if(!document.querySelector('.evo')&&!dlg.open){J.S.tab='boite';render()}continue}
  if(J.S.cur){const t=J.S.cur.k;await faire(prochaine());if(!J.S.cur&&t==='m')fait=1;continue}
  if(fait&&!(J.S.evo&&J.S.evo.length)){await wait(500);if(!dlg.open&&!$('pir')&&!document.querySelector('.evo'))break;continue}
  if(J.S.tab!=='ville'){A.tab('ville');await wait(1300);continue}
  const h=attaque();if(h){if(!(J.S.vu||{})[h.id]){await att(()=>$('pir'),4000);continue}await montre([ptB('[data-a^="riposte:"]')]);if(!T.marche)break;A.riposte(h.id);await wait(1300);close();if(h.jeu){A.jeu(h.id);await wait(600);fait=1}else A.play(h.id);await att(()=>h.jeu?$('pir'):J.S.cur,6000);await wait(1500);continue}
  const m=nextM();if(!m){if(!J.S.tickets.length)fill();open('<h2>Tout est terminé</h2><p>Toutes les missions sont livrées. Tu peux repartir de zéro dans Entreprise, Options.</p><button class="go" data-a="close">Fermer</button>');break}
  if(m.site.lvl>J.S.lvl){if(J.S.cash>=LV[J.S.lvl+1].c){await montre([ptB('#view [data-a="up"]')]);if(!T.marche)break;fait=1;await A.up();await wait(600);continue}fill();const t=J.S.tickets[0];A.fix(t.id);await att(()=>J.S.cur,6000);await wait(1500);continue}
  await montre([ptB('#view [data-a^="brief:"]')]);if(!T.marche)break;A.brief(m.id);await wait(1500);if(!T.marche)break;close();A.play(m.id);await att(()=>J.S.cur,8000);await wait(1700)}}
 finally{T.marche=0;window.__auto=0;arret();bouton()}}
return T};
