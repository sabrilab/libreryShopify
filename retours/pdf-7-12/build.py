"""PDF « Vos retours du 7 décembre, appliqués » (LIBRERY) : offre bougie Milky masquée, textes du coffret à composer.

1. captures avant / après (PNG ×2) dans shots/ : avant = branche de Noël d'avant (claude/project-thread-b0cp1a),
   après = PR 5 (claude/project-thread-suii7e), chacune servie en local
2. python3 build.py  → img/ + retours.html
3. node render.cjs   → LIBRERY-retours-7-decembre.pdf

Même écriture que retours/pdf (livraison/livraison.css + retours/pdf/retours.css), pages 1600 × 900."""
import html, pathlib, re, sys
from PIL import Image

root = pathlib.Path(__file__).parent
SHOTS = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'shots'
LIV = root.parent.parent / 'livraison'
URL = 'https://librery-refonte.vercel.app'
(root / 'img').mkdir(exist_ok=True)
esc = html.escape


def img(name, box=None, maxw=1800):
    """box en px de la capture (×2) ; enregistre img/<name>.jpg et rend (chemin, taille)"""
    im = Image.open(SHOTS / f'{name}.png').convert('RGB')
    if box: im = im.crop(box)
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    out = f'img/{name}.jpg'; im.save(root / out, quality=88)
    return out, im.size


SH = {}
for s in ('avant', 'apres'):
    SH[f'annonce-{s}'] = img(f'{s}-annonce', maxw=1600)
    SH[f'bande-{s}'] = img(f'{s}-bande', maxw=1600)
    SH[f'cadeaux-{s}'] = img(f'{s}-cadeaux', maxw=1400)
    SH[f'coffret-section-{s}'] = img(f'{s}-coffret-section', box=(300, 40, 2580, 465 if s == 'avant' else 415), maxw=1600)
    SH[f'pdp-box-{s}'] = img(f'{s}-pdp-box', box=(0, 100, 1120, 900))
    SH[f'story-{s}'] = img(f'{s}-story', box=(440, 0, 2100, Image.open(SHOTS / f'{s}-story.png').height))
SH['cover-desk'] = img('cover-desk', maxw=1800)
SH['cover-phone'] = img('cover-phone', maxw=780)

LOGO = (LIV / 'img/logo.svg').read_text()
pages = []


def page(body, cls='', num=True):
    n = len(pages) + 1
    chrome = f'<div class="foot"><span>LIBRERY · Vos retours du 7 décembre</span><span>{n:02d}</span></div>' if num else ''
    pages.append(f'<section class="pg {cls}">{chrome}{body}</section>')


def head(n, t, sub=''):
    return f'<header class="hd"><span class="hd__n">{n}</span><h2>{t}</h2><p>{sub}</p></header>'


def browser(im, x, y, w, href='/'):
    return f'''<a class="br" href="{URL}{href}" style="left:{x}px;top:{y}px;width:{w}px;font-size:{w / 1000 * 16:.2f}px"><span class="br__bar"><i></i><i></i><i></i>
      <span class="br__url">librery-refonte.vercel.app</span></span><span class="br__scr"><img src="{im}"></span></a>'''


def phone(im, x, y, outer, href='/'):
    inner = outer / (1 + 2 * 9 / 290)
    return f'<a class="ph" href="{URL}{href}" style="left:{x}px;top:{y}px;width:{inner:.1f}px;font-size:{inner / 290 * 16:.2f}px"><span class="ph__scr"><img src="{im}"><span class="ph__island"></span></span></a>'


def shot(key, label, href='', note=''):
    path, (w, h) = SH[key]
    tag = 'a' if label == 'Avant' else 'b'
    inner = f'<img src="{path}" style="aspect-ratio:{w}/{h}">'
    box = f'<a class="sh__img" href="{URL}{href}">{inner}</a>' if href and label != 'Avant' else f'<span class="sh__img">{inner}</span>'
    return f'<figure class="sh"><figcaption><b class="tag tag--{tag}">{label}</b>{f"<span>{note}</span>" if note else ""}</figcaption>{box}</figure>'


def pair(k, href='', notes=('', ''), cls=''):
    return f'<div class="pair {cls}">{shot(k + "-avant", "Avant", note=notes[0])}{shot(k + "-apres", "Après", href=href, note=notes[1])}</div>'


def done(items):
    return '<ul class="done">' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'


def change(n, title, sub, body, items, extra=''):
    page(head(n, title, sub) + f'''<div class="ch">
      <aside class="ch__side">{done(items)}{extra}</aside>
      <div class="ch__main">{body}</div></div>''')


# ---------------------------------------------------------------- couverture
page(f'''
  <div class="cover">
    <p class="kick">Site internet · 7 décembre 2026</p>
    <div class="cover__mark">{LOGO}</div>
    <p class="cover__sub">Vos retours,<br>appliqués.</p>
    <p class="cover__lead">L’offre sur la bougie Milky mise de côté le temps du stock, et vos nouveaux textes pour le coffret à composer. Chaque écran avant et après.</p>
    <a class="cta" href="{URL}/offres-noel">Voir le site <span>↗</span></a>
  </div>
  {browser(SH['cover-desk'][0], 640, 205, 830, '/offres-noel')}
  {phone(SH['cover-phone'][0], 1290, 300, 236, '/produit?p=coffret-noel')}''', 'dark', num=False)

# ---------------------------------------------------------------- en un coup d'œil
page(f'''<div class="glance">
  <div><p class="kick">En un coup d’œil</p><h1>Deux corrections,<br>déjà en ligne.</h1>
    <p class="lead">Le reste du site, validé, ne change pas.</p></div>
  <div><ol class="toc">
    <li><span>01</span><div>L’offre « bougie Milky offerte » masquée<em>Pas encore en stock : elle revient d’un simple réglage</em></div></li>
    <li><span>02</span><div>Les cadeaux de la maison, sans la bougie<em>Page des offres de Noël</em></div></li>
    <li class="sep"><span>03</span><div>Le coffret à composer : vos textes<em>Page des offres de Noël</em></div></li>
    <li><span>04</span><div>La fiche du coffret de Noël : vos textes<em>Titre, sous-titre et description</em></div></li>
  </ol></div></div>''')

# ---------------------------------------------------------------- bougie
change('01', 'L’offre sur la bougie, mise de côté', 'Barre d’annonce et bande des offres',
       f'''<div class="pair pair--stack">{shot("annonce-avant", "Avant", note="Barre d’annonce, en haut de chaque page")}{shot("annonce-apres", "Après", href="/")}</div>
       <div class="pair pair--stack">{shot("bande-avant", "Avant", note="Les offres de Noël")}{shot("bande-apres", "Après", href="/offres-noel")}</div>''',
       ['« La bougie Milky offerte dès 300 € » n’apparaît plus nulle part : barre d’annonce, page des offres, panier.',
        'Restent le −10 % avec le code CHRISTMAS10 et le 10 ml offert dès 150 €.',
        'Rien n’est supprimé : l’offre revient telle quelle dès que la bougie est en stock.'])

change('02', 'Les cadeaux de la maison', 'Page des offres de Noël',
       pair('cadeaux', '/offres-noel'),
       ['La tuile de la bougie est retirée ; celle du 10 ml offert prend toute la hauteur.',
        'Le texte d’introduction ne parle plus que du 10 ml offert dès 150 €.',
        'La fiche de la bougie (45 €) reste visible dans la page Offrir.'])

# ---------------------------------------------------------------- coffret
change('03', 'Le coffret à composer', 'Page des offres de Noël',
       f'<div class="pair pair--stack pair--big">{shot("coffret-section-avant", "Avant")}{shot("coffret-section-apres", "Après", href="/offres-noel#coffret")}</div>',
       ['Titre : « Parce que chaque histoire mérite son propre écrin. »',
        'Sous-titre : « Composez votre coffret en associant les extraits de parfum de votre choix. »'])

change('04', 'La fiche du coffret de Noël', 'Accroche et description',
       f'''<div class="pair">{shot("pdp-box-avant", "Avant")}{shot("pdp-box-apres", "Après", href="/produit?p=coffret-noel")}</div>
       <div class="pair pair--stack">{shot("story-apres", "Après", href="/produit?p=coffret-noel", note="La description, sous la fiche")}</div>''',
       ['Le sous-titre devient l’accroche, sous le nom du coffret.',
        'Le titre ouvre la description, plus bas sur la fiche.',
        'La description reprend votre texte mot pour mot, en deux paragraphes.'])

# ---------------------------------------------------------------- fin
page(f'''<div style="position:absolute;left:110px;top:240px;width:760px">
    <p class="kick">C’est en ligne</p>
    <h1 style="font-family:var(--display);font-weight:400;font-size:58px;line-height:1.04;margin:0 0 54px">Tout est visible<br>sur le site.</h1>
    <a class="cta cta--big" href="{URL}/offres-noel">Voir les offres de Noël <span>↗</span></a>
    <p class="cover__url">librery-refonte.vercel.app</p>
  </div>''', 'dark', num=False)

NNBSP, NBSP = ' ', ' '


def typo(t):
    t = re.sub(r'«\s+', '«' + NNBSP, t)
    t = re.sub(r'\s+»', NNBSP + '»', t)
    t = re.sub(r'\s+([:;?!])', NNBSP + r'\1', t)
    t = re.sub(r'(\d) (ml|h|€|%|s)\b', r'\1' + NBSP + r'\2', t)
    t = re.sub(r'(\d) €', r'\1' + NBSP + '€', t)
    t = t.replace('−10 %', '−10' + NBSP + '%')
    return t


body = re.sub(r'>([^<]+)<', lambda m: '>' + typo(m.group(1)) + '<', ''.join(pages))
css = (LIV / 'livraison.css').read_text() + (root.parent / 'pdf' / 'retours.css').read_text() + '''
.pair--stack .sh__img img { max-height: 210px; }
.ch__main { justify-content: flex-start; }
.pair--stack.pair--big .sh__img img { max-height: 290px; }'''
doc = f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>LIBRERY — Vos retours du 7 décembre</title>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{body}</body></html>'''
(root / 'retours.html').write_text(doc, encoding='utf8')
print(len(pages), 'pages')
