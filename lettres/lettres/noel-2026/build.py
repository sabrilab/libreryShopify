# Construit la newsletter « Noël chez LIBRERY » (v2, lettre de la maison).
# Usage : python3 build.py [base_url_images]   (par défaut : images/ relatif, pour l'aperçu)
import sys
IMG = (sys.argv[1].rstrip('/') + '/') if len(sys.argv) > 1 else 'images/'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/mnt/project-files/newsletter-noel-2026/newsletter-noel.html'
SITE = 'https://libreryparfum.com'
UTM = 'utm_source=newsletter&utm_medium=email&utm_campaign=noel-2026'

def u(path):
    return f'{SITE}{path}{"&" if "?" in path else "?"}{UTM}'

PAPER, PAPER2, INK, GOLD, NAVY, MUTED, BODY = '#f8f5ef', '#f1ece3', '#2f2b28', '#b7916a', '#1f2f4a', '#6b635c', '#4a443f'
SD = "'Libre Caslon Display','Libre Caslon Text',Georgia,'Times New Roman',serif"
SE = "'Libre Caslon Text',Georgia,'Times New Roman',serif"
SA = "'Hanken Grotesk','Helvetica Neue',Helvetica,Arial,sans-serif"

def eyebrow(t, color=GOLD, mb=16):
    return f'<p style="margin:0 0 {mb}px;font-family:{SA};font-size:11px;line-height:16px;letter-spacing:2.8px;text-transform:uppercase;color:{color};">{t}</p>'

def chapitre(num, titre, color=GOLD):
    # « Chapitre I » entre deux filets dorés, comme les folios du catalogue
    return f'''<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 18px;"><tr>
<td width="34" style="border-top:1px solid {color};font-size:0;line-height:0;">&nbsp;</td>
<td style="padding:0 14px;font-family:{SE};font-style:italic;font-size:15px;line-height:15px;color:{color};white-space:nowrap;">{num}</td>
<td width="34" style="border-top:1px solid {color};font-size:0;line-height:0;">&nbsp;</td></tr></table>
{eyebrow(titre, color, 18)}'''

def h(t, size=38, lh=42, color=INK, cls='h2', mb=20):
    return f'<h2 class="{cls}" style="margin:0 0 {mb}px;font-family:{SD};font-weight:400;font-size:{size}px;line-height:{lh}px;color:{color};">{t}</h2>'

def em(t):
    return f'<em style="font-family:{SE};font-style:italic;">{t}</em>'

def p(t, size=16, lh=27, color=BODY, mb=0, align=None):
    a = f'text-align:{align};' if align else ''
    return f'<p style="margin:0 0 {mb}px;font-family:{SE};font-size:{size}px;line-height:{lh}px;color:{color};{a}">{t}</p>'

def small(t, color=MUTED, mb=0, size=13, lh=21):
    return f'<p style="margin:0 0 {mb}px;font-family:{SA};font-size:{size}px;line-height:{lh}px;color:{color};">{t}</p>'

def btn(t, href, dark=True):
    bg, fg, bd = (INK, PAPER, INK) if dark else ('transparent', INK, INK)
    return f'''<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr>
<td align="center" bgcolor="{bg if dark else ''}" style="{'background:'+bg+';' if dark else ''}border:1px solid {bd};">
<a href="{u(href)}" target="_blank" style="display:inline-block;padding:17px 34px;font-family:{SA};font-size:12px;line-height:12px;letter-spacing:2px;text-transform:uppercase;color:{fg};text-decoration:none;">{t}</a></td></tr></table>'''

def btn_light(t, href):
    return f'''<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr>
<td align="center" style="border:1px solid {GOLD};">
<a href="{u(href)}" target="_blank" style="display:inline-block;padding:17px 34px;font-family:{SA};font-size:12px;line-height:12px;letter-spacing:2px;text-transform:uppercase;color:{PAPER};text-decoration:none;">{t}</a></td></tr></table>'''

def lien(t, href, color=INK):
    return f'<a href="{u(href)}" target="_blank" style="font-family:{SA};font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:{color};text-decoration:none;border-bottom:1px solid {color};padding-bottom:3px;">{t}</a>'

def img(src, alt, href=None, w=600, extra=''):
    tag = f'<img src="{IMG}{src}" width="{w}" alt="{alt}" style="width:100%;max-width:{w*2}px;height:auto;display:block;border:0;{extra}">'
    return f'<a href="{u(href)}" target="_blank" style="display:block;">{tag}</a>' if href else tag

def rule(color='#e3dccf', pad='0 48px'):
    return f'<tr><td class="pad" style="padding:{pad};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid {color};font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>'

# ---------- Contenu ----------
SKIN = [('Vanilla Plum', 'Prune · Cuir · Vanille'), ('Magnetic Flowers', 'Sésame · Tubéreuse · Santal'), ('Tonka Love', 'Cardamome · Tonka · Cèdre')]
SUMMER = [('Hot Sand', 'Jasmin · Chocolat blanc · Santal'), ('Mango Wave', 'Mangue · Framboise · Ambre'), ('Sun Ice', 'Cassis · Pistache grillée · Vanille'),
          ('Palmeira', 'Framboise · Violette · Praline'), ('Ambert Sunset', 'Abricot · Iris · Cuir · Ambre')]

def liste(titre, items):
    rows = ''.join(f'''<tr><td style="padding:11px 0;border-top:1px solid #e3dccf;">
<p style="margin:0;font-family:{SE};font-size:17px;line-height:22px;color:{INK};">{n}</p>
<p style="margin:3px 0 0;font-family:{SA};font-size:12px;line-height:18px;color:{MUTED};">{k}</p></td></tr>''' for n, k in items)
    return f'''{eyebrow(titre, GOLD, 10)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{rows}</table>'''

DIX = [('hot-sand', 'Hot Sand', 'Jasmin · Chocolat blanc · Santal', 'Pour qui aime le soleil en plein hiver'),
       ('tonka-love', 'Tonka Love', 'Cardamome · Tonka · Cèdre', 'Pour qui cherche une chaleur boisée'),
       ('magnetic-flowers', 'Magnetic Flowers', 'Sésame · Tubéreuse · Santal', 'Pour qui ne résiste pas aux fleurs blanches'),
       ('vanilla-plum', 'Vanilla Plum', 'Prune · Cuir · Vanille', 'Pour qui veut une douceur qui reste')]

def carte_dix(handle, nom, notes, pour, side):
    pad = 'padding:0 8px 0 0;' if side == 'l' else 'padding:0 0 0 8px;'
    return f'''<td class="col2 {'col2-l' if side=='l' else 'col2-r'}" width="50%" valign="top" style="{pad}">
{img(f'12-dix-{handle}.jpg', f'{nom}, flacon 10 ml et son étui', f'/products/{handle}?fmt=10', 260, 'background:#efecf0;')}
<p style="margin:16px 0 4px;font-family:{SE};font-size:19px;line-height:24px;color:{INK};">{nom}</p>
<p style="margin:0 0 8px;font-family:{SA};font-size:12px;line-height:18px;color:{MUTED};">{notes}</p>
<p style="margin:0 0 30px;font-family:{SE};font-style:italic;font-size:14px;line-height:20px;color:{GOLD};">{pour}</p>
</td>'''

SERVICES = [('L’emballage cadeau', 'Papier noir à motifs or, ruban de satin imprimé LIBRERY, noué à la main à Paris. 10&nbsp;€ par flacon.'),
            ('Deux échantillons offerts', 'Avec chaque flacon 100&nbsp;ml, 30&nbsp;ml ou coffret, à choisir dans la bibliothèque.'),
            ('Livraison offerte', 'Dès 100&nbsp;€ en France, Belgique, Allemagne, Luxembourg et Pays-Bas. Expédition soignée depuis Paris.')]

services_rows = ''.join(f'''<tr><td style="padding:16px 0;border-top:1px solid #ddd4c6;">
<p style="margin:0 0 4px;font-family:{SE};font-size:18px;line-height:23px;color:{INK};">{t}</p>
<p style="margin:0;font-family:{SA};font-size:13px;line-height:20px;color:{MUTED};">{d}</p></td></tr>''' for t, d in SERVICES)

PRE = 'Le coffret rouge à composer, le nouveau 10 ml, et −10 % avec le code CHRISTMAS10 jusqu’au 31 décembre.'

html = f'''<!DOCTYPE html>
<html lang="fr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>Un chapitre à offrir · LIBRERY</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
<style>
  :root {{ color-scheme: light only; supported-color-schemes: light; }}
  body {{ margin:0 !important; padding:0 !important; background:#e9e2d6; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }}
  table, td {{ border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }}
  img {{ -ms-interpolation-mode:bicubic; }}
  a[x-apple-data-detectors] {{ color:inherit !important; text-decoration:none !important; }}
  u + #body a {{ color:inherit; text-decoration:none; }}
  @media (max-width:620px) {{
    .wrap {{ width:100% !important; }}
    .pad {{ padding-left:26px !important; padding-right:26px !important; }}
    .col {{ display:block !important; width:100% !important; box-sizing:border-box !important; padding-left:0 !important; padding-right:0 !important; }}
    .col-gap {{ padding-bottom:34px !important; }}
    .col2 {{ width:50% !important; }}
    .col2-l {{ padding-right:6px !important; }} .col2-r {{ padding-left:6px !important; }}
    .h1 {{ font-size:44px !important; line-height:46px !important; }}
    .h2 {{ font-size:32px !important; line-height:36px !important; }}
    .big {{ font-size:46px !important; line-height:48px !important; }}
    .offre {{ display:block !important; width:100% !important; box-sizing:border-box !important; border-left:0 !important; }}
    .offre-sep {{ border-top:1px solid #d9c7ae !important; }}
    .hide-m {{ display:none !important; }}
    .nav a {{ padding:0 7px !important; letter-spacing:1.4px !important; }}
  }}
</style>
</head>
<body id="body" style="margin:0;padding:0;background:#e9e2d6;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#e9e2d6;">{PRE}{'&#847;&zwnj;&nbsp;' * 60}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#e9e2d6;">
<tr><td align="center" style="padding:28px 0 44px;">

<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:{PAPER};">

  <!-- En-tête sur la nuit : bandeau, logo or, navigation -->
  <tr><td bgcolor="{NAVY}" class="pad" style="background:{NAVY};padding:18px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="font-family:{SA};font-size:10px;line-height:14px;letter-spacing:2.4px;text-transform:uppercase;color:#9fa9bb;">La lettre de la maison</td>
      <td align="right" style="font-family:{SE};font-style:italic;font-size:13px;line-height:14px;color:{GOLD};">Décembre 2026</td>
    </tr></table>
  </td></tr>
  <tr><td bgcolor="{NAVY}" align="center" style="background:{NAVY};padding:34px 0 28px;">
    <a href="{u('/')}" target="_blank"><img src="{IMG}embleme-or.png" width="128" alt="LIBRERY Paris, l’emblème à la clé" style="width:128px;height:auto;display:block;border:0;"></a>
  </td></tr>
  <tr><td bgcolor="{NAVY}" align="center" class="nav" style="background:{NAVY};padding:0 0 4px;font-family:{SA};font-size:11px;line-height:14px;letter-spacing:2px;text-transform:uppercase;">
    <a href="{u('/collections/skin-obsession')}" target="_blank" style="color:#e9e4da;text-decoration:none;padding:0 12px;">Parfums</a><a href="{u('/collections/coffrets')}" target="_blank" style="color:#e9e4da;text-decoration:none;padding:0 12px;">Coffrets</a><a href="{u('/collections/travel-size')}" target="_blank" style="color:#e9e4da;text-decoration:none;padding:0 12px;">Travel Size</a><a href="{u('/pages/offres-noel')}" target="_blank" style="color:{GOLD};text-decoration:none;padding:0 12px;">Noël</a>
  </td></tr>
  <tr><td bgcolor="{NAVY}" align="center" style="background:{NAVY};padding:0;">
    <table role="presentation" width="60" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:34px auto 0;"><tr><td style="border-top:1px solid #3d4c66;font-size:0;line-height:0;">&nbsp;</td></tr></table>
  </td></tr>

  <!-- Ouverture : la nuit sur les toits -->
  <tr><td bgcolor="{NAVY}" align="center" class="pad" style="background:{NAVY};padding:40px 48px 6px;">
    {eyebrow('Noël chez LIBRERY', GOLD, 20)}
    <h1 class="h1" style="margin:0;font-family:{SD};font-weight:400;font-size:56px;line-height:58px;color:{PAPER};">Un chapitre<br>{em('à offrir')}</h1>
  </td></tr>
  <tr><td bgcolor="{NAVY}" style="background:{NAVY};">
    {img('10-hero-nuit.jpg', 'Le coffret de Noël LIBRERY, rouge et noué d’un ruban noir, posé sur un parapet enneigé face aux toits de Paris, à la tombée de la nuit', '/pages/offres-noel')}
  </td></tr>

  <!-- La lettre -->
  <tr><td class="pad" align="center" style="padding:62px 72px 58px;">
    {p('Il y a des cadeaux que l’on déballe, et d’autres que l’on garde. Un parfum appartient aux seconds&nbsp;: il se glisse dans une vie comme un livre sur une étagère, et l’on y revient longtemps après les fêtes.', 18, 31, INK, 22)}
    {p('Cette année, la maison s’habille de rouge. Un coffret à composer avec vos extraits préférés, un nouveau format à glisser dans la poche, et quelques attentions jusqu’au 31&nbsp;décembre.', 16, 27, BODY, 26)}
    <p style="margin:0;font-family:{SE};font-style:italic;font-size:16px;line-height:22px;color:{GOLD};">La maison LIBRERY, Paris</p>
  </td></tr>

  <!-- Les attentions : une carte à double filet -->
  <tr><td class="pad" style="padding:0 40px 64px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid {GOLD};"><tr><td style="padding:5px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{INK}" style="background:{INK};border:1px solid {GOLD};"><tr><td style="padding:34px 0 30px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td align="center" style="padding:0 20px 24px;">{eyebrow('Les attentions de la maison', GOLD, 0)}</td></tr>
        <tr><td>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
            <td class="offre" width="50%" align="center" valign="top" style="padding:4px 20px 22px;">
              <p class="big" style="margin:0 0 10px;font-family:{SD};font-size:50px;line-height:52px;color:{PAPER};">−10&nbsp;%</p>
              <p style="margin:0 0 16px;font-family:{SA};font-size:13px;line-height:20px;color:#cfc6ba;">sur votre commande<br>avec le code</p>
              <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td style="border:1px dashed {GOLD};padding:10px 18px;font-family:{SA};font-size:14px;line-height:14px;letter-spacing:3px;color:{PAPER};">CHRISTMAS10</td></tr></table>
            </td>
            <td class="offre offre-sep" width="50%" align="center" valign="top" style="padding:4px 20px 22px;border-left:1px solid #5a4f47;">
              <p class="big" style="margin:0 0 10px;font-family:{SD};font-size:50px;line-height:52px;color:{PAPER};">10&nbsp;ml</p>
              <p style="margin:0;font-family:{SA};font-size:13px;line-height:20px;color:#cfc6ba;">offert dès 150&nbsp;€ d’achat,<br>au choix parmi les parfums<br>en stock, dans le panier</p>
            </td>
          </tr></table>
        </td></tr>
        <tr><td align="center" style="padding:14px 20px 0;font-family:{SE};font-style:italic;font-size:14px;line-height:20px;color:{GOLD};">Jusqu’au 31 décembre</td></tr>
      </table>
    </td></tr></table>
    </td></tr></table>
  </td></tr>

  <!-- Chapitre I : le coffret -->
  <tr><td align="center" class="pad" style="padding:0 56px 34px;">
    {chapitre('Chapitre I', 'Le coffret de Noël')}
    {h('Composez votre<br>' + em('bibliothèque'))}
    {p('Choisissez trois extraits de parfum 30&nbsp;ml parmi nos huit créations. Ils rejoignent l’écrin rouge de la maison, noué de son ruban noir et accompagné d’une carte de Noël.')}
  </td></tr>
  <tr><td bgcolor="#dad8d9" style="background:#dad8d9;">
    {img('11-coffret-3-grand.jpg', 'Le coffret de Noël LIBRERY, rouge à liserés dorés, noué d’un ruban noir imprimé et d’une étiquette Merry Christmas', '/products/coffret-noel?fmt=3x30')}
  </td></tr>
  <tr><td align="center" class="pad" style="padding:32px 56px 12px;">
    <p style="margin:0 0 4px;font-family:{SE};font-size:22px;line-height:28px;color:{INK};">Le coffret de trois extraits</p>
    {small('3 × 30 ml, au choix · 250&nbsp;€', MUTED, 26, 14, 22)}
    {btn('Composer mon coffret', '/products/coffret-noel?fmt=3x30')}
    <p style="margin:22px 0 0;font-family:{SE};font-style:italic;font-size:14px;line-height:20px;color:{MUTED};">Le grand coffret de cinq extraits arrive très bientôt.</p>
  </td></tr>

  <!-- Les huit parfums -->
  <tr><td class="pad" style="padding:46px 48px 66px;">
    <p style="margin:0 0 26px;text-align:center;font-family:{SE};font-style:italic;font-size:17px;line-height:24px;color:{INK};">Les huit extraits à choisir</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col col-gap" width="50%" valign="top" style="padding:0 16px 0 0;">{liste('Skin Obsession', SKIN)}</td>
      <td class="col" width="50%" valign="top" style="padding:0 0 0 16px;">{liste('Summer Vibes', SUMMER)}</td>
    </tr></table>
  </td></tr>

  <!-- Respiration : la clé dans la neige -->
  <tr><td>{img('06-cle-neige.jpg', 'Le coffret de Noël et une clé ancienne posés dans la neige', '/products/coffret-noel')}</td></tr>

  <!-- Chapitre II : le 10 ml -->
  <tr><td align="center" class="pad" style="padding:64px 60px 40px;">
    {chapitre('Chapitre II', 'Nouveau format')}
    {h('Le 10&nbsp;ml,<br>' + em('l’extrait de poche'))}
    {p('Un fin tube de verre, son bouchon doré gravé du logo, son étui long. Le même extrait de parfum, à glisser dans un sac, un bas de Noël ou une valise.', 16, 27, BODY, 12)}
    {small('40&nbsp;€ · quatre parfums disponibles dès maintenant', MUTED)}
  </td></tr>
  <tr><td class="pad" style="padding:0 32px 22px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>{carte_dix(*DIX[0], 'l')}{carte_dix(*DIX[1], 'r')}</tr>
      <tr>{carte_dix(*DIX[2], 'l')}{carte_dix(*DIX[3], 'r')}</tr>
    </table>
  </td></tr>
  <tr><td align="center" style="padding:0 24px 68px;">{btn('Voir les formats voyage', '/collections/travel-size', dark=False)}</td></tr>

  <!-- Chapitre III : l'art d'offrir -->
  <tr><td bgcolor="{PAPER2}" style="background:{PAPER2};">
    {img('05-emballage.jpg', 'Deux cadeaux emballés dans le papier noir à motifs or LIBRERY, noués d’un ruban de satin', None)}
  </td></tr>
  <tr><td bgcolor="{PAPER2}" align="center" class="pad" style="background:{PAPER2};padding:56px 60px 18px;">
    {chapitre('Chapitre III', 'L’art d’offrir')}
    {h('Chaque histoire<br>' + em('mérite son écrin'))}
  </td></tr>
  <tr><td bgcolor="{PAPER2}" class="pad" style="background:{PAPER2};padding:0 72px 60px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{services_rows}
    <tr><td style="border-top:1px solid #ddd4c6;font-size:0;line-height:0;">&nbsp;</td></tr></table>
  </td></tr>

  <!-- Chapitre IV : le portrait olfactif -->
  <tr><td class="pad" style="padding:64px 48px 64px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col col-gap" width="46%" valign="middle" style="padding:0 28px 0 0;">
        {img('07-bibliotheque.jpg', 'Une main glisse le coffret de Noël sur l’étagère d’une bibliothèque', '/pages/portrait-olfactif', 230)}
      </td>
      <td class="col" width="54%" valign="middle">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;"><tr>
          <td style="padding:0 12px 0 0;font-family:{SE};font-style:italic;font-size:15px;line-height:15px;color:{GOLD};white-space:nowrap;">Chapitre IV</td>
          <td width="34" style="border-top:1px solid {GOLD};font-size:0;line-height:0;">&nbsp;</td></tr></table>
        <p class="h2" style="margin:0 0 16px;font-family:{SD};font-size:34px;line-height:38px;color:{INK};">Vous {em('hésitez&nbsp;?')}</p>
        {p('Quatre questions sur la personne à qui vous l’offrez&nbsp;: la maison dessine son portrait olfactif et vous indique son parfum.', 16, 26, BODY, 22)}
        {lien('Faire son portrait', '/pages/portrait-olfactif')}
      </td>
    </tr></table>
  </td></tr>

  <!-- Fermeture -->
  <tr><td>{img('13-sac-neige.jpg', 'Une silhouette en manteau noir porte un sac LIBRERY dans une rue de Paris sous la neige', '/pages/offres-noel')}</td></tr>
  <tr><td bgcolor="{NAVY}" align="center" class="pad" style="background:{NAVY};padding:56px 56px 58px;">
    <p class="h2" style="margin:0 0 14px;font-family:{SD};font-size:40px;line-height:44px;color:{PAPER};">Joyeuses {em('fêtes')}</p>
    <p style="margin:0 0 30px;font-family:{SE};font-size:16px;line-height:26px;color:#c9cfda;">De toute la maison, à Paris.</p>
    {btn_light('Les offres de Noël', '/pages/offres-noel')}
  </td></tr>

  <!-- Pied -->
  <tr><td bgcolor="{INK}" align="center" class="pad" style="background:{INK};padding:46px 48px 42px;">
    <a href="{u('/')}" target="_blank"><img src="{IMG}logo-cream.png" width="124" alt="LIBRERY Paris" style="width:124px;height:auto;display:block;border:0;"></a>
    <p style="margin:26px 0 0;font-family:{SA};font-size:11px;line-height:18px;letter-spacing:1.8px;text-transform:uppercase;">
      <a href="{u('/collections/skin-obsession')}" target="_blank" style="color:{PAPER};text-decoration:none;">Skin Obsession</a><span style="color:{GOLD};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="{u('/collections/summer-vibes')}" target="_blank" style="color:{PAPER};text-decoration:none;">Summer Vibes</a><span style="color:{GOLD};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="https://www.instagram.com/libreryparfums/" target="_blank" style="color:{PAPER};text-decoration:none;">Instagram</a>
    </p>
    <table role="presentation" width="60" cellpadding="0" cellspacing="0" border="0" style="margin:26px auto;"><tr><td style="border-top:1px solid #5a4f47;font-size:0;line-height:0;">&nbsp;</td></tr></table>
    <p style="margin:0;font-family:{SA};font-size:11px;line-height:18px;color:#9a9087;">
      Offres valables jusqu’au 31 décembre 2026 sur libreryparfum.com. Code CHRISTMAS10 à saisir au paiement&nbsp;; 10&nbsp;ml offert à choisir dans le panier, dans la limite des stocks.<br><br>
      Une question&nbsp;? <a href="mailto:contact@beyindustrie.com" style="color:#cfc6ba;">contact@beyindustrie.com</a><br><br>
      Vous recevez cette lettre car vous êtes inscrit·e à la newsletter LIBRERY.<br>
      <a href="{{{{{{RESEND_UNSUBSCRIBE_URL}}}}}}" style="color:#cfc6ba;">Se désinscrire</a>
    </p>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(html)
print('écrit', OUT, len(html), 'octets')
