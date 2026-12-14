/* CatapulZ AI · site.js · V2 — comportements du prototype V1.7 déclinés sur tout le site.
   Aucun texte n'est injecté par JS : tout le contenu est dans le HTML (SEO / GEO). */
(function(){
'use strict';
const d=document, root=d.documentElement; root.classList.remove('no-js');
const $=(s,c=d)=>c.querySelector(s), $$=(s,c=d)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAP=/[?&]cap/.test(location.search);if(CAP)root.classList.add('cap');
const desk=()=>innerWidth>1000&&!CAP, vh=()=>innerHeight;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');

/* ---------- En-tête ---------- */
const nav=$('#nav');
$$('.menu>li>button').forEach(b=>{
  const li=b.parentElement;
  b.addEventListener('click',e=>{e.stopPropagation();const o=!li.classList.contains('open');$$('.menu>li.open').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
  li.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){li.classList.add('open');b.setAttribute('aria-expanded','true')}});
  let tmo;li.addEventListener('mouseenter',()=>clearTimeout(tmo));li.addEventListener('mouseleave',()=>{tmo=setTimeout(()=>{li.classList.remove('open');b.setAttribute('aria-expanded','false')},280)});
});
d.addEventListener('click',e=>{if(!e.target.closest('.menu')){$$('.menu>li.open').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')})}if(!e.target.closest('.lang'))$$('.lang.open').forEach(x=>x.classList.remove('open'))});
d.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.menu>li.open').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false');$('button',x).focus()});$$('.lang.open').forEach(x=>x.classList.remove('open'));closePanel();closeChat();closeCk2();closeDrawer()}});
$$('.lang>button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',b.parentElement.classList.contains('open'))}));
const burger=$('#burger'),drawer=$('#drawer');
function closeDrawer(){if(drawer&&drawer.classList.contains('open')){drawer.classList.remove('open');burger.setAttribute('aria-expanded','false');d.body.style.overflow=''}}
if(burger)burger.addEventListener('click',()=>{const o=!drawer.classList.contains('open');drawer.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''});

/* ---------- Révélations à l'encre ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.fd,.schema,.ink-wrap').forEach(e=>io.observe(e));
$$('.ink-ico').forEach(s=>$$('path,circle,line,rect',s).forEach(p=>{try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}}));
$$('.schema .dr').forEach(p=>{try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}});

/* ---------- Ligne tournante (4 s, pause au survol et au focus) ---------- */
const rot=$('.rot');
if(rot){const it=$$('.ri',rot).length?$$('.ri',rot):$$('span',rot);let i=0,paused=false;it[0].classList.add('on');
  if(!reduce&&it.length>1){rot.addEventListener('mouseenter',()=>paused=true);rot.addEventListener('mouseleave',()=>paused=false);rot.addEventListener('focusin',()=>paused=true);rot.addEventListener('focusout',()=>paused=false);
  setInterval(()=>{if(paused||d.hidden)return;it[i].classList.remove('on');i=(i+1)%it.length;it[i].classList.add('on')},rot.classList.contains('big')?3000:4000)}}

/* ---------- Méthode : la catapulte vise, arme, lance ---------- */
const P=$('.principle');let principle=()=>{};
if(P){
 const phases=$$('.phase',P),dots=$$('.dots span',P),bigk=$('#bigk');
 const g=id=>$('#'+id,P);const proj=g('proj'),trail=g('trail'),ens=g('ens'),sun=g('sun'),glow=g('sunGlow'),armL=g('armL'),cw=g('cw'),aim=g('aim'),ret=g('reticle');
 const TL=trail.getTotalLength(),EL=2*Math.PI*130*.92;trail.style.strokeDasharray=TL;ens.style.strokeDasharray=`${EL} ${2*Math.PI*130}`;
 const TH=P.dataset.th?P.dataset.th.split(',').map(Number):null,K=phases.map((e,i)=>e.dataset.k||['狙','溜','放'][i]),NP=phases.length,PX=230,PY=330,LA=210,LC=80;
 const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 function setArm(deg){const r=deg*Math.PI/180,tx=PX+LA*Math.cos(r),ty=PY+LA*Math.sin(r);armL.setAttribute('x1',PX-LC*Math.cos(r));armL.setAttribute('y1',PY-LC*Math.sin(r));armL.setAttribute('x2',tx);armL.setAttribute('y2',ty);cw.setAttribute('x',PX-LC*Math.cos(r)-20);cw.setAttribute('y',PY-LC*Math.sin(r)-10);return[tx,ty]}
 function draw(p){const ph=TH?TH.filter(t=>p>=t).length:NP===3?(p<.3?0:p<.62?1:2):Math.min(NP-1,Math.floor(p*NP*.999));phases.forEach((e,i)=>e.classList.toggle('on',i===ph));dots.forEach((e,i)=>e.classList.toggle('on',i<=ph));if(bigk&&bigk.textContent!==K[ph])bigk.textContent=K[ph];
  const av=ease(cl(p/.26));aim.setAttribute('opacity',ph===0?av*.9:Math.max(0,.9-(p-.3)*6));ret.setAttribute('opacity',p<.86?av:0);
  let deg=100;if(p>=.3&&p<.62)deg=100+ease(cl((p-.3)/.28))*65;if(p>=.62)deg=165-ease(cl((p-.62)/.06))*215;const tip=setArm(deg);
  const fp=ease(cl((p-.66)/.22));if(p<.66){proj.setAttribute('cx',tip[0]);proj.setAttribute('cy',tip[1]);trail.style.strokeDashoffset=TL}else{const pt=trail.getPointAtLength(fp*TL);proj.setAttribute('cx',pt.x);proj.setAttribute('cy',pt.y);trail.style.strokeDashoffset=TL*(1-fp)}
  const z=cl((p-.86)/.12);ens.style.strokeDashoffset=EL*(1-ease(z));sun.setAttribute('cy',600-ease(cl((p-.6)/.3))*90);glow.setAttribute('opacity',ease(cl((p-.6)/.3)));proj.setAttribute('r',p>.86?13-6*z:13)}
 principle=function(){if(!desk()||reduce){phases.forEach(e=>e.classList.add('on'));draw(1);return}const r=P.getBoundingClientRect();const p=cl(-r.top/(r.height-vh()));draw(p);const h=$('.ui',P);if(h)h.style.opacity=p<.92?1:0};
 const sk=$('.skipbtn',P);if(sk)sk.addEventListener('click',()=>{const n=P.nextElementSibling;n&&n.scrollIntoView({behavior:reduce?'auto':'smooth'});n&&n.querySelector('h2,a,button')&&n.querySelector('h2,a,button').focus({preventScroll:true})});
}

/* ---------- Carrousel des réalisations (épinglé sur ordinateur, swipe sur mobile) ---------- */
const CSS=$$('.cases');const CF=[],CZ=[];
CSS.forEach(CS=>{const TR=$('.track',CS),cards=[...TR.children].filter(x=>x.classList.contains('ccard')),bar=$('.bar i',CS),idx=$('.cidx',CS);
 CZ.push(()=>{if(desk()&&!reduce){const extra=Math.max(0,TR.scrollWidth-innerWidth);CS.style.height=(vh()+extra*1.1)+'px'}else{CS.style.height='auto';TR.style.transform=''}});
 const f=()=>{if(!desk()||reduce){if(idx){const sl=TR.scrollLeft,w=cards[0]?cards[0].offsetWidth+26:1;idx.textContent=String(Math.min(cards.length,Math.round(sl/w)+1)).padStart(2,'0')}return}
  const r=CS.getBoundingClientRect();if(r.bottom<-50||r.top>vh()+50)return;const pr=Math.max(0,Math.min(1,-r.top/(r.height-vh())/.9)),extra=Math.max(0,TR.scrollWidth-innerWidth+60);
  TR.style.transform=`translate3d(${-pr*extra}px,0,0)`;if(bar)bar.style.width=(pr*100)+'%';if(idx)idx.textContent=String(Math.min(cards.length,Math.round(pr*(cards.length-1))+1)).padStart(2,'0');const h=$('.hint',CS);if(h)h.style.opacity=pr<.95?1:0};
 CF.push(f);TR.addEventListener('scroll',f,{passive:true});
 const sk=$('.skipbtn',CS);if(sk)sk.addEventListener('click',()=>{const n=CS.nextElementSibling;n&&n.scrollIntoView({behavior:reduce?'auto':'smooth'})});});
let cases=()=>CF.forEach(f=>f()),sizeCases=()=>CZ.forEach(f=>f());

/* ---------- Parallaxe ---------- */
const layers=$$('[data-par]'),cue=$('.cue');
function para(){const y=scrollY,mob=innerWidth<=620;
 if(y<vh()*1.3)layers.forEach(l=>{let f=parseFloat(l.dataset.par);if(mob&&l.dataset.mob)f=parseFloat(l.dataset.mob);l.style.transform=`translate3d(0,${y*f}px,0)`});
 if(cue)cue.style.opacity=y>80?0:1;
 $$('[data-rel]').forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh())return;e.style.transform=`translate3d(0,${(r.top)*-parseFloat(e.dataset.rel)}px,0)`});
 $$('img[data-in]').forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh())return;im.style.transform=`translate3d(0,${(r.top-vh()/2)*-.1}px,0)`});
 $$('[data-par2]').forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translate3d(0,${(r.top+r.height/2-vh()/2)*parseFloat(e.dataset.par2)}px,0)`});
 $$('.bigk-par').forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translate3d(0,${(r.top+r.height/2-vh()/2)*.2}px,0)`});
}
const secs=$$('[data-spy]');
function navstate(){if(nav&&!nav.classList.contains('static'))nav.classList.toggle('solid',scrollY>40)}

/* ---------- Pour qui : profils pilotés par le défilement ---------- */
const PS=$('.personas');let personas=()=>{},sizePers=()=>{};
if(PS){const items=$$('.pi',PS),n=items.length,list=$('.plist',PS),cap=document.documentElement.classList.contains('cap');
 sizePers=()=>{if(reduce||cap){PS.style.height='auto';PS.classList.add('flat');return}PS.classList.remove('flat');PS.style.height=(vh()*(1+n*.55))+'px'};
 let last=-1;
 personas=()=>{if(reduce||cap)return;const r=PS.getBoundingClientRect();if(r.bottom<0||r.top>vh())return;const p=Math.max(0,Math.min(.9999,-r.top/Math.max(1,r.height-vh())));const i=Math.floor(p*n);
  if(i===last)return;last=i;items.forEach((e,k)=>{e.classList.toggle('on',k===i);e.classList.toggle('past',k<i)});
  const box=list.parentElement.querySelector('.pview')||list;const vhgt=list.parentElement.clientHeight;const it=items[i];list.style.transform=`translate3d(0,${-(it.offsetTop)+(vhgt-it.offsetHeight)/2}px,0)`};
 items[0].classList.add('on');}

let tick=false;function loop(){personas();principle();cases();navstate();if(!reduce)para();tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(loop)}},{passive:true});
addEventListener('resize',()=>{sizeCases();sizePers();loop();footAcc()});addEventListener('load',()=>{sizeCases();sizePers();loop()});sizeCases();sizePers();loop();

/* ---------- Pied de page : accordéons sur mobile (Contact ouvert) ---------- */
function footAcc(){$$('.foot details').forEach(x=>{if(innerWidth>1000)x.open=true;else if(!x.dataset.touched)x.open=x.classList.contains('keep')})}
$$('.foot details summary').forEach(s=>s.addEventListener('click',()=>s.parentElement.dataset.touched=1));footAcc();

/* ---------- Cookies (niveau 1, niveau 2, services tiers) ---------- */
const ck=$('#ck'),ck2=$('#ck2');
function getCk(){try{return JSON.parse(store.get('cz_consent')||'null')}catch(e){return null}}
function setCk(v){store.set('cz_consent',JSON.stringify(Object.assign({t:Date.now()},v)));applyConsent();if(ck)ck.hidden=true;d.body.classList.remove('ck-open')}
function applyConsent(){const c=getCk()||{};$$('[data-consent]').forEach(w=>{const on=!!c[w.dataset.consent];$('.consent',w)&&$('.consent',w).classList.toggle('hidden',on);$('.consented',w)&&$('.consented',w).classList.toggle('hidden',!on)})}
function openCk2(){if(!ck2)return;const c=getCk()||{};$$('input[data-cat]',ck2).forEach(i=>{i.checked=!!c[i.dataset.cat];upd(i)});ck2.classList.add('open');$('h2',ck2).focus()}
function closeCk2(){ck2&&ck2.classList.remove('open')}
function upd(i){const s=i.closest('.sw').querySelector('.st');if(s)s.textContent=i.checked?'Activé':'Désactivé'}
if(ck){if(!getCk()){ck.hidden=false;d.body.classList.add('ck-open')}
 $$('[data-ck]',d).forEach(b=>b.addEventListener('click',e=>{const a=b.dataset.ck;
  if(a==='all')setCk({audience:1,pub:1,services:1});else if(a==='none')setCk({});else if(a==='custom')openCk2();
  else if(a==='save'){const v={};$$('input[data-cat]',ck2).forEach(i=>{if(i.checked)v[i.dataset.cat]=1});setCk(v);closeCk2()}
  if(a!=='custom'&&a!=='open')closeCk2();if(a==='open'){e.preventDefault();openCk2()}}));
 if(ck2){$$('input[data-cat]',ck2).forEach(i=>i.addEventListener('change',()=>upd(i)));ck2.addEventListener('click',e=>{if(e.target===ck2)closeCk2()})}
 $$('[data-enable]').forEach(b=>b.addEventListener('click',()=>{const c=getCk()||{};c[b.dataset.enable]=1;setCk(c)}));
 applyConsent()}

/* ---------- Bouton flottant + assistant IA ---------- */
const fab=$('#fab'),fm=$('#fabmenu'),chat=$('#chat');
function closeChat(){chat&&chat.classList.remove('open');fm&&fm.classList.remove('open');fab&&fab.setAttribute('aria-expanded','false')}
if(fab){fab.addEventListener('click',()=>{if(chat.classList.contains('open')){closeChat();return}const o=!fm.classList.contains('open');fm.classList.toggle('open',o);fab.setAttribute('aria-expanded',o)});
 $('#openchat').addEventListener('click',()=>{fm.classList.remove('open');chat.classList.add('open');$('input',chat).focus()});
 $$('[data-close-chat]').forEach(b=>b.addEventListener('click',closeChat));
 $('form',chat).addEventListener('submit',e=>{e.preventDefault();const i=$('input',chat),v=i.value.trim();if(!v)return;const m=$('.msgs',chat);
  const me=d.createElement('div');me.className='bub me';me.textContent=v;m.appendChild(me);i.value='';
  const t=d.createElement('div');t.className='bub ai';t.innerHTML='<span class="typing" aria-label="Réponse en cours"><i></i><i></i><i></i></span>';m.appendChild(t);m.scrollTop=m.scrollHeight;
  setTimeout(()=>{t.textContent=chat.dataset.demo;m.scrollTop=m.scrollHeight},1400)})}

/* ---------- Formulaires : états de démonstration ---------- */
const PERSO=/@(gmail|googlemail|outlook|hotmail|live|yahoo|icloud|me|free|orange|laposte|sfr|wanadoo|proton|protonmail)\./i;
$$('form[data-demo]').forEach(f=>{
 const mail=$('input[type=email]',f),gm=$('.perso',f);
 if(mail&&gm)mail.addEventListener('input',()=>gm.classList.toggle('hidden',!PERSO.test(mail.value)));
 f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
  $$('[required]',f).forEach(i=>{const fl=i.closest('.fld');const bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));if(fl){fl.classList.toggle('err',bad);const h=$('.help.e',fl);if(h)h.classList.toggle('hidden',!bad)}if(bad&&ok){i.focus();ok=false}});
  if(!ok)return;const b=$('button[type=submit]',f);const lab=b.innerHTML;b.classList.add('is-loading');b.innerHTML='<span class="spin"></span>Envoi…';
  setTimeout(()=>{b.classList.remove('is-loading');b.innerHTML=lab;const s=$('.msg.ok',f.parentElement)||$('.msg.ok',f);if(s){s.classList.remove('hidden');if(f.dataset.demo==='hide')f.classList.add('hidden');s.setAttribute('tabindex','-1');s.focus()}},1100)})});
$$('[data-show]').forEach(b=>b.addEventListener('click',()=>{const t=$(b.dataset.show);t&&t.classList.toggle('hidden')}));

/* ---------- Filtres des réalisations (reflétés dans l'URL) ---------- */
const grid=$('#rgrid');
if(grid){const cards=$$('.ccard',grid),empty=$('#rempty'),cnt=$('#rcount');const st={secteur:'',fonction:'',type:''};
 const q=new URLSearchParams(location.search);Object.keys(st).forEach(k=>st[k]=q.get(k)||'');
 function apply(){let n=0;cards.forEach(c=>{const ok=Object.keys(st).every(k=>!st[k]||(c.dataset[k]||'').split('|').includes(st[k]));c.classList.toggle('hidden',!ok);if(ok)n++});
  empty.classList.toggle('hidden',n>0);cnt.textContent=n+(n>1?' réalisations':' réalisation');
  $$('.chip[data-f]').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.f]===b.dataset.v?'true':'false'));
  const u=new URLSearchParams();Object.keys(st).forEach(k=>st[k]&&u.set(k,st[k]));(function(){try{history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:'')+location.hash)}catch(e){}})()}
 $$('.chip[data-f]').forEach(b=>b.addEventListener('click',()=>{st[b.dataset.f]=st[b.dataset.f]===b.dataset.v?'':b.dataset.v;apply()}));
 $$('[data-reset]').forEach(b=>b.addEventListener('click',()=>{Object.keys(st).forEach(k=>st[k]='');apply()}));apply()}

/* ---------- FAQ : recherche avec surlignage ---------- */
const fq=$('#faqsearch');
if(fq){const items=$$('.acc details',d),none=$('#faqnone'),term=$('#faqterm');items.forEach(x=>{x.dataset.t=norm(x.textContent);$$('.qtext,.ans',x).forEach(e=>e.dataset.h=e.innerHTML)});
 fq.addEventListener('input',()=>{const v=norm(fq.value.trim());let n=0;items.forEach(x=>{$$('.qtext,.ans',x).forEach(e=>e.innerHTML=e.dataset.h);const ok=!v||x.dataset.t.includes(v);x.classList.toggle('hidden',!ok);if(ok){n++;if(v){x.open=true;$$('.qtext,.ans',x).forEach(e=>{e.innerHTML=hl(e.innerHTML,fq.value.trim())})}}});
  $$('.faqgroup').forEach(gp=>gp.classList.toggle('hidden',!$$('details:not(.hidden)',gp).length));none.classList.toggle('hidden',n>0);term.textContent=fq.value.trim()})}
function hl(html,t){if(!t)return html;const re=new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');return html.replace(/(<[^>]+>)|([^<]+)/g,(m,tag,txt)=>tag?tag:txt.replace(re,'<mark>$1</mark>'))}

/* ---------- Fondateur : explorateur (filtres, recherche, frise / liste, panneau) ---------- */
const X=$('#explorer');let closePanel=()=>{};
if(X){const items=$$('.xp-item',X),inp=$('#xsearch'),cnt=$('#xcount'),none=$('#xnone'),nterm=$('#xterm');
 const SYN={'ia':['intelligence artificielle','agent','machine learning','ia'],'banque':['bnp','amundi','cardif','bnl','findomestic','psa banque','banque'],'startup':['cofondateur','creation','startup']};
 let exp='';
 function match(it,v){if(!v)return true;const t=it.dataset.t;const terms=[v];Object.keys(SYN).forEach(k=>{if(SYN[k].some(s=>norm(s)===v)||k===v)terms.push(...SYN[k].map(norm),k)});return terms.some(s=>t.includes(s))}
 function apply(){const v=norm(inp.value.trim());let n=0;const seen=new Set();items.forEach(it=>{const ok=(!exp||it.dataset.x.split('|').includes(exp))&&match(it,v);it.classList.toggle('hidden',!ok);if(ok)seen.add(it.dataset.slug)});n=seen.size;
  cnt.textContent=n+' expérience'+(n>1?'s correspondent':' correspond');none.classList.toggle('hidden',n>0);nterm.textContent=inp.value.trim();
  $$('[data-exp]',d).forEach(b=>b.setAttribute('aria-pressed',(b.dataset.exp===exp||(!exp&&b.dataset.exp===''))?'true':'false'))}
 inp.addEventListener('input',apply);
 $$('[data-exp]',d).forEach(b=>b.addEventListener('click',()=>{exp=b.dataset.exp===exp?'':b.dataset.exp;apply();if(b.classList.contains('tile'))X.scrollIntoView({behavior:reduce?'auto':'smooth'})}));
 $$('[data-view]',X).forEach(b=>b.addEventListener('click',()=>{$$('[data-view]',X).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));$('#frise').classList.toggle('hidden',b.dataset.view!=='frise');$('#xlist').classList.toggle('hidden',b.dataset.view!=='liste')}));
 const panel=$('#panel'),scrim=$('#scrim');let last=null;
 function openPanel(slug,push=true){const tpl=$('#fiche-'+slug);if(!tpl)return;$('.pb',panel).innerHTML=tpl.innerHTML;panel.classList.add('open');scrim.classList.add('open');panel.setAttribute('aria-hidden','false');$('.ph a.perma',panel).href=tpl.dataset.url;$$('.xp-item').forEach(i=>i.classList.toggle('on',i.dataset.slug===slug));
  if(push)(window.__hp=function(a,b,c){try{history.pushState(a,b,c)}catch(e){}})({slug},'','#'+slug);setTimeout(()=>$('.ph button',panel).focus(),50)}
 closePanel=function(){if(!panel.classList.contains('open'))return;panel.classList.remove('open');scrim.classList.remove('open');panel.setAttribute('aria-hidden','true');if(location.hash)(window.__hp=function(a,b,c){try{history.pushState(a,b,c)}catch(e){}})(null,'',location.pathname);last&&last.focus()}
 items.forEach(it=>it.addEventListener('click',()=>{last=it;openPanel(it.dataset.slug)}));
 $('.ph button',panel).addEventListener('click',closePanel);scrim.addEventListener('click',closePanel);
 addEventListener('popstate',()=>{const s=location.hash.slice(1);s?openPanel(s,false):closePanel()});
 if(location.hash.length>1)openPanel(location.hash.slice(1),false);apply()}

/* ---------- Test de maturité IA ---------- */
const QZ=$('#quiz');
if(QZ){const data=JSON.parse($('#qdata').textContent);const ans=[];let i=-1;
 const sIntro=$('#qintro'),sQ=$('#qq'),sR=$('#qres');
 function show(){sIntro.classList.toggle('hidden',i>=0);sQ.classList.toggle('hidden',i<0||i>=data.q.length);sR.classList.toggle('hidden',i<data.q.length);
  if(i>=0&&i<data.q.length){const q=data.q[i];$('#qn').textContent=`Question ${i+1} sur ${data.q.length}`;$('#qpb').style.width=((i)/data.q.length*100)+'%';$('#qt').textContent=q.t;
   const A=$('#qa');A.innerHTML='';q.a.forEach((a,k)=>{const b=d.createElement('button');b.type='button';b.className='ans-card';b.setAttribute('aria-pressed',ans[i]===k?'true':'false');b.innerHTML=`<span class="l">${'ABCD'[k]}</span><span></span>`;b.lastChild.textContent=a;b.addEventListener('click',()=>{ans[i]=k;i++;show()});A.appendChild(b)});
   $('#qprev').disabled=i===0;$('#qt').focus()}
  if(i>=data.q.length){const s=ans.reduce((a,b)=>a+b,0);const r=data.r.find(x=>s>=x.min&&s<=x.max);$('#qscore').textContent=s+' / 30';$('#qphase').textContent=r.title;$('#qtext').textContent=r.text;const c=$('#qcta');c.textContent=r.cta;c.href=r.href;
   $$('.phases div',sR).forEach((x,k)=>x.classList.toggle('on',k===data.r.indexOf(r)));const sh=$('#qshare');sh.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(location.href);$('#qres h2').focus()}}
 $('#qstart').addEventListener('click',()=>{i=0;show()});$('#qprev').addEventListener('click',()=>{if(i>0){i--;show()}});$('#qagain').addEventListener('click',()=>{ans.length=0;i=0;show()});show()}

/* ---------- Ancres : fermeture du drawer ---------- */
$$('#drawer a').forEach(a=>a.addEventListener('click',closeDrawer));
})();

/* ---------- Onglets (tarifs) ---------- */
(function(){document.querySelectorAll('.tabs3').forEach(function(tl){var bs=[].slice.call(tl.querySelectorAll('[role=tab]'));
 function sel(b){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})}
 bs.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];sel(n);n.focus()}})});
 var h=(location.hash||'').slice(1);var t=bs.find(function(b){return b.id==='tb-'+h});if(t)sel(t)})})();

/* ---------- Corrections 2 ---------- */
/* 1. Liens vers rendez-vous/ : l'agenda Cal.com s'ouvre dans un nouvel onglet, le lien mène à la page rendez-vous dans l'onglet courant.
   Clic simple seulement : Ctrl, Cmd, Maj + clic gardent leur comportement normal. */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(/\/rendez-vous\/(index\.html)?$/.test(a.pathname))window.open('https://cal.com/wilfried-de-renty-timeslots','_blank','noopener')});
