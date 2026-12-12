/* Beyscentia — accueil et finitions dans l'esprit du thème Prestige (Shopify). */
(function(){
const {$,$$,page,card,BY,IMG,cover,eur,esc,COLS,reveal,addCart,NOEL_FIN,CAPTURE}=window.BS;
const isHome=page==='home'&&$('#slides');
/* bandeau d'annonce façon Prestige : message + lien à gauche, compte à rebours en chiffres à droite */
{const ann=$('.ann');if(ann){const m=$('#annMsg');if(m)m.insertAdjacentHTML('afterend','<a class="annl" href="parfums.html">Découvrir</a>');
 ann.insertAdjacentHTML('beforeend','<div class="cd2" id="cd2" aria-label="Fin des offres de fêtes"></div>');
 const t=()=>{let s=Math.max(0,(NOEL_FIN-Date.now())/1000);const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const mi=Math.floor(s/60);s=Math.floor(s-mi*60);
  const u=(n,l)=>`<span><b>${String(n).padStart(2,'0')}</b><i>${l}</i></span>`;$('#cd2').innerHTML=u(d,'Jours')+'<em>:</em>'+u(h,'H')+'<em>:</em>'+u(mi,'Min')+'<em>:</em>'+u(s,'Sec')};t();setInterval(t,1000)}}
/* ---------- accueil ---------- */
if(isHome){
 /* diaporama */
 const S=$$('#slides .sl'),D=$$('#xdots button');let si=0,timer;
 const go=i=>{si=(i+S.length)%S.length;S.forEach((s,j)=>s.classList.toggle('on',j===si));D.forEach((d,j)=>d.classList.toggle('on',j===si));clearTimeout(timer);if(!CAPTURE)timer=setTimeout(()=>go(si+1),7000)};
 D.forEach((d,j)=>d.onclick=()=>go(j));go(0);
 const v=$('#hv');if(v&&!CAPTURE){if(innerWidth<760)v.poster=IMG+'skin-femme-flacons.webp';v.src='video/'+(innerWidth<760?'skin-obsession-2-m.mp4':'skin-obsession-2.mp4');v.play().catch(()=>{})}
 /* onglets */
 const T={lib:['vanilla-plum','magnetic-flowers','tonka-love','hot-sand'],bey:['bey-stargate','bey-cachemire-blanc','bey-serenade','bey-santal-de-banda']};
 const tab=k=>{$$('#xtabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));$('#xg1').innerHTML=T[k].map(h=>card(BY[h])).join('');
  const a=$('#xall');a.href='parfums.html?maison='+(k==='lib'?'librery':'bey');a.textContent=k==='lib'?'Tous les extraits Librery':'Toute la collection Renaissance';reveal()};
 $$('#xtabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));tab('lib');
 $('#xg2').innerHTML=['x-ramon-monegal-cherry-musk','x-liwa-hair-mist','x-ramon-monegal-matador','x-granada'].map(h=>card(BY[h])).join('');
 /* bandeaux */
 const mq=items=>{const one=items.map(([t,i])=>`<span>${t}</span><img src="${IMG+i}.webp" alt="">`).join('');return one+one+one};
 $('#mq1').innerHTML=mq([['Skin Obsession','vanilla-plum-pack'],['Nouveau : le 10 ml','hot-sand-pack10']]);
 $('#mq2').innerHTML=mq([['Ramon Monegal','x-ramon-monegal-bravo-1'],['Widian','x-sahara-1'],['Oman Luxury','x-oman-luxury-zafar-1'],['Bey Parfum','bey-stargate-pk']]);
 /* film */
 const vm=$('#vmod'),vf=$('#vfilm');
 $('#play').onclick=()=>{vf.src='video/'+(innerWidth<760?'skin-obsession-2-m.mp4':'skin-obsession-2.mp4');vm.classList.add('on');vf.muted=false;vf.play().catch(()=>{})};
 vm.onclick=e=>{if(e.target===vm||e.target.closest('.x')){vf.pause();vm.classList.remove('on')}};
 /* à acheter dans l'image */
 const H=[['sun-ice',14,86],['magnetic-flowers',28,80],['mango-wave',36.5,47],['vanilla-plum',57,40],['hot-sand',49,72],['ambert-sunset',62,89],['palmeira',72,70],['tonka-love',81,82]];
 const lp=$('#lookPic');let li=3;
 H.forEach(([h,x,y],i)=>{const b=document.createElement('button');b.className='hot2';b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',BY[h].n);b.onclick=()=>look(i);lp.appendChild(b)});
 const look=i=>{li=(i+H.length)%H.length;const p=BY[H[li][0]];$$('.hot2',lp).forEach((b,j)=>b.classList.toggle('on',j===li));
  const big=p.fmt.find(f=>f.v==='100 ml'&&!f.off)||p.fmt.find(f=>f.v==='30 ml');
  $('#lookProd').innerHTML=`<a href="parfum.html?h=${p.h}" class="im"><img src="${cover(p)}" alt="${esc(p.n)}"></a><div class="kk">${COLS[p.col]}</div><h3>${esc(p.n)}</h3><div class="pr">${eur(big.p)} · ${big.v}</div><a class="xb k" href="parfum.html?h=${p.h}">Voir le parfum</a><div class="pg">${H.map((_,j)=>`<i class="${j===li?'on':''}"></i>`).join('')}</div>`};
 $('#lookL').onclick=()=>look(li-1);$('#lookR').onclick=()=>look(li+1);look(li);
 /* compte à rebours */
 const cd=()=>{let s=Math.max(0,(NOEL_FIN-Date.now())/1000);const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);s=Math.floor(s-m*60);
  const u=(n,l)=>`<div><b>${String(n).padStart(2,'0')}</b><span>${l}</span></div>`;$('#cdn').innerHTML=u(d,'Jours')+'<i>:</i>'+u(h,'Heures')+'<i>:</i>'+u(m,'Min')+'<i>:</i>'+u(s,'Sec')};cd();setInterval(cd,1000);
 /* comparateur */
 const R=$('#cmpR'),L=$('#cmpL'),B=$('#cmpB');const cmp=()=>{L.style.clipPath=`inset(0 ${100-R.value}% 0 0)`;B.style.left=R.value+'%'};R.oninput=cmp;cmp();
 /* parfum de la semaine */
 const p=BY['hot-sand'];let f=p.fmt.find(x=>x.v==='100 ml');let q=1;
 const draw=()=>{$('#potw').innerHTML=`<a class="im" href="parfum.html?h=${p.h}"><img src="${cover(p)}" alt="${esc(p.n)}"></a><div class="inf"><div class="kk">${COLS[p.col]}</div><h3>${esc(p.n)}</h3><div class="pr">${eur(f.p)}</div><hr><p>${esc(p.tag)}</p><div class="lb">Format : <b>${f.v}</b></div><div class="sw">${p.fmt.map(x=>`<button data-v="${x.v}" class="${x===f?'on':''}" ${x.off?'disabled':''}>${x.v}</button>`).join('')}</div><div class="qq"><button data-q="-1" aria-label="Moins">−</button><span>${q}</span><button data-q="1" aria-label="Plus">+</button></div><button class="xb k full" id="potwAdd">Ajouter au panier · ${eur(f.p*q)}</button><a class="u" href="parfum.html?h=${p.h}">Voir tous les détails</a></div>`;
  $$('#potw .sw button').forEach(b=>b.onclick=()=>{f=p.fmt.find(x=>x.v===b.dataset.v);draw()});$$('#potw [data-q]').forEach(b=>b.onclick=()=>{q=Math.max(1,q+ +b.dataset.q);draw()});$('#potwAdd').onclick=()=>addCart(p.h,f.v,q)};draw();
 reveal();
}
/* ---------- fiche : vignettes verticales à gauche (ordinateur) ---------- */
if(page==='product'&&$('#gal')){
 const g=$('#gal');const imgs=$$('#gal img');
 if(imgs.length){const t=document.createElement('div');t.id='thumbs';t.className='thumbs';g.parentNode.insertBefore(t,g);
  t.innerHTML=imgs.map((im,i)=>`<button class="${i?'':'on'}" aria-label="Image ${i+1}"><img src="${im.src}" alt=""></button>`).join('');
  $$('button',t).forEach((b,i)=>b.onclick=()=>{imgs[i].closest('figure').scrollIntoView({behavior:'smooth',block:'center'});$$('button',t).forEach((x,j)=>x.classList.toggle('on',i===j))})}
}
if(CAPTURE){$$('.rv').forEach(e=>e.classList.add('in'));$$('img[loading=lazy]').forEach(i=>i.loading='eager')}
})();
