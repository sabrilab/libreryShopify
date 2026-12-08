/* Le Coffret de Noël, en volume (fiche « coffret-noel », esprit Carner Barcelona).
   Un coffret rouge laqué, couvercle ouvert, doublé d'ivoire et frappé à chaud de l'emblème LIBRERY (le vrai, /parfum/emblem-gravure.png) ;
   une cale ivoire à N alvéoles ; les vrais flacons (modèle de /parfum, mêmes matières que la visionneuse et le cadran du sillage),
   ramenés aux proportions du 30 ml (mesurées sur les packshots à échelle commune : verre 0,877 × 0,71, capot inchangé) ;
   la carte « Merry Christmas » et un ruban de satin dénoué posés à côté.
   Chaque parfum choisi descend dans son alvéole ; retiré, il en remonte. Toucher un flacon le retire.
   Rendu à la demande (aucune boucle au repos), en pause hors de l'écran.
   mount(el, { n, picks, onRemove }) → { ready, set(picks, n), dispose() } */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const DIR = (LIBRERY_BASE + '/parfum/');
// 30 ml : verre et jus resserrés, capot et col du 100 ml descendus sur le verre plus court
const K30 = { x: .877, y: .71, z: .877 }, VERRE_H = .1035, DESCEND = VERRE_H * (K30.y - 1);
const PAS = .068, PROF = .076, PAROI = .0032, H_BASE = .029, H_COUV = .02, FOND = .006;
const ROUGE = '#8e1b1f', LAQUE = '#6a1014';

let commun;
const ressources = () => commun ||= Promise.all([
  new GLTFLoader().loadAsync(DIR + 'flacon-100ml.glb'),
  fetch(DIR + 'parfums.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  document.fonts ? Promise.all([document.fonts.load('italic 60px "Libre Caslon Text"'), document.fonts.load('500 30px "Hanken Grotesk"')]).catch(() => {}) : null,
]);

const ease = t => 1 - Math.pow(1 - t, 3);
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function studio() {                                       // studio dessiné, le temps que l'HDRI arrive
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16), new THREE.MeshBasicMaterial({ color: 0x8a8077, side: THREE.BackSide })));
  const box = (w, h, x, y, z, k, tint = 0xfff6ec) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, .3, 0); env.add(m);
  };
  box(.6, 3.2, -2.2, .8, 1.2, 8); box(.5, 3.2, 2.3, .8, .6, 6); box(2.6, 1.6, 0, 3.2, .4, 3.5);
  box(3, 1.4, 0, .6, -2.6, 2, 0xffe9d2); box(2.4, 1.2, .3, .5, 3, 1.8, 0xfff1e4);
  return env;
}

export function mount(el, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-label', 'Votre coffret, en volume : touchez un flacon pour le retirer');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  el.append(canvas);
  const mobile = innerWidth < 800;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const css = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim();
  const fond = new THREE.Color(css('--studio') || '#f0eeef');
  const scene = new THREE.Scene();
  scene.background = fond;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env0 = studio();
  scene.environment = pmrem.fromScene(env0, .01).texture;
  env0.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
  scene.environmentIntensity = .85;
  scene.environmentRotation.set(.6, 0, 0);          // la boîte à lumière du studio éclaire le capot sans se refléter en plein sur la face
  const camera = new THREE.PerspectiveCamera(24, 1, .02, 5);
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const jetables = [];
  const garde = x => (jetables.push(x), x);
  const tex = new THREE.TextureLoader();
  let disposed = false, voulu = { n: opts.n || 3, picks: [...(opts.picks || [])] };

  // lumière : une fenêtre haute à gauche, ombres douces
  const soleil = new THREE.DirectionalLight(0xfff4e8, 2.1);
  soleil.position.set(-.3, .8, .6);
  soleil.castShadow = true;
  soleil.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(soleil.shadow.camera, { left: -.3, right: .3, top: .3, bottom: -.3, near: .1, far: 2 });
  soleil.shadow.bias = -.0003; soleil.shadow.normalBias = .002; soleil.shadow.radius = 6;
  scene.add(soleil);
  const douce = new THREE.DirectionalLight(0xffeedd, .5); douce.position.set(.5, .3, .6); scene.add(douce);

  // la table : le fond de la page, l'ombre seule y apparaît
  const sol = new THREE.Mesh(garde(new THREE.PlaneGeometry(2, 2)), garde(new THREE.ShadowMaterial({ opacity: .28, transparent: true, depthWrite: false })));
  sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
  // contact sous le coffret
  const voile = (w, d, a = .45) => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, `rgba(40,20,10,${a})`); r.addColorStop(.6, `rgba(40,20,10,${a * .35})`); r.addColorStop(1, 'rgba(40,20,10,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const m = new THREE.Mesh(garde(new THREE.PlaneGeometry(w, d)), garde(new THREE.MeshBasicMaterial({ map: garde(new THREE.CanvasTexture(c)), transparent: true, depthWrite: false })));
    m.rotation.x = -Math.PI / 2; m.position.y = .0003; return m;
  };

  // matières du coffret
  const laque = garde(new THREE.MeshPhysicalMaterial({ color: LAQUE, roughness: .5, clearcoat: .6, clearcoatRoughness: .22, envMapIntensity: .8 }));
  const ivoire = garde(new THREE.MeshPhysicalMaterial({ color: '#efe5d3', roughness: .85, sheen: 1, sheenRoughness: .6, sheenColor: new THREE.Color('#fff7ea') }));
  const ivoireFond = garde(new THREE.MeshStandardMaterial({ color: '#d9ccb6', roughness: .95 }));
  const tranche = garde(new THREE.MeshStandardMaterial({ color: '#6e1316', roughness: .6 }));
  const embleme = garde(tex.load(DIR + 'emblem-gravure.png', () => ask()));
  embleme.colorSpace = THREE.SRGBColorSpace; embleme.anisotropy = 8;
  const dorure = garde(new THREE.MeshStandardMaterial({ map: embleme, color: '#dcb46c', metalness: .9, roughness: .28, envMapIntensity: 1.6, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4 }));

  const coffret = new THREE.Group(); scene.add(coffret);
  const flacons = new THREE.Group(); coffret.add(flacons);
  let geomCoffret = [];
  const B = (w, h, d, m, x, y, z, parent = coffret) => {
    const g = new THREE.BoxGeometry(w, h, d); geomCoffret.push(g);
    const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  };
  let couvercle, cadre = { w: 0 }, numeros = [];
  const chiffre = i => {                                   // le numéro au fond d'une alvéole vide
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'); g.fillStyle = 'rgba(150,115,70,.75)'; g.font = 'italic 84px "Libre Caslon Text", Georgia, serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 64, 70);
    const t = garde(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(garde(new THREE.PlaneGeometry(.026, .026)), garde(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })));
    m.rotation.x = -Math.PI / 2; return m;
  };
  function construire(n) {                                 // le coffret pour n flacons (3 ou 5)
    while (coffret.children.length > 1) { const o = coffret.children[coffret.children.length - 1]; coffret.remove(o); }
    geomCoffret.forEach(g => g.dispose()); geomCoffret = [];
    const W = n * PAS + .012, D = PROF, t = PAROI, X = W / 2 + t, Z = D / 2 + t;
    cadre = { w: W + 2 * t, d: D + 2 * t, n };
    // le fond et les quatre parois, laqués dehors, tranche sombre
    B(W + 2 * t, FOND, D + 2 * t, laque, 0, FOND / 2, 0);
    B(W + 2 * t, H_BASE, t, laque, 0, H_BASE / 2, Z - t / 2);
    B(W + 2 * t, H_BASE, t, laque, 0, H_BASE / 2, -Z + t / 2);
    B(t, H_BASE, D, laque, X - t / 2, H_BASE / 2, 0);
    B(t, H_BASE, D, laque, -X + t / 2, H_BASE / 2, 0);
    // la cale : une plaque ivoire percée de n alvéoles, au ras des parois
    const s = new THREE.Shape(); s.moveTo(-W / 2, -D / 2); s.lineTo(W / 2, -D / 2); s.lineTo(W / 2, D / 2); s.lineTo(-W / 2, D / 2); s.closePath();
    const aw = .0575, ad = .0445;
    for (let i = 0; i < n; i++) {
      const cx = (i - (n - 1) / 2) * PAS, h = new THREE.Path(), r = .004;
      h.moveTo(cx - aw / 2 + r, -ad / 2); h.lineTo(cx + aw / 2 - r, -ad / 2); h.quadraticCurveTo(cx + aw / 2, -ad / 2, cx + aw / 2, -ad / 2 + r);
      h.lineTo(cx + aw / 2, ad / 2 - r); h.quadraticCurveTo(cx + aw / 2, ad / 2, cx + aw / 2 - r, ad / 2); h.lineTo(cx - aw / 2 + r, ad / 2);
      h.quadraticCurveTo(cx - aw / 2, ad / 2, cx - aw / 2, ad / 2 - r); h.lineTo(cx - aw / 2, -ad / 2 + r); h.quadraticCurveTo(cx - aw / 2, -ad / 2, cx - aw / 2 + r, -ad / 2);
      s.holes.push(h);
    }
    const ep = H_BASE - .004 - FOND;
    const g = new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: true, bevelThickness: .0008, bevelSize: .0008, bevelSegments: 2, curveSegments: 6 });
    g.rotateX(-Math.PI / 2); g.translate(0, FOND, 0); geomCoffret.push(g);
    const cale = new THREE.Mesh(g, ivoire); cale.castShadow = cale.receiveShadow = true; coffret.add(cale);
    // fond des alvéoles, un ton plus bas, et leur numéro
    numeros = [];
    for (let i = 0; i < n; i++) {
      const cx = (i - (n - 1) / 2) * PAS;
      B(aw, .0006, ad, ivoireFond, cx, FOND + .0003, 0);
      const c = chiffre(i); c.position.set(cx, FOND + .0008, 0); coffret.add(c); numeros.push(c);
    }
    // le couvercle, ouvert à la charnière arrière : laqué dehors, doublé d'ivoire, emblème doré au centre de la doublure
    couvercle = new THREE.Group(); couvercle.position.set(0, H_BASE, -Z); coffret.add(couvercle);
    const L = new THREE.Group(); L.position.set(0, 0, Z); couvercle.add(L);   // coordonnées du couvercle fermé
    const tc = PAROI;
    B(W + 2 * t + .002, tc, D + 2 * t + .002, laque, 0, H_COUV - tc / 2, 0, L);
    B(W + 2 * t + .002, H_COUV, tc, laque, 0, H_COUV / 2, Z + .001 - tc / 2, L);
    B(W + 2 * t + .002, H_COUV, tc, laque, 0, H_COUV / 2, -Z - .001 + tc / 2, L);
    B(tc, H_COUV, D + 2 * t, laque, X + .001 - tc / 2, H_COUV / 2, 0, L);
    B(tc, H_COUV, D + 2 * t, laque, -X - .001 + tc / 2, H_COUV / 2, 0, L);
    const doublure = B(W + 2 * t - 2 * tc - .001, .0008, D + 2 * t - 2 * tc - .001, ivoire, 0, H_COUV - tc - .0004, 0, L);
    doublure.castShadow = false;
    couvercle.rotation.x = -THREE.MathUtils.degToRad(112);
    // l'emblème LIBRERY frappé à chaud, or, au centre de la face avant
    const eh = H_BASE * .78, e = new THREE.Mesh(garde(new THREE.PlaneGeometry(eh * 1844 / 2080, eh)), dorure);
    e.position.set(0, H_BASE / 2 + .0005, Z + .0002); coffret.add(e);
    // ombre de contact
    const v = voile(cadre.w * 1.35, cadre.d * 1.6); coffret.add(v);
    // la carte « Merry Christmas », posée devant, à droite ; le ruban dénoué, à gauche
    coffret.add(carte(cadre)); coffret.add(ruban(cadre));
    camera.userData.w = cadre.w;
    cadrer();
  }

  // la carte : papier ivoire, filet rouge, l'emblème doré et « Merry Christmas » en Caslon italique
  let carteTex;
  function carte(c) {
    if (!carteTex) {
      const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 680;
      const g = cv.getContext('2d');
      g.fillStyle = '#fbf6ec'; g.fillRect(0, 0, 1024, 680);
      g.strokeStyle = ROUGE; g.lineWidth = 3; g.strokeRect(34, 34, 956, 612);
      g.strokeStyle = 'rgba(176,138,82,.8)'; g.lineWidth = 1.5; g.strokeRect(48, 48, 928, 584);
      g.fillStyle = ROUGE; g.textAlign = 'center';
      g.font = 'italic 112px "Libre Caslon Text", Georgia, serif'; g.fillText('Merry Christmas', 512, 400);
      g.fillStyle = '#8a7656'; g.font = '500 30px "Hanken Grotesk", Arial, sans-serif';
      const txt = 'MAISON LIBRERY  ·  PARIS'; let x = 512 - (g.measureText(txt).width + txt.length * 6) / 2;
      g.textAlign = 'left'; for (const ch of txt) { g.fillText(ch, x, 500); x += g.measureText(ch).width + 6; }
      carteTex = garde(new THREE.CanvasTexture(cv)); carteTex.colorSpace = THREE.SRGBColorSpace; carteTex.anisotropy = 8;
      const img = embleme.image;
      const peindre = () => { const k = 150 / 2080; g.globalAlpha = 1; const t = document.createElement('canvas'); t.width = 1844 * k; t.height = 150;
        const tg = t.getContext('2d'); tg.drawImage(embleme.image, 0, 0, t.width, t.height); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#b08a52'; tg.fillRect(0, 0, t.width, t.height);
        g.drawImage(t, 512 - t.width / 2, 120); carteTex.needsUpdate = true; ask(); };
      if (img && img.complete) peindre(); else embleme.addEventListener?.('load', peindre); setTimeout(() => embleme.image && embleme.image.complete && peindre(), 600);
    }
    const papier = garde(new THREE.MeshStandardMaterial({ map: carteTex, roughness: .8 }));
    const g = garde(new THREE.BoxGeometry(.084, .0008, .056));
    const m = new THREE.Mesh(g, [garde(new THREE.MeshStandardMaterial({ color: '#efe6d6' })), garde(new THREE.MeshStandardMaterial({ color: '#efe6d6' })), papier, papier, garde(new THREE.MeshStandardMaterial({ color: '#efe6d6' })), garde(new THREE.MeshStandardMaterial({ color: '#efe6d6' }))]);
    m.castShadow = m.receiveShadow = true;
    m.position.set(c.w / 2 - .02, .0005, c.d / 2 + .05); m.rotation.y = -.16;
    return m;
  }
  // le ruban : un satin champagne, dénoué, qui serpente sur la table
  function ruban(c) {
    const x0 = -c.w / 2, z0 = c.d / 2;
    const courbe = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0 - .07, 0, -c.d * .1), new THREE.Vector3(x0 - .03, 0, z0 + .005), new THREE.Vector3(x0 + .02, 0, z0 + .035),
      new THREE.Vector3(x0 + .075, 0, z0 + .03), new THREE.Vector3(x0 + .11, 0, z0 + .055), new THREE.Vector3(x0 + .09, 0, z0 + .085), new THREE.Vector3(x0 + .03, 0, z0 + .09)]);
    const N = 120, larg = .0125, pos = [], nor = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, p = courbe.getPointAt(u), tg = courbe.getTangentAt(u), side = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
      const tw = Math.sin(u * Math.PI * 3) * .5;               // le satin se vrille un peu
      const s = side.clone().multiplyScalar(Math.cos(tw) * larg / 2), up = Math.sin(tw) * larg / 2;
      const y = .0006 + Math.abs(up) + .0015 * Math.max(0, Math.sin(u * Math.PI * 2.2));
      pos.push(p.x - s.x, y - up, p.z - s.z, p.x + s.x, y + up, p.z + s.z);
      nor.push(0, 1, 0, 0, 1, 0); uv.push(u, 0, u, 1);
      if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = garde(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, garde(new THREE.MeshPhysicalMaterial({ color: '#d9bd8a', roughness: .35, metalness: .15, sheen: 1, sheenColor: new THREE.Color('#fff2d4'), sheenRoughness: .3, side: THREE.DoubleSide })));
    m.castShadow = m.receiveShadow = true;
    return m;
  }

  // cadrage : de trois quarts, en plongée ; le coffret remplit la largeur, le couvercle ouvert dans le haut
  function cadrer() {
    const w = el.clientWidth || 600, h = el.clientHeight || 600;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const larg = (camera.userData.w || .25) + (camera.aspect < 1 ? .03 : .16), haut = .2;
    const fov = THREE.MathUtils.degToRad(camera.fov), dist = Math.max(haut / 2 / Math.tan(fov / 2), larg / 2 / Math.tan(fov / 2) / camera.aspect) * 1.02;
    const el_ = THREE.MathUtils.degToRad(mobile ? 26 : 24), az = rot.y;
    camera.position.set(Math.sin(az) * Math.cos(el_) * dist, Math.sin(el_) * dist + .04, Math.cos(az) * Math.cos(el_) * dist);
    camera.lookAt(0, .05, .01);
    camera.updateProjectionMatrix(); ask();
  }

  // flacons
  let gltf, parfums, etiquettes = {};
  const etiquette = h => etiquettes[h] ||= tex.loadAsync(`${DIR}labels/${h}.png`).then(t => {
    t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8; return garde(t);
  });
  function flacon30(h) {
    const f = gltf.scene.clone(true), mats = new Map();
    f.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = false;
      const nom = o.material.name;
      if (!mats.has(nom)) mats.set(nom, garde(o.material.clone()));
      o.material = mats.get(nom);
      if (nom === 'Serigraphie') { o.castShadow = false; o.renderOrder = 5; }
    });
    const mat = Object.fromEntries(mats);
    for (const m of [mat.Verre, mat.VerreSocle]) if (m) Object.assign(m, { roughness: 0, metalness: 0, transmission: 1, ior: 1.5, thickness: m === mat.VerreSocle ? .02 : .014,
      specularIntensity: 1, dispersion: .3, side: THREE.FrontSide, envMapIntensity: 1 });
    Object.assign(mat.Jus, { roughness: 0, metalness: 0, transmission: 1, ior: 1.36, thickness: .025, side: THREE.DoubleSide, envMapIntensity: .6 });
    Object.assign(mat.Or, { metalness: 1, roughness: .08, envMapIntensity: 1.15 });
    mat.Or.color.setRGB(.95, .83, .70, THREE.SRGBColorSpace);
    const plast = garde(new THREE.MeshStandardMaterial({ roughness: .25, transparent: true, opacity: .35 }));
    const label = mat.Serigraphie;
    Object.assign(label, { transparent: true, depthWrite: false, alphaTest: .02, metalness: .35, roughness: .3, envMapIntensity: 1.2 });
    label.color.setRGB(1, .95, .86, THREE.SRGBColorSpace); label.emissive.setRGB(.8, .74, .62).multiplyScalar(.12);
    // (un nœud à plusieurs primitives, comme le verre et son socle, est un groupe : on agit sur le nœud, pas sur le maillage)
    const noeud = n => f.getObjectByName(n);
    const peindre = (o, m) => o?.traverse(x => { if (x.isMesh) x.material = m; });
    for (const n of ['Virole', 'Col', 'Poussoir', 'Capot']) { peindre(noeud(n), mat.Or); if (noeud(n)) noeud(n).position.y = DESCEND; }
    if (noeud('Tige')) { peindre(noeud('Tige'), plast); noeud('Tige').position.y = DESCEND; }
    for (const n of ['Verre', 'Jus', 'TubePlongeur']) noeud(n)?.scale.set(K30.x, K30.y, K30.z);
    peindre(noeud('TubePlongeur'), plast);
    // l'étiquette garde ses proportions (le texte ne s'écrase pas) : réduite, recentrée sur le verre du 30 ml
    const et = noeud('Etiquette'); if (et) { const k = .8; et.scale.setScalar(k); et.position.set(0, .039 - .0645 * k, .024 * K30.z + .0003 - .024 * k); }
    // emblème gravé sur le dessus du capot
    const cap = f.getObjectByName('Capot');
    if (cap) {
      cap.geometry.computeBoundingBox(); const bb = cap.geometry.boundingBox, eh = .026;
      const e = new THREE.Mesh(garde(new THREE.PlaneGeometry(eh * 1844 / 2080, eh)), garde(new THREE.MeshStandardMaterial({ map: embleme, color: 0x3b271a, metalness: .5, roughness: .55,
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })));
      e.rotation.x = -Math.PI / 2; e.renderOrder = 5; e.position.set(0, bb.max.y + .00001, 0); cap.add(e);
    }
    // teinte du parfum : verre teinté ou jus coloré (parfums.json, comme la visionneuse)
    const p = parfums[h];
    if (p) {
      const jus = new THREE.Color().setRGB(...p.jus, THREE.SRGBColorSpace), verre = new THREE.Color().setRGB(...p.verre, THREE.SRGBColorSpace), teinte = p.verre.some(c => c < .95);
      const glass = mat.Verre, socle = mat.VerreSocle;
      glass.attenuationColor.copy(verre).lerp(jus, teinte ? .2 : .5); glass.attenuationDistance = teinte ? .03 : .06;
      if (teinte) glass.color.copy(jus).lerp(verre, .35).lerp(new THREE.Color(1, 1, 1), .3); else glass.color.set(1, 1, 1).lerp(glass.attenuationColor, .4);
      if (socle) { socle.attenuationColor.copy(glass.attenuationColor); socle.color.copy(glass.color); socle.attenuationDistance = glass.attenuationDistance * 1.6; }
      mat.Jus.attenuationColor.copy(jus); mat.Jus.attenuationDistance = teinte ? .06 : .036; mat.Jus.color.set(1, 1, 1);
      plast.color.copy(jus).lerp(new THREE.Color(1, 1, 1), .3);
    }
    etiquette(h).then(t => { label.map = label.emissiveMap = t; label.needsUpdate = true; ask(); }).catch(() => {});
    f.userData = { h, mats: [...mats.values(), plast] };
    f.traverse(o => { o.userData.h = h; });
    return f;
  }

  // l'état : un flacon par alvéole ; chacun a sa course (descente, remontée)
  let places = [];                                           // [{ h, obj, t0, dir }]
  const anims = new Set();
  function poser(picks, n) {
    if (n !== cadre.n) {                                     // autre format : nouveau coffret, les flacons y retombent
      places.forEach(p => p && flacons.remove(p.obj)); places = [];
      construire(n);
    }
    // retirer ce qui n'est plus choisi
    places.forEach((p, i) => { if (p && picks[i] !== p.h) { p.dir = -1; p.t0 = performance.now(); anims.add(p); places[i] = null; } });
    picks.forEach((h, i) => {
      if (i >= n || (places[i] && places[i].h === h)) return;
      const obj = flacon30(h);
      obj.position.set((i - (n - 1) / 2) * PAS, FOND + .0006, 0);
      obj.rotation.y = 0;
      flacons.add(obj);
      const p = { h, obj, dir: 1, t0: performance.now() + (calme ? 0 : 60), x: obj.position.x };
      places[i] = p; anims.add(p); pas(p, calme ? 1 : 0);
    });
    numeros.forEach((c, i) => { c.visible = !places[i]; });
    renderer.shadowMap.needsUpdate = true;
    boucle();
  }
  const DUREE = 820;
  function pas(p, k) {                                       // k : 0 → 1 le long de la course
    const o = p.obj;
    if (p.dir > 0) {
      const e = ease(k);
      o.position.y = FOND + .0006 + (1 - e) * .11;
      o.rotation.y = (1 - e) * .9;
      o.rotation.z = Math.sin(k * Math.PI) * .05;
      o.visible = true;
    } else {
      const e = easeIO(k);
      o.position.y = FOND + .0006 + e * .12;
      o.rotation.y = -e * .6;
      o.scale.setScalar(1 - e * .25);
      o.traverse(m => { if (m.isMesh) { m.material.transparent = true; m.material.opacity = 1 - e; } });
    }
  }

  // un peu de vie : on fait pivoter le coffret au doigt (± 28°) ; il revient doucement
  const rot = { y: -.18, cible: -.18 };
  let tirage = null, bouge = false;
  canvas.addEventListener('pointerdown', e => { tirage = { x: e.clientX, y0: rot.cible }; bouge = false; });
  addEventListener('pointermove', e => {
    if (!tirage) return; const dx = (e.clientX - tirage.x) / (el.clientWidth || 600);
    if (Math.abs(dx) > .01) bouge = true;
    rot.cible = Math.max(-.5, Math.min(.5, tirage.y0 + dx * 1.6)); boucle();
  });
  addEventListener('pointerup', e => {
    if (!tirage) return; tirage = null;
    if (!bouge) choisir(e);
  });
  canvas.style.touchAction = 'pan-y';
  // toucher un flacon le retire
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  function choisir(e) {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(flacons.children, true)[0];
    if (hit && hit.object.userData.h) opts.onRemove?.(hit.object.userData.h);
  }
  canvas.addEventListener('pointermove', e => {
    if (tirage) return;
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    canvas.style.cursor = ray.intersectObjects(flacons.children, true).length ? 'pointer' : 'grab';
  });

  // rendu à la demande
  let raf = 0, visible = true;
  function ask() { if (!raf && !disposed) raf = requestAnimationFrame(frame); }
  function boucle() { ask(); }
  function frame(now) {
    raf = 0; if (disposed) return;
    let encore = false;
    for (const p of anims) {
      const k = Math.min(1, Math.max(0, (now - p.t0) / DUREE));
      pas(p, k);
      if (k >= 1) { anims.delete(p); if (p.dir < 0) { flacons.remove(p.obj); } }
      else encore = true;
    }
    if (Math.abs(rot.y - rot.cible) > .0005) { rot.y += (rot.cible - rot.y) * .14; cadrer(); encore = true; }
    renderer.shadowMap.needsUpdate = true;
    if (visible) renderer.render(scene, camera);
    if (encore) ask();
  }
  const ro = new ResizeObserver(() => cadrer()); ro.observe(el);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ask(); }); io.observe(el);

  construire(voulu.n);
  if (/debug3d/.test(location.search)) window.__coffret = { scene, ask, renderer };
  const ready = ressources().then(([g, p]) => {
    if (disposed) return;
    gltf = g; parfums = p;
    new RGBELoader().loadAsync(DIR + 'studio.hdr').then(hd => {
      if (disposed) return;
      const old = scene.environment; scene.environment = pmrem.fromEquirectangular(hd).texture; hd.dispose(); old.dispose();
      scene.environmentIntensity = .75; ask();
    }).catch(() => {});
    poser(voulu.picks, voulu.n);
    renderer.render(scene, camera);
  });

  return {
    ready,
    set(picks, n) { voulu = { picks: [...picks], n }; if (gltf) poser(voulu.picks, n); else if (n !== cadre.n) construire(n); },
    dispose() {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      geomCoffret.forEach(g => g.dispose()); jetables.forEach(x => x.dispose?.()); pmrem.dispose(); renderer.dispose(); canvas.remove();
    }
  };
}
