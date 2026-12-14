/* Passe « haut de gamme » : chaque image est traitée selon son type.
   - photo (ambiance, mise en scène) : plein cadre, recadrée ;
   - détourée (fond blanc des maisons invitées, fond gris de Librery / Bey) : fondue dans une tuile
     de couleur unique, flacon mis à la même taille et au même point d'appui, quelle que soit la source. */
(()=>{
const K=window.IMGK;if(!K)return;
const B=K.box||{},GRIS=new Set(K.gris),CUT=new Set([...K.blanc,...K.gris]);
const nm=s=>(s||'').split('/').pop().split('?')[0].replace(/\.(webp|jpg|png)$/,'');
const TILE='.pc .im,.gal figure,.xhouses .im,.xpotw .im,.xlook .prod .im,.li .im,.ups .u,.pick .pi,.rung .im,.res .r .im,.stick .im';
const NOFIT='.xblog .im,.xmos .m,.xfull,.xvid,.xcount,.xcollab,.chero,.slides,#slides';
/* taille du flacon dans la tuile : part de la hauteur, part de la largeur max, centre vertical */
const PRESET={'gal':[.66,.62,.5],'xhouses':[.6,.7,.53],'xpotw':[.7,.7,.5],'pc':[.62,.72,.53],'mini':[.74,.8,.5]};
function preset(t){
  if(t.matches('.gal figure'))return PRESET.gal;
  if(t.matches('.xhouses .im'))return PRESET.xhouses;
  if(t.matches('.xpotw .im'))return PRESET.xpotw;
  if(t.matches('.pc .im'))return PRESET.pc;
  return PRESET.mini;
}
function fit(img,t,b){
  const W=t.clientWidth,H=t.clientHeight;if(!W||!H)return;
  const [x0,y0,x1,y1,ar]=b,bw=x1-x0,bh=y1-y0,[fh,fw,cyT]=preset(t);
  let ih=H*fh/bh,iw=ih*ar;
  if(iw*bw>W*fw){iw=W*fw/bw;ih=iw/ar}
  const cx=(x0+x1)/2,cy=(y0+y1)/2;
  const st=img.style;st.inset='auto';st.position='absolute';st.maxWidth='none';st.maxHeight='none';
  st.width=iw+'px';st.height=ih+'px';st.left=(W/2-cx*iw)+'px';st.top=(H*cyT-cy*ih)+'px';
}
function tag(img){
  if(img.closest(NOFIT)){img.classList.add('k-ph');return}
  const t=img.closest(TILE);if(!t)return;
  const n=nm(img.getAttribute('src'));
  if(CUT.has(n)&&B[n]){
    img.classList.add('k-cut');img.classList.remove('k-ph');img.classList.toggle('k-g',GRIS.has(n));
    t.classList.add('ktile');fit(img,t,B[n]);
  }else{
    img.classList.add('k-ph');img.classList.remove('k-cut','k-g');
    ['inset','position','width','height','left','top','maxWidth','maxHeight'].forEach(p=>img.style[p]='');
  }
}
const all=()=>document.querySelectorAll('img').forEach(tag);
let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(all)};
new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'||m.addedNodes.length){later();return}}})
  .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
addEventListener('resize',later);addEventListener('load',later);
if(window.ResizeObserver){const ro=new ResizeObserver(later);document.querySelectorAll('main,body').forEach(e=>ro.observe(e))}
all();setTimeout(all,300);setTimeout(all,1200);
})();
