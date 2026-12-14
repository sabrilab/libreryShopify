/* Beyscentia — prototype v2 : en-tête, menus, panier, diagnostic, pages. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG='img/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>(Math.round(n*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0})+' €';
const P=PRODUITS, BY=Object.fromEntries(P.map(p=>[p.h,p])), CB=Object.fromEntries(COFFRETS.map(c=>[c.h,c]));
const OFF={'coffret-skin-obsession':'Bientôt de retour','discovery-bey':'Bientôt de retour'};
const SEUIL=100, NOEL_FIN=new Date('2026-12-31T23:59:59+01:00');
const LIB=P.filter(p=>p.m==='librery'), BEY=P.filter(p=>p.m==='bey');
const COLS={'skin-obsession':'Skin Obsession','summer-vibes':'Summer Vibes','renaissance':'Renaissance','ramon-monegal':'Ramon Monegal','oman-luxury':'Oman Luxury','widian':'Widian'};
const MN={librery:'Librery',bey:'Bey Parfum',rm:'Ramon Monegal',oman:'Oman Luxury',widian:'Widian'};const OWN=p=>p.m==='librery'||p.m==='bey';
const famArt={'Gourmand':'famille-gourmand','Floral':'famille-floral','Fruité':'famille-fruite','Ambré':'famille-ambre','Boisé':'famille-boise'};
const cover=p=>IMG+(p.m==='bey'?p.h+'-pk':p.m==='librery'?p.h+'-pack':p.g[0])+'.webp';
const alt2=p=>IMG+(p.mod||p.g.find(g=>!/pack|ecrin/.test(g))||p.g[1])+'.webp';
const minp=p=>Math.min(...p.fmt.filter(f=>!f.off).map(f=>f.p));
const page=document.body.dataset.page;
const CAPTURE=/[?&]capture/.test(location.search);

/* ---------- icônes ---------- */
const I={
 s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
 u:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
 b:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
 m:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" width="24" height="24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
 truck:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 9h16v13H3zM19 13h6l4 5v4h-10"/><circle cx="9" cy="24" r="2.5"/><circle cx="24" cy="24" r="2.5"/></svg>',
 gift:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="12" width="22" height="15"/><path d="M3 8h26v4H3zM16 8v19M16 8c-3-5-8-4-7-1s7 1 7 1Zm0 0c3-5 8-4 7-1s-7 1-7 1Z"/></svg>',
 card:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="7" width="26" height="18" rx="2"/><path d="M3 12h26M7 20h6"/></svg>',
 back:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M7 13h14a6 6 0 0 1 0 12h-6"/><path d="m11 8-5 5 5 5"/></svg>',
 l:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m15 5-7 7 7 7"/></svg>',
 r:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m9 5 7 7-7 7"/></svg>'
};

/* ---------- chrome commun ---------- */
const logo=`<a class="logo" href="index.html" aria-label="Beyscentia, accueil"><i class="mark" aria-hidden="true"></i></a>`;
const mega=`<div class="mega"><div class="in">
 <div><h5>Librery</h5><a class="l" href="parfums.html?col=skin-obsession">Skin Obsession <span class="bdg g" style="font-size:9px;padding:2px 6px;margin-left:6px">Nouveau</span></a><a class="l" href="parfums.html?col=summer-vibes">Summer Vibes</a><a class="l" href="parfums.html?maison=librery">Tous les extraits Librery</a><a class="l" href="coffrets.html">Coffrets Librery</a></div>
 <div><h5>Bey Parfum</h5><a class="l" href="parfums.html?maison=bey">Collection Renaissance</a>${BEY.slice(0,4).map(p=>`<a class="l" href="parfum.html?h=${p.h}">${esc(p.n)}</a>`).join('')}</div>
 <div><h5>Par famille</h5>${Object.keys(famArt).map(f=>`<a class="l" href="parfums.html?fam=${encodeURIComponent(f)}">${f}</a>`).join('')}<a class="l" href="#" data-diag style="color:var(--gold)">Diagnostic olfactif</a></div>
 <a class="card" href="parfums.html?col=skin-obsession"><img src="${IMG}hero-skin.webp" alt=""><span>Skin Obsession</span></a>
 <a class="card" href="coffrets.html"><img src="${IMG}discovery-2ml-ouvert.webp" alt=""><span>Essayer en 2 ml</span></a>
</div></div>`;
const hd=`<div class="ann" role="region" aria-label="Annonces"><span class="msg" id="annMsg">Livraison offerte dès 100 €</span><span class="cd" id="cd" aria-label="Fin des offres de fêtes"></span></div>
<header class="hd${page==='home'?' over':''}" id="hd"><div class="bar">
 <div style="display:flex;align-items:center;height:100%"><button class="burger" data-open="mnav" aria-label="Menu">${I.m}</button>
 <nav aria-label="Navigation principale"><div><a href="parfums.html">Parfums</a>${mega}</div><div><a href="parfums.html?maison=librery">Librery</a></div><div><a href="coffrets.html">Coffrets</a></div><div><a href="parfums.html?maison=bey">Bey Parfum</a></div><div><a href="index.html#maisons">Maisons</a></div></nav></div>
 ${logo}
 <div class="ic"><button data-search aria-label="Rechercher">${I.s}</button><a href="#" aria-label="Compte" onclick="return false">${I.u}</a><button data-open="cart" aria-label="Panier" style="display:flex;align-items:center">${I.b}<span class="cartn" id="cartn">0</span></button></div>
</div></header>`;
const reas=`<div class="w"><div class="reas">
 <div>${I.truck}<span><b>Livraison offerte</b>dès 100 € en France, Colissimo ou Mondial Relay</span></div>
 <div>${I.gift}<span><b>2 échantillons offerts</b>avec chaque flacon, et l'emballage cadeau à 10 €</span></div>
 <div>${I.card}<span><b>Paiement en 4× sans frais</b>carte, PayPal, Apple Pay</span></div>
 <div>${I.back}<span><b>Retours sous 14 jours</b>flacon non ouvert</span></div></div></div>`;
const ft=`${page==='product'?'':reas}
<section class="nl"><div class="kick">La lettre de la maison</div><h2>Les nouveautés, avant tout le monde</h2><p>Une lettre par mois : sorties, coffrets, avant-premières. −5 % sur votre première commande.</p><form id="nlf"><input type="email" required placeholder="Votre adresse e-mail" aria-label="Adresse e-mail"><button class="link" style="border:0">S'inscrire</button></form></section>
<footer class="ft"><div class="w"><div class="cols">
 <div>${logo}<p style="max-width:320px;margin-top:20px">La maison des extraits de parfum Librery et Bey Parfum. Du 2 ml au flacon, pour sentir avant de choisir.</p></div>
 <div><h5>Maisons</h5><a href="parfums.html?maison=librery">Librery</a><a href="parfums.html?col=skin-obsession">Skin Obsession</a><a href="parfums.html?col=summer-vibes">Summer Vibes</a><a href="parfums.html?maison=bey">Bey Parfum</a></div>
 <div><h5>Découvrir</h5><a href="coffrets.html">Coffrets</a><a href="coffrets.html#composer">Composer son coffret</a><a href="#" data-diag>Diagnostic olfactif</a><a href="parfums.html">Tous les parfums</a></div>
 <div><h5>Aide</h5><a href="#">Livraison et retours</a><a href="#">Paiement en 4×</a><a href="#">Contact</a><a href="#">Mentions légales</a></div>
</div><div class="bot"><span>© 2026 Beyscentia · Prototype de refonte, ne pas diffuser comme site réel</span><span class="pay"><span>CB</span><span>Visa</span><span>Mastercard</span><span>PayPal</span><span>Apple Pay</span><span>Shop Pay</span></span></div></div></footer>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="cart" aria-label="Panier"><div class="dh"><h3>Votre panier</h3><button class="x" data-close aria-label="Fermer">×</button></div><div class="db" id="cartb"></div><div class="df" id="cartf"></div></aside>
<aside class="drawer left" id="mnav" aria-label="Menu"><div class="dh">${logo}<button class="x" data-close aria-label="Fermer">×</button></div><div class="db mnav">
 <a href="parfums.html?col=skin-obsession">Skin Obsession <span class="bdg g">Nouveau</span></a>
 <div class="sub">${LIB.filter(p=>p.col==='skin-obsession').map(p=>`<a href="parfum.html?h=${p.h}"><img src="${cover(p)}" alt="" style="object-position:center;transform:scale(1)">${esc(p.n)}</a>`).join('')}</div>
 <a href="parfums.html?col=summer-vibes">Summer Vibes</a><a href="coffrets.html">Coffrets</a><a href="parfums.html?maison=bey">Bey Parfum</a><a href="parfums.html">Tous les parfums</a><a href="#" data-diag>Diagnostic olfactif</a></div>
 <div class="df" style="background:var(--sand);font-size:14px">Livraison offerte dès 100 € · 2 échantillons offerts</div></aside>
<div class="modal" id="diag" role="dialog" aria-modal="true" aria-label="Diagnostic olfactif"><div class="scrim on" data-close style="position:absolute"></div><div class="bx"><button class="x" data-close aria-label="Fermer">×</button><div class="pic" id="dpic"></div><div class="in" id="din"></div></div></div>
<div class="srch" id="srch" role="dialog" aria-label="Recherche"><div class="in"><div class="f">${I.s.replace('<svg','<svg width="26" height="26"')}<input id="sq" type="text" enterkeyhint="search" placeholder="Un parfum, une note, une famille…" aria-label="Rechercher un parfum" autocomplete="off"><button class="x" data-sclose aria-label="Fermer">×</button></div><div class="sug" id="ssug"></div><div class="res2" id="sres"></div><div class="hint" id="shint" aria-live="polite"></div></div></div>
<div class="toast" id="toast"></div>
<div class="proto"><i></i>Prototype · direction A</div>`;
document.body.insertAdjacentHTML('afterbegin',hd);
document.body.insertAdjacentHTML('beforeend',ft);

/* compte à rebours des fêtes + messages */
const msgs=['Livraison offerte dès 100 €','Un 10 ml offert dès 150 €','2 échantillons avec chaque flacon'];
let mi=0;setInterval(()=>{const m=$('#annMsg');m.style.opacity=0;setTimeout(()=>{mi=(mi+1)%msgs.length;m.textContent=msgs[mi];m.style.opacity=1},400)},4500);
const tick=()=>{let s=Math.max(0,(NOEL_FIN-Date.now())/1000);const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);
 $('#cd').innerHTML=innerWidth<700?`Offres de fêtes · 10 ml offert dès 150 € · encore <b>${d}</b> j`:`Offres de fêtes · 10 ml offert dès 150 € · encore <b>${d}</b> j <b>${String(h).padStart(2,'0')}</b> h`;};tick();setInterval(tick,30000);

/* en-tête transparent sur l'accueil */
const hdr=$('#hd');
if(page==='home'){const f=()=>{const top=scrollY<40;hdr.classList.toggle('over',top);hdr.style.top=top?(innerWidth<1000?'34px':'68px'):'0'};addEventListener('scroll',f,{passive:true});f();}

/* tiroirs */
const scrim=$('#scrim');
const open=id=>{$('#'+id).classList.add('on');scrim.classList.add('on');document.body.style.overflow='hidden'};
const close=()=>{$$('.drawer.on,.modal.on,.srch.on').forEach(e=>e.classList.remove('on'));scrim.classList.remove('on');document.body.style.overflow=''};
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o){e.preventDefault();open(o.dataset.open)}
 if(e.target.closest('[data-close]')||e.target===scrim)close();
 if(e.target.closest('[data-alert]')){e.preventDefault();e.stopPropagation();toast('C\'est noté : vous serez prévenu du retour (prototype).')}
 const dg=e.target.closest('[data-diag]');if(dg){e.preventDefault();close();openDiag()}
 if(e.target.closest('[data-search]')){e.preventDefault();openSearch()}
 if(e.target.closest('[data-sclose]')){$('#srch').classList.remove('on');scrim.classList.remove('on')}
 const a3=e.target.closest('[data-add3]');if(a3){e.preventDefault();a3.dataset.add3.split(',').forEach(h=>addCart(h,'2 ml',1));return}const add=e.target.closest('[data-add]');if(add){e.preventDefault();e.stopPropagation();addCart(add.dataset.add,add.dataset.v,1)}
});
addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('#srch').classList.remove('on')}});
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)};
$('#nlf').addEventListener('submit',e=>{e.preventDefault();toast('Merci : votre code −5 % est BIENVENUE5 (prototype).');e.target.reset()});

/* ---------- panier ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('bey-cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('bey-cart',JSON.stringify(cart))}catch(e){};renderCart()};
const DIX=['vanilla-plum','magnetic-flowers','tonka-love','hot-sand'];let dixChoice=null;try{dixChoice=localStorage.getItem('bey-dix')}catch(e){}
const item=(h,v)=>{if(h==='emballage')return{n:'Emballage cadeau',sub:'Papier, ruban et carte manuscrite',p:10,img:IMG+'noel-velours-deux-coffrets.webp',flacon:false};const p=BY[h];if(p){const f=p.fmt.find(f=>f.v===v)||p.fmt[0];return{n:p.n,sub:(MN[p.m])+' · '+f.v,p:f.p,img:cover(p),flacon:/30|100/.test(f.v)}}
 const c=CB[h]||(h.startsWith('compo')?{n:'Coffret composé',sub:v,p:+h.split(':')[1],g:['discovery-2ml-ouvert']}:null);if(!c)return null;
 return{n:c.n,sub:c.sub||v,p:c.p,img:c.g[0].startsWith('bey-')||c.g[0]?IMG+c.g[0]+'.webp':'',flacon:c.p>=90}};
function addCart(h,v,q){const k=h+'|'+(v||'');const e=cart.find(x=>x.k===k);if(e)e.q+=q;else cart.push({k,h,v:v||'',q});save();open('cart');}
function renderCart(){
 const rows=cart.map(x=>({...x,...item(x.h,x.v)})).filter(x=>x.n);
 const tot=rows.reduce((s,x)=>s+x.p*x.q,0), n=rows.reduce((s,x)=>s+x.q,0), fl=rows.some(x=>x.flacon);
 $('#cartn').textContent=n;
 const left=SEUIL-tot;
 if(!rows.length){$('#cartb').innerHTML=`<div class="empty"><p class="it" style="font-size:22px;color:var(--ink)">Votre panier est vide.</p><p>Commencez petit : chaque parfum existe en 2 ml à 7 €.</p><a class="btn" href="coffrets.html" style="margin-top:10px">Découvrir les coffrets</a></div>`;$('#cartf').innerHTML='';return}
 const big=rows.find(r=>BY[r.h]&&/30|100/.test(r.v));let sug;
 if(big){const p=BY[big.h];const ten=p.fmt.find(f=>f.v==='10 ml'&&!f.off);sug=[...(ten&&!rows.some(r=>r.h===p.h&&r.v==='10 ml')?[{h:p.h,v:'10 ml',n:p.n+' · 10 ml',d:'Le même, pour le sac',img:IMG+(p.m==='librery'?p.h+'-pack10':p.g[0])+'.webp',p:40}]:[]),...LIB.filter(x=>!rows.some(r=>r.h===x.h)).slice(0,2).map(x=>({h:x.h,v:'2 ml',n:x.n,d:x.kn,img:cover(x),p:7}))];}
 else if(rows.every(r=>r.v==='2 ml'))sug=[{h:'coffret-decouverte',v:'',n:'Coffret Découverte',d:'Les huit en 2 ml, 40 € recrédités',img:IMG+'discovery-2ml-ouvert.webp',p:40},...LIB.filter(x=>!rows.some(r=>r.h===x.h)).slice(0,2).map(x=>({h:x.h,v:'2 ml',n:x.n,d:x.kn,img:cover(x),p:7}))];
 else sug=LIB.filter(x=>!rows.some(r=>r.h===x.h)).slice(0,3).map(x=>({h:x.h,v:'2 ml',n:x.n,d:x.kn,img:cover(x),p:7}));
 const n150=150-tot, hasGift=rows.some(r=>r.h==='emballage');
 if(tot>=150&&big)sug=sug.filter(x=>x.v!=='10 ml');
 const dflt=dixChoice&&DIX.includes(dixChoice)?dixChoice:DIX.find(h=>!rows.some(r=>r.h===h))||DIX[0];
 $('#cartb').innerHTML=`<div class="ship">${left>0?`Plus que <b>${eur(left)}</b> pour la livraison offerte`:n150>0?`Livraison offerte. Plus que <b>${eur(n150)}</b> pour votre 10 ml offert`:`<b>Livraison offerte · 10 ml des fêtes offert</b>`}<div class="tr two"><i style="width:${Math.min(100,tot/150*100)}%"></i><em style="left:66.67%"><span>100 €</span></em><em style="left:100%"><span>150 €</span></em></div></div>
 ${rows.map((x,i)=>`<div class="li"><img src="${x.img}" alt=""><div><h4>${esc(x.n)}</h4><div class="m">${esc(x.sub)}</div><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Moins">−</button><span>${x.q}</span><button data-q="${i}" data-d="1" aria-label="Plus">+</button></div><button class="rm" data-rm="${i}">Retirer</button></div><div>${eur(x.p*x.q)}</div></div>`).join('')}
 ${tot>=150?`<div class="li dix"><img src="${IMG+dflt}-pack10.webp" alt=""><div><h4>10 ml offert · fêtes</h4><label class="m">Votre parfum <select id="dixsel">${DIX.map(h=>`<option value="${h}"${h===dflt?' selected':''}>${BY[h].n}</option>`).join('')}</select></label></div><div class="off">Offert</div></div>`:''}
 <div class="ups"><h5>${big?'Pour compléter':'Essayez aussi'}</h5>${sug.map(x=>`<div class="u"><img src="${x.img}" alt=""><div><b style="font-weight:500">${esc(x.n)}</b><div class="m" style="color:var(--mute);font-size:12.5px">${esc(x.d)}</div></div><button data-add="${x.h}" data-v="${x.v}">+ ${eur(x.p)}</button></div>`).join('')}</div>
 <div class="gift"><i></i>${fl?'2 échantillons offerts, choisis à la préparation de votre commande.':'Ajoutez un 30 ml ou un 100 ml : 2 échantillons offerts.'}</div>
 <label class="gwrap"><input type="checkbox" id="gwrap"${hasGift?' checked':''}>Emballage cadeau, ruban et carte manuscrite · 10 €</label>`;
 $('#cartf').innerHTML=`<div class="lines"><span>Livraison</span><span>${left>0?'calculée ensuite':'offerte'}</span></div><div class="tot"><span>Sous-total</span><b style="font-weight:500">${eur(tot)}</b></div><button class="btn full" id="checkout">Passer commande</button><p class="dfn" style="font-size:12.5px;color:var(--mute);text-align:center;margin:10px 0 0">Paiement en 4× sans frais · taxes incluses · expédié sous 48 h</p><div class="pay2"><span>Apple Pay</span><span>Shop Pay</span><span>PayPal</span><span>CB</span></div>`;
 const ds=$('#dixsel');if(ds)ds.onchange=()=>{dixChoice=ds.value;try{localStorage.setItem('bey-dix',ds.value)}catch(e){};renderCart()};
 const gw=$('#gwrap');if(gw)gw.onchange=()=>{if(gw.checked){if(!cart.some(x=>x.h==='emballage'))cart.push({k:'emballage|',h:'emballage',v:'',q:1})}else cart=cart.filter(x=>x.h!=='emballage');save()};
 $('#checkout').onclick=()=>toast('Prototype : le paiement se fera par le paiement Shopify de Beyscentia.');
}
$('#cart').addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(q){const x=cart[q.dataset.q];x.q+=+q.dataset.d;if(x.q<1)cart.splice(q.dataset.q,1);save()}const r=e.target.closest('[data-rm]');if(r){cart.splice(r.dataset.rm,1);save()}});
renderCart();

/* ---------- carte produit ---------- */
const card=p=>{const o=p.fmt.find(f=>f.v==='100 ml');return `<a class="pc rv" href="parfum.html?h=${p.h}">
 <div class="im"><div class="bd">${p.isNew?'<span class="bdg g">Nouveau</span>':''}${p.soldout?'<span class="bdg">Bientôt de retour</span>':o&&o.off&&OWN(p)?'<span class="bdg">100 ml bientôt</span>':''}</div>
 <img class="a${OWN(p)?' pk':' mx'}" src="${cover(p)}" alt="${esc(p.n)}" loading="lazy"><img class="b" src="${alt2(p)}" alt="" loading="lazy">
 <div class="qa">${['2 ml','10 ml','100 ml'].map(v=>{const f=p.fmt.find(x=>x.v===v&&!x.off)||(v==='100 ml'?p.fmt.find(x=>x.v==='30 ml'&&!x.off):v==='10 ml'?p.fmt.find(x=>x.v==='30 ml'):null);return f?`<button data-add="${p.h}" data-v="${f.v}"${f.off?' disabled':''}>${f.v}</button>`:''}).join('')}</div></div>
 <div class="tx"><div class="mh">${p.m==='librery'?COLS[p.col]:MN[p.m]}</div><h3>${esc(p.n)}</h3><div class="kn">${esc(p.kn)}</div>
 <div class="pr">${(()=>{const big=p.fmt.find(f=>f.v==='100 ml'&&!f.off)||p.fmt.find(f=>f.v==='30 ml'&&!f.off)||(OWN(p)?[...p.fmt].reverse().find(f=>!f.off):null)||p.fmt[p.fmt.length-1];const two=p.fmt.find(f=>f.v==='2 ml'&&!f.off);return `<b>${big?eur(big.p)+' · '+big.v:''}</b>${two?`<small class="try2" data-add="${p.h}" data-v="2 ml" role="button" tabindex="0">Essai 2 ml · ${eur(two.p)} <u>Ajouter</u></small>`:''}`})()}</div></div></a>`};
const ccard=c=>`<a class="pc rv" id="${page==='coffrets'?c.h:''}" href="${page==='coffrets'?'#'+c.h:'coffrets.html#'+c.h}"><div class="im" style="background:#fff"><div class="bd">${c.noel?'<span class="bdg r">Édition fêtes</span>':''}${c.cr?'<span class="bdg g">40 € crédités</span>':''}${OFF[c.h]?`<span class="bdg">${OFF[c.h]}</span>`:''}</div><img src="${IMG+c.g[0]}.webp" alt="${esc(c.n)}" loading="lazy" style="transform:none">${c.g[1]?`<img class="b" src="${IMG+c.g[1]}.webp" alt="" loading="lazy">`:''}
 <div class="qa"><button ${OFF[c.h]?'data-alert="1"':`data-add="${c.h}" data-v=""`}>${OFF[c.h]?'M\'alerter du retour':'Ajouter au panier'}</button></div></div>
 <div class="tx"><div class="mh">${c.bey?'Bey Parfum':'Librery'}</div><h3>${esc(c.n)}</h3><div class="kn">${esc(c.sub)}</div><div class="pr"><b>${c.noel?'dès ':''}${eur(c.p)}</b>${({'coffret-skin-obsession':'<small>au lieu de 270 € à l\'unité</small>','coffret-summer-vibes':'<small>au lieu de 450 € à l\'unité</small>','coffret-decouverte':'<small>au lieu de 56 € · 40 € déduits de votre 100 ml</small>'})[c.h]||''}</div>${OFF[c.h]?'<small class="alrt" data-alert="1" role="button" tabindex="0">M\'alerter du retour</small>':''}</div></a>`;
const rail=(id,html)=>{const t=$('#'+id);t.innerHTML=html;};
document.addEventListener('click',e=>{const a=e.target.closest('[data-rail]');if(!a)return;const t=$('#'+a.dataset.rail);t.scrollBy({left:(a.dataset.dir==='l'?-1:1)*t.clientWidth*.8,behavior:'smooth'})});

/* ---------- recherche instantanée ---------- */
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const hay=p=>norm([p.n,p.kn,p.tag,p.per,COLS[p.col],(MN[p.m]+' '+(COLS[p.col]||'')).toLowerCase(),...p.fam,p.notes?Object.values(p.notes).join(' '):''].join(' '));
function openSearch(){close();const S=$('#srch');S.classList.add('on');scrim.classList.add('on');
 $('#ssug').innerHTML=['Vanille','Tubéreuse','Santal','Mangue','Gourmand','Boisé','Coralie Spicher'].map(t=>`<button class="chip" data-st="${t}">${t}</button>`).join('');
 const run=()=>{const q=norm($('#sq').value.trim());const L=q?P.filter(p=>q.split(/\s+/).every(w=>hay(p).includes(w))):P.filter(p=>p.isNew).concat(LIB.filter(p=>!p.isNew)).slice(0,4);
  $('#sres').innerHTML=L.slice(0,8).map(card).join('');$$('#sres .rv').forEach(e=>e.classList.add('in'));
  $('#shint').innerHTML=q?(L.length?`${L.length} parfum${L.length>1?'s':''} · <a class="link" href="parfums.html?q=${encodeURIComponent($('#sq').value.trim())}">Tout voir</a>`:`Rien pour « ${esc($('#sq').value)} ». Essayez une note, ou <a class="link" href="#" data-diag>faites le diagnostic</a>.`):'Les nouveautés, pour commencer.'};
 $('#sq').oninput=run;$('#sq').onkeydown=e=>{if(e.key==='Enter'&&$('#sq').value.trim())location.href='parfums.html?q='+encodeURIComponent($('#sq').value.trim())};$('#ssug').onclick=e=>{const b=e.target.closest('[data-st]');if(b){$('#sq').value=b.dataset.st;run()}};run();setTimeout(()=>$('#sq').focus(),350)}

/* ---------- diagnostic olfactif ---------- */
const Q=[
 {q:'Ce que vous aimez sentir',k:'fam',o:[['Gourmand','vanille, caramel, praline'],['Floral','tubéreuse, jasmin, rose'],['Fruité','mangue, prune, framboise'],['Ambré','ambre, safran, cuir'],['Boisé','santal, cèdre, bois crémeux']]},
 {q:'Vous le porterez surtout',k:'mom',o:[['Tous les jours','au bureau, en ville'],['Le soir','dîners, sorties'],['En été','soleil, vacances'],['Pour offrir','un cadeau qui marque']]},
 {q:'Votre sillage idéal',k:'int',o:[['Près de la peau','on le sent en s\'approchant'],['Présent','on le remarque, sans excès'],['Affirmé','il entre avant vous']]}];
let A={};let step=0;
function openDiag(){A={};step=0;drawDiag();open('diag')}
function score(p){let s=0;if(p.fam.includes(A.fam))s+=p.fam[0]===A.fam?5:3;
 if(A.mom==='En été'&&p.col==='summer-vibes')s+=3;if(A.mom==='Le soir'&&(p.m==='bey'||/Ambré|Boisé/.test(p.fam)))s+=2;if(A.mom==='Tous les jours'&&p.col==='skin-obsession')s+=2;if(A.mom==='Pour offrir'&&p.isNew)s+=2;
 if(A.int==='Affirmé'&&(p.m==='bey'||p.fam.includes('Ambré')))s+=1.5;if(A.int==='Près de la peau'&&p.col==='skin-obsession')s+=1.5;if(p.isNew)s+=.4;return s}
function drawDiag(){
 const pic=$('#dpic');$('#diag').classList.toggle('fin',step>=Q.length);pic.style.backgroundImage=`url(${IMG+(famArt[A.fam]||'famille-gourmand')}.webp)`;
 if(step<Q.length){const q=Q[step];
  $('#din').innerHTML=`<div class="prog">${Q.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><div class="dq"><div class="kick">Diagnostic olfactif · ${step+1} sur 3</div><h3>${q.q}</h3><div class="opts">${q.o.map(o=>`<button data-o="${esc(o[0])}" class="${A[q.k]===o[0]?'on':''}">${o[0]}<small>${o[1]}</small></button>`).join('')}</div></div>
  <div class="dnav">${step?'<button class="link" id="dback">Retour</button>':'<span></span>'}<button class="btn" id="dnext"${A[q.k]?'':' disabled'}>${step===2?'Voir mes parfums':'Continuer'}</button></div>`;
  $$('#din [data-o]').forEach(b=>b.onclick=()=>{A[q.k]=b.dataset.o;drawDiag();clearTimeout(drawDiag.t);const st=step;drawDiag.t=setTimeout(()=>{if(step===st&&$('#diag').classList.contains('on')){step++;drawDiag()}},420)});
  $('#dnext').onclick=()=>{clearTimeout(drawDiag.t);if(A[q.k]){step++;drawDiag()}};$('#dback')&&($('#dback').onclick=()=>{clearTimeout(drawDiag.t);step--;drawDiag()});
 }else{const r=[...P].filter(p=>!p.soldout).sort((a,b)=>score(b)-score(a)).slice(0,3);const top=score(r[0])||1;
  $('#din').innerHTML=`<div class="kick">Votre sélection</div><div class="dq"><h3 style="margin-bottom:8px">Trois parfums à essayer</h3><p style="color:var(--mute);margin:0 0 18px">${esc(A.fam)}, ${esc((A.mom||'').toLowerCase())}, sillage ${esc((A.int||'').toLowerCase())}. Commencez par les 2&nbsp;ml&nbsp;: 21&nbsp;€ les&nbsp;trois.</p></div>
  <div class="res">${r.map(p=>`<div class="r"><img src="${cover(p)}" alt=""><div><div class="match">Accord n°${r.indexOf(p)+1}</div><h4><a href="parfum.html?h=${p.h}">${esc(p.n)}</a></h4><div class="m">${MN[p.m]} · ${esc(p.kn)}</div></div><button data-add="${p.h}" data-v="2 ml">2 ml · 7 €</button></div>`).join('')}</div>
  <div class="dnav fin"><button class="btn" id="dall">Ajouter les trois · 21 €</button><button class="link" data-add="coffret-decouverte" data-v="">Ou les huit Librery · 40 €, recrédités</button><button class="link mute" id="dre">Recommencer</button></div>`;
  $('#dre').onclick=()=>{A={};step=0;drawDiag()};$('#dall').onclick=()=>{r.forEach(p=>{const k=p.h+'|2 ml';const e=cart.find(x=>x.k===k);if(e)e.q++;else cart.push({k,h:p.h,v:'2 ml',q:1})});save();close();setTimeout(()=>open('cart'),300)};
 }}

/* ---------- pages ---------- */
const params=new URLSearchParams(location.search);
if(page==='home'&&$('#ladder'))home();
if(page==='list')list();
if(page==='product')product();
if(page==='coffrets')coffrets();

function home(){
 /* vidéo selon l'écran */
 const v=$('#hv');if(v){if(innerWidth<760)v.poster=IMG+'skin-femme-flacons.webp';v.src='video/'+(innerWidth<760?'skin-obsession-2-m.mp4':'skin-obsession-2.mp4');v.play().catch(()=>{});
  $('#snd').onclick=()=>{v.muted=!v.muted;$('#snd').textContent=v.muted?'Son':'Muet'}}
 /* onglets */
 const T={so:LIB.filter(p=>p.col==='skin-obsession'),sv:LIB.filter(p=>p.col==='summer-vibes'),bey:BEY};
 const setTab=k=>{$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));const L=T[k];rail('rail1',L.map(card).join('')+(k==='so'?ccard(CB['coffret-decouverte']):k==='sv'?ccard(CB['coffret-summer-vibes']):''));reveal()};
 $$('#tabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.t));setTab('so');
 /* image à acheter */
 const H=[['sun-ice',14,86],['magnetic-flowers',28,80],['mango-wave',36.5,47],['vanilla-plum',57,40],['hot-sand',49,72],['ambert-sunset',62,89],['palmeira',72,70],['tonka-love',81,82]];
 const pic=$('#shopPic');H.forEach(([h,x,y])=>{const b=document.createElement('button');b.className='hot';b.style.left=x+'%';b.style.top=y+'%';b.textContent='+';b.setAttribute('aria-label',BY[h].n);b.dataset.h=h;pic.appendChild(b)});
 const pop=$('#pop');pic.addEventListener('click',e=>{const b=e.target.closest('.hot');if(!b)return;const p=BY[b.dataset.h];$$('.hot',pic).forEach(x=>x.classList.toggle('on',x===b));
  pop.innerHTML=`<img src="${cover(p)}" alt=""><div><div class="kick" style="font-size:10px">${COLS[p.col]}</div><h4>${esc(p.n)}</h4><div style="color:var(--mute);font-size:12.5px">${esc(p.kn)}</div><a href="parfum.html?h=${p.h}">Découvrir</a></div>`;
  const r=pic.getBoundingClientRect(),br=b.getBoundingClientRect();let x=br.left-r.left+24,y=br.top-r.top-40;if(x+260>r.width)x=br.left-r.left-274;if(y+120>r.height)y=r.height-130;pop.style.left=Math.max(8,x)+'px';pop.style.top=Math.max(8,y)+'px';pop.classList.add('on')});
 pic.querySelector('.hot').click();
 /* échelle */
 const R=[['2 ml','7 €','Pour essayer','Deux à trois semaines sur la peau','discovery-2ml-ouvert',144,8,'coffrets.html#coffret-decouverte','3,50 € / ml'],['10 ml','40 €','Pour voyager','Le format du sac','hot-sand-pack10',183,25,'parfum.html?h=hot-sand','4,00 € / ml'],['30 ml','90 €','Pour s\'installer','Le flacon du quotidien','hot-sand-pack30',233,55,'parfum.html?h=hot-sand','3,00 € / ml'],['100 ml','170 €','Pour toujours','L\'extrait, en grand','hot-sand-pack',296,100,'parfum.html?h=hot-sand','1,70 € / ml']];
 $('#ladder').innerHTML=R.map(r=>`<a class="rung rv" href="${r[7]}"><div class="im" style="--h:${r[5]}px"><img src="${IMG+r[4]}.webp" alt="" style="${r[4].includes('pack')?'transform:scale(1.7);transform-origin:50% 62%':'object-position:50% 88%;transform:scale(1.9);transform-origin:50% 92%'}"></div><div class="v">${r[0]}</div><div class="p">${r[1]} <span class="pm">· ${r[8]}</span></div><div class="u">${r[2]} · ${r[3]}</div><div class="bar"><i style="width:${r[6]}%"></i></div></a>`).join('');
 rail('rail2',[...COFFRETS].sort((a,b)=>!!OFF[a.h]-!!OFF[b.h]).map(ccard).join(''));
 $('#fams').innerHTML=Object.entries(famArt).map(([f,a])=>`<a class="fam rv" href="parfums.html?fam=${encodeURIComponent(f)}"><img src="${IMG+a}.webp" alt="" loading="lazy"><div class="t"><h3>${f}</h3><span>${({'Gourmand':'vanille, praline, caramel','Floral':'tubéreuse, jasmin, iris','Fruité':'mangue, framboise, cassis','Ambré':'ambre, safran, cuir','Boisé':'santal, cèdre, bois crémeux'})[f]}</span></div></a>`).join('');
}

function list(){
 const st={maison:params.get('maison')||'',col:params.get('col')||'',fam:params.get('fam')||'',q:params.get('q')||'',sort:'sel'};const refp=p=>(p.fmt.find(f=>f.v==='100 ml'&&!f.off)||p.fmt.find(f=>f.v==='30 ml'&&!f.off)||{p:0}).p;
 const head=$('#chead');
 const heads={'rm':['x-ramon-monegal-matador-2','Maison invitée · Barcelone','Ramon Monegal','Les parfums de Ramón Monegal, maître parfumeur de Barcelone.'],'oman':['x-oman-luxury-wanderlust-1','Maison invitée','Oman Luxury','Des eaux de parfum inspirées du patrimoine d\'Oman.'],'widian':['x-black-i-3','Maison invitée','Widian','Parfums et brumes de la maison Widian.'],'skin-obsession':['hero-skin','Librery · Nouvelle collection','Skin Obsession','Trois extraits pensés pour la peau, signés Coralie Spicher.'],'summer-vibes':['hero-summer','Librery · Collection','Summer Vibes','Cinq extraits solaires en verre teinté, signés Chris Maurice et Nathalie Feisthauer.'],'librery':['hero-collection','Maison à l\'honneur','Librery','Huit extraits de parfum, deux collections, trois parfumeurs.'],'bey':['bey-stargate-2','Maison','Bey Parfum','La collection Renaissance : six extraits signés Chris Maurice et Nathalie Feisthauer.']};
 const drawHead=()=>{const k=st.col||st.maison;const h=heads[k]||(!st.q&&!st.fam?['camp-trente','La parfumerie','Tous les parfums','Librery et Bey Parfum, du 2 ml au flacon de 100 ml.']:null);head.innerHTML=h?`<section class="chero"><img src="${IMG+h[0]}.webp" alt=""><div class="t"><div class="kick" style="color:#f1dcb4">${h[1]}</div><h1>${h[2]}</h1><p>${h[3]}</p></div></section>`:`<div class="ch w"><div class="kick">${st.q?'Recherche':st.fam?'Famille olfactive':'La parfumerie'}</div><h1>${st.q?'« '+esc(st.q)+' »':st.fam?esc(st.fam):'Tous les parfums'}</h1><p>${st.fam?esc(FAMILLES[st.fam]||''):'Librery et Bey Parfum, du 2 ml au flacon de 100 ml.'}</p></div>`};
 const fl=()=>P.filter(p=>(!st.maison||p.m===st.maison)&&(!st.col||p.col===st.col)&&(!st.fam||p.fam.includes(st.fam))&&(!st.q||norm(st.q).split(/\s+/).every(w=>hay(p).includes(w))));
 const side=()=>{const g=(t,k,opts)=>`<div class="grp"><h5>${t}</h5>${opts.map(([v,l])=>`<label><input type="radio" name="${k}" value="${v}"${st[k]===v?' checked':''}>${l}<span class="n">${P.filter(p=>!v||(k==='fam'?p.fam.includes(v):p[k==='maison'?'m':'col']===v)).length}</span></label>`).join('')}</div>`;
  return g('Maison','maison',[['','Toutes'],['librery','Librery'],['bey','Bey Parfum'],['rm','Ramon Monegal'],['oman','Oman Luxury'],['widian','Widian']])+g('Collection','col',[['','Toutes'],['skin-obsession','Skin Obsession'],['summer-vibes','Summer Vibes'],['renaissance','Renaissance']])+`<a href="#" data-diag class="btn ghost full" style="color:var(--ink)">Faire le diagnostic</a>`};
 const draw=()=>{drawHead();let L=fl();if(st.sort==='asc')L.sort((a,b)=>refp(a)-refp(b));if(st.sort==='desc')L.sort((a,b)=>refp(b)-refp(a));if(st.sort==='new')L.sort((a,b)=>b.isNew-a.isNew);
  $('#side').innerHTML=side();$('#fside').innerHTML=side();
  $('#chips').innerHTML=Object.keys(famArt).map(f=>`<button class="chip${st.fam===f?' on':''}" data-f="${f}">${f}</button>`).join('');
  $('#count').textContent=L.length+' parfum'+(L.length>1?'s':'');
  let html=L.map(card);if(!st.maison&&!st.col&&!st.fam&&!st.q&&st.sort==='sel'){const ib=L.findIndex(p=>p.m==='bey');if(ib>0)html.splice(ib,0,`<a class="promo rv" href="parfums.html?maison=bey"><img src="${IMG}bey-santal-de-banda-2.webp" alt=""><div class="t"><div class="kick" style="color:#f1dcb4">La maison sœur</div><h3>Bey Parfum · Renaissance</h3><span class="btn light">Voir les six</span></div></a>`)}if(!st.maison&&!st.col&&!st.fam&&!st.q&&html.length>4)html.splice(4,0,`<a class="promo rv" href="coffrets.html"><img src="${IMG}discovery-2ml-ouvert.webp" alt=""><div class="t"><div class="kick" style="color:#f1dcb4">Coffret Découverte · 40 €</div><h3>Les huit extraits Librery, à essayer chez soi</h3><span class="btn light">Découvrir</span></div></a>`);
  $('#grid').innerHTML=html.join('')||'<p class="empty">Aucun parfum ne correspond. <a class="link" href="parfums.html">Tout voir</a></p>';reveal();
  history.replaceState(null,'','?'+new URLSearchParams(Object.entries(st).filter(([k,v])=>v&&k!=='sort')).toString()+(CAPTURE?'&capture=1':''));};
 const onIn=e=>{if(e.target.name){st[e.target.name]=e.target.value;if(e.target.name==='maison'&&e.target.value==='bey')st.col='';draw()}};
 $('#side').addEventListener('change',onIn);$('#fside').addEventListener('change',onIn);
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){st.fam=st.fam===b.dataset.f?'':b.dataset.f;draw()}});
 $('#sort').onchange=e=>{st.sort=e.target.value;draw()};
 draw();
}

function product(){
 const p=BY[params.get('h')]||BY['tonka-love'];document.title=p.n+' · Beyscentia';
 let f=p.fmt.find(x=>x.v==='100 ml'&&!x.off)||p.fmt.find(x=>!x.off)||p.fmt[p.fmt.length-1];let q=1;
 const gal=p.m==='bey'?[p.h+'-pk',...p.g.filter(g=>g!==p.h+'-pk')]:p.m!=='librery'?p.g:[p.h+'-pack',...p.g.filter(g=>g!==p.h+'-pack')].slice(0,5);
 const per={'Coralie Spicher':'coralie-spicher','Chris Maurice':'chris-maurice','Nathalie Feisthauer':'nathalie-feisthauer'}[p.per];
 $('#crumb').innerHTML=`<a href="index.html">Accueil</a> / <a href="parfums.html?maison=${p.m}">${MN[p.m]}</a> / ${p.m==='librery'?`<a href="parfums.html?col=${p.col}">${COLS[p.col]}</a> / `:''}${esc(p.n)}`;
 $('#gal').innerHTML=gal.map((g,i)=>`<figure><img src="${IMG+g}.webp" alt="${esc(p.n)}" class="${i===0&&OWN(p)?'pk':!OWN(p)?'mx':/pack/.test(g)?'pk2':''}" ${i?'loading="lazy"':''}></figure>`).join('');
 $('#dots').innerHTML=gal.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('');
 $('#gal').addEventListener('scroll',e=>{const i=Math.round(e.target.scrollLeft/e.target.clientWidth);$$('#dots i').forEach((d,j)=>d.classList.toggle('on',i===j))},{passive:true});
 const ppm=x=>(x.p/parseInt(x.v)).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' € / ml';
 const draw=()=>{
  $('#buy').innerHTML=`<div class="mh">${p.m==='librery'?'Librery · '+COLS[p.col]:MN[p.m]+(p.m==='bey'?' · Renaissance':'')}</div><h1>${esc(p.n)}</h1><p class="tag">${esc(p.tag)}</p>
  <div class="price" id="price">${eur(f.p)}</div><div class="ppm">${OWN(p)?'Extrait de parfum':'Parfum'} · ${f.v} · ${ppm(f)}</div>
  <div class="fams2">${p.fam.map(x=>`<a href="parfums.html?fam=${encodeURIComponent(x)}">${x}</a>`).join('')}${p.isNew?'<span style="border-color:var(--gold);color:var(--gold)">Nouveau</span>':''}</div>
  <div class="fmt"><h5>Format <span>${f.v==='2 ml'?'Pour essayer deux à trois semaines':f.v==='10 ml'?'Le format voyage':f.v==='30 ml'?'Le flacon du quotidien':'Le grand flacon'}</span></h5>
  <div class="fmts">${p.fmt.map(x=>`<button data-v="${x.v}" class="${x===f?'on':''}${x.off?' off':''}" ${x.off?'aria-disabled="true"':''}>${x.v==='10 ml'&&!x.off&&p.m==='librery'?'<em>Nouveau</em>':''}<b>${x.v}</b><small>${x.off?(x.soon||'Bientôt'):eur(x.p)}</small>${x.off?'':`<small class="pm">${ppm(x)}</small>`}</button>`).join('')}</div></div>
  <div class="atc"><div class="qty"><button id="qm" aria-label="Moins">−</button><span id="qv">${q}</span><button id="qp" aria-label="Plus">+</button></div><button class="btn" id="atc"><span class="lg">Ajouter au panier · </span><span class="sm">Ajouter · </span>${eur(f.p*q)}</button></div>${f.off?'':'<button class="btn buy" id="buy">Acheter maintenant</button>'}
  ${!OWN(p)?'':f.v==='2 ml'?`<div class="try"><img src="${IMG}discovery-2ml-ouvert.webp" alt=""><span><b>Ou les huit Librery</b><br>Coffret Découverte, 40 € crédités ensuite.</span><button data-add="coffret-decouverte" data-v="">Ajouter · 40 €</button></div>`:f.v==='100 ml'&&p.m==='librery'?`<div class="try"><img src="${IMG}discovery-2ml-ouvert.webp" alt=""><span><b>Pas encore sûr ?</b><br>Le Coffret Découverte, 40 €, déduits ensuite de ce flacon.</span><button data-add="coffret-decouverte" data-v="">Ajouter · 40 €</button></div>`:!OWN(p)?'':`<div class="try"><img src="${cover(p)}" alt=""><span><b>Pas encore sûr ?</b><br>Essayez d'abord le 2 ml à 7 €.</span><button data-add="${p.h}" data-v="2 ml">Ajouter le 2 ml</button></div>`}
  <div class="perks">${f.p*q>=150?'<span class="noel">Offre des fêtes : un 10 ml offert avec ce flacon, jusqu\'au 31/12</span>':f.v==='30 ml'?'<span class="noel">Offre des fêtes : ajoutez 60 €, un 10 ml vous est offert</span>':''}${f.v==='100 ml'&&p.m==='librery'?'<span>Coffret Découverte déjà reçu ? Vos 40 € sont déduits avec votre code</span>':''}<span>Livraison offerte dès 100 € · expédié sous 48 h</span><span>${/30|100/.test(f.v)?'2 échantillons offerts avec ce flacon':'Paiement en 4× sans frais'}</span><span>Emballage cadeau à 10 €, carte manuscrite</span></div>
  <div class="acc">
   ${p.notes?`<details open><summary>La pyramide</summary><div class="c pyr"><div><b>Tête</b><span class="t">${esc(p.notes.tete)}</span></div><div><b>Cœur</b><span class="t">${esc(p.notes.coeur)}</span></div><div><b>Fond</b><span class="t">${esc(p.notes.fond)}</span></div></div></details>`:`<details open><summary>Le caractère</summary><div class="c"><p>${esc(p.kn)}</p></div></details>`}
   <details><summary>L'histoire</summary><div class="c">${p.desc.filter(Boolean).slice(0,3).map(d=>`<p>${esc(d)}</p>`).join('')}</div></details>
   ${p.per?'':'<!--'}<details><summary>Le parfumeur</summary><div class="c"><div class="perf">${per?`<img src="${IMG+per}.webp" alt="">`:''}<div><b style="font:400 21px var(--serif)">${esc(p.per)}</b><div style="color:var(--mute);font-size:14px">${p.m==='librery'?'Pour Librery Paris':'Pour '+MN[p.m]}</div></div></div></div></details>${p.per?"":"-->"}
   <details><summary>Livraison et retours</summary><div class="c"><p>Colissimo 8,80 € ou Mondial Relay 3,99 €, offerte dès 100 € en France. Retours sous 14 jours, flacon non ouvert.</p></div></details>
  </div>`;
  $$('#buy .fmts button').forEach(b=>b.onclick=()=>{const x=p.fmt.find(y=>y.v===b.dataset.v);if(x.off)return toast((x.soon||'Bientôt')+' : ce format arrive.');f=x;draw();sticky()});
  $('#qm').onclick=()=>{q=Math.max(1,q-1);draw()};$('#qp').onclick=()=>{q++;draw()};
  $('#atc').onclick=()=>f.off?toast('C\'est noté : vous serez prévenu du retour (prototype).'):addCart(p.h,f.v,q);if(f.off)$('#atc').textContent='M\'alerter du retour';if($('#buy'))$('#buy').onclick=()=>addCart(p.h,f.v,q);
  if(window.__io){__io.disconnect();__io.observe($('#atc'))}
 };
 const sticky=()=>{$('#stick').innerHTML=`<div class="in"><img src="${cover(p)}" alt=""><div class="n"><b>${esc(p.n)}</b>${f.v} · ${eur(f.p)}</div><button class="btn" id="satc">Ajouter</button></div>`;$('#satc').onclick=()=>addCart(p.h,f.v,1)};
 draw();sticky();
 const io=window.__io=new IntersectionObserver(([e])=>$('#stick').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0));io.observe($('#atc'));
 const same=[...P.filter(x=>x!==p&&x.col===p.col),...P.filter(x=>x!==p&&x.col!==p.col&&x.m===p.m)].slice(0,4);const near=P.filter(x=>x!==p&&!same.includes(x)&&x.fam.some(y=>p.fam.includes(y))).slice(0,4);
 $('#more').innerHTML=same.map(card).join('');$('#moreT').textContent=p.m==='librery'?COLS[p.col]:p.m==='bey'?'La collection Renaissance':MN[p.m];
 $('#near').innerHTML=near.map(card).join('');
 $('#bigpic').innerHTML=p.m==='librery'?`<img src="${IMG+(p.col==='skin-obsession'?'hero-skin':'hero-summer')}.webp" alt="">`:`<img src="${IMG}bey-${p.h.replace('bey-','')}-2.webp" alt="">`;
}

function coffrets(){
 const D=CB['coffret-decouverte'];
 $('#cgrid').insertAdjacentHTML('beforebegin',`<div class="cfeat rv" id="coffret-decouverte"><div class="im"><img src="${IMG}discovery-2ml-ouvert.webp" alt="Coffret Découverte Librery"></div><div class="tx"><div class="kick">Pour commencer · 40 € crédités</div><h3>Coffret Découverte</h3><p>Les huit extraits Librery en 2 ml (56 € à l'unité), deux à trois semaines chacun. Les 40 € sont déduits de votre premier 100 ml.</p><div class="row"><button class="btn" data-add="coffret-decouverte" data-v="">Ajouter · 40 €</button><a class="link" href="#composer">Ou composer le sien</a></div></div></div>`);
 $('#cgrid').innerHTML=COFFRETS.filter(c=>c!==D).sort((a,b)=>!!OFF[a.h]-!!OFF[b.h]).map(ccard).join('');
 let pick=[],fmt='2 ml';const mx=()=>fmt==='2 ml'?8:5;
 const L=P.filter(OWN);
 const draw=()=>{const max=mx();$('#segtop').innerHTML=`<button class="${fmt==='2 ml'?'on':''}" data-fmt="2 ml">8 × 2 ml · pour essayer</button><button class="${fmt==='30 ml'?'on':''}" data-fmt="30 ml">3 ou 5 × 30 ml · pour offrir</button>`;$('#cbar').innerHTML=`<span><b>${pick.length} sur ${fmt==='30 ml'?(pick.length>3?5:'3 ou 5'):max}</b> · ${fmt==='2 ml'?'40 €':pick.length===5?'430 €':pick.length===3?'250 €':'dès 250 €'}</span><a class="btn" href="#sum">Mon coffret</a>`;if(pick.length>max)pick=pick.slice(0,max);$('#slots').style.gridTemplateColumns=`repeat(${fmt==='2 ml'?8:5},minmax(0,1fr))`;$('#slots').classList.toggle('s8',fmt==='2 ml');
  $('#slots').innerHTML=Array.from({length:max},(_,i)=>{const p=BY[pick[i]];return p?`<div class="slot f"><img src="${cover(p)}" alt=""><button data-rm="${i}" aria-label="Retirer">×</button><span>${esc(p.n)}</span></div>`:`<div class="slot">+</div>`}).join('');
  $('#picks').innerHTML=L.map(p=>`<button class="pick${pick.includes(p.h)?' on':''}" data-p="${p.h}"><span class="pi"><img src="${cover(p)}" alt=""${!OWN(p)?' style="transform:none"':''}></span><b>${esc(p.n)}</b><small>${p.m==='librery'?COLS[p.col]:MN[p.m]}</small></button>`).join('');
  const ok=pick.length===max||(fmt==='30 ml'&&pick.length===3);
  $('#sum').innerHTML=`<div class="kick">Votre coffret</div><h3>${pick.length} sur ${fmt==='30 ml'?(pick.length>3?5:'3 ou 5'):max}</h3><p style="color:var(--mute);margin:0">Choisissez vos extraits, nous composons le coffret à la main.</p>
   <div class="seg"><button class="${fmt==='2 ml'?'on':''}" data-fmt="2 ml">8 × 2 ml · pour essayer</button><button class="${fmt==='30 ml'?'on':''}" data-fmt="30 ml">3 ou 5 × 30 ml · pour offrir</button></div>
   <div class="tot" style="margin-top:18px"><span>Prix</span><b style="font-weight:500">${fmt==='2 ml'?'40 €':pick.length===5?'430 €':pick.length===3?'250 €':'3 : 250 € · 5 : 430 €'}</b></div>
   <button class="btn full${ok?'':' wait'}" id="cadd">${ok?'Ajouter le coffret':'Encore '+((fmt==='30 ml'?(pick.length>3?5:3):max)-pick.length)+' à choisir'}</button>
   <p style="font-size:12.5px;color:var(--mute);margin:12px 0 0">${fmt==='2 ml'?'Huit extraits de votre choix, Librery ou Bey Parfum, présentés dans l\'écrin Découverte.':'Coffret rouge des fêtes, ruban et carte.'}</p>`;
  $('#cadd').onclick=()=>{if(!ok)return toast('Choisissez encore '+((fmt==='30 ml'?3:mx())-pick.length)+' parfum(s).');addCart('compo:'+(fmt==='2 ml'?40:pick.length>3?430:250),pick.map(h=>BY[h].n).join(', ')+' · '+fmt,1)};
 };
 new IntersectionObserver(([e])=>$('#cbar').classList.toggle('on',e.isIntersecting)).observe($('#comp'));
 $('#comp').addEventListener('click',e=>{const b=e.target.closest('[data-p]');const lim=mx();if(b){const h=b.dataset.p;pick.includes(h)?pick=pick.filter(x=>x!==h):pick.length<lim?pick.push(h):toast('Votre coffret est complet.');draw()}
  const r=e.target.closest('[data-rm]');if(r){pick.splice(+r.dataset.rm,1);draw()}const s=e.target.closest('[data-fmt]');if(s){fmt=s.dataset.fmt;draw()}});
 draw();
}

/* apparitions au défilement */
function reveal(){const io=reveal.io||(reveal.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.io.unobserve(e.target)}}),{rootMargin:'0px 0px 8% 0px',threshold:0}));$$('.rv:not(.in)').forEach(e=>io.observe(e));if(CAPTURE)$$('.rv').forEach(e=>e.classList.add('in'))}
reveal();
if(CAPTURE){$$('.rv').forEach(e=>e.classList.add('in'));$$('img[loading=lazy]').forEach(i=>i.loading='eager')}
window.BS={$,$$,page,card,BY,IMG,cover,eur,esc,COLS,reveal,addCart,NOEL_FIN,CAPTURE};
}
