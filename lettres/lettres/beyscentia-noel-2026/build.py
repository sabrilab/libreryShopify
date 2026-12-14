# Construit la lettre de Noël de BEYSCENTIA (relais des offres de Noël de Librery, identité Beyscentia).
# Usage : python3 build.py [base_url_images] [sortie] [lien_desinscription]
import sys, pathlib
here = pathlib.Path(__file__).parent
IMG = (sys.argv[1].rstrip('/') + '/') if len(sys.argv) > 1 and sys.argv[1] else 'images/'
OUT = sys.argv[2] if len(sys.argv) > 2 else str(here / 'index.html')
UNSUB = sys.argv[3] if len(sys.argv) > 3 else '#'
SITE = 'https://beyscentia.fr'
UTM = 'utm_source=newsletter&utm_medium=email&utm_campaign=noel-2026-librery'
# Le Coffret de Noël et le 10 ml ne sont pas encore en vente sur Beyscentia (12/12) : liens provisoires vers la collection Librery.
L_NOEL = '/collections/skin-obsession-librery-paris'
L_DIX = '/collections/skin-obsession-librery-paris'
L_DECOUVERTE = '/products/coffret-decouverte-librery-paris'
L_SO = '/collections/skin-obsession-librery-paris'
L_SV = '/collections/summer-vibes-librery-paris'

def u(p):
    return f'{SITE}{p}{"&" if "?" in p else "?"}{UTM}'

IV, IV2, INK, CH, GR, MUT, BODY = '#f4efe7', '#ebe4d8', '#151413', '#b79a6b', '#d8cfc2', '#7a7166', '#3b3631'
BO = "'Bodoni Moda','Didot','Bodoni 72','Times New Roman',serif"
JO = "'Jost','Futura','Helvetica Neue',Arial,sans-serif"

def kick(t, c=CH, mb=18, ls=4):
    return f'<p style="margin:0 0 {mb}px;font-family:{JO};font-weight:400;font-size:11px;line-height:16px;letter-spacing:{ls}px;text-transform:uppercase;color:{c};">{t}</p>'

def num(n, c=CH):
    return f'<p style="margin:0 0 14px;font-family:{BO};font-style:italic;font-size:15px;line-height:18px;color:{c};">N°&nbsp;{n:02d}</p>'

def h(t, size=40, lh=44, c=INK, cls='h2', mb=18, align='left'):
    return f'<h2 class="{cls}" style="margin:0 0 {mb}px;font-family:{BO};font-weight:400;font-size:{size}px;line-height:{lh}px;color:{c};text-align:{align};">{t}</h2>'

def it(t):
    return f'<em style="font-family:{BO};font-style:italic;">{t}</em>'

def p(t, size=15, lh=25, c=BODY, mb=0, align='left', w=300):
    return f'<p style="margin:0 0 {mb}px;font-family:{JO};font-weight:{w};font-size:{size}px;line-height:{lh}px;color:{c};text-align:{align};">{t}</p>'

def btn(t, href, dark=True, align='left'):
    bg, fg = (INK, IV) if dark else (IV, INK)
    return f'''<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="{align}" style="margin:0 {'auto' if align=='center' else '0'};"><tr><td bgcolor="{bg}" style="background:{bg};border-radius:40px;">
<a href="{u(href)}" target="_blank" style="display:inline-block;padding:15px 30px;font-family:{JO};font-weight:400;font-size:11px;line-height:12px;letter-spacing:3px;text-transform:uppercase;color:{fg};text-decoration:none;">{t}</a></td></tr></table>'''

def btn_line(t, href, c=IV, align='left'):
    return f'''<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="{align}" style="margin:0 {'auto' if align=='center' else '0'};"><tr><td style="border:1px solid {c};border-radius:40px;">
<a href="{u(href)}" target="_blank" style="display:inline-block;padding:15px 30px;font-family:{JO};font-weight:400;font-size:11px;line-height:12px;letter-spacing:3px;text-transform:uppercase;color:{c};text-decoration:none;">{t}</a></td></tr></table>'''

def lien(t, href, c=INK):
    return f'<a href="{u(href)}" target="_blank" style="font-family:{JO};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:{c};text-decoration:none;border-bottom:1px solid {CH};padding-bottom:4px;">{t}&nbsp;&nbsp;→</a>'

def img(src, alt, href=None, w=600, extra=''):
    t = f'<img src="{IMG}{src}" width="{w}" alt="{alt}" style="width:100%;max-width:{w*2}px;height:auto;display:block;border:0;{extra}">'
    return f'<a href="{u(href)}" target="_blank" style="display:block;">{t}</a>' if href else t

def hair(c=GR):
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid {c};font-size:0;line-height:0;">&nbsp;</td></tr></table>'

DIX = [('hot-sand', 'Hot Sand'), ('tonka-love', 'Tonka Love'), ('magnetic-flowers', 'Magnetic Flowers'), ('vanilla-plum', 'Vanilla Plum')]
dix_cells = ''.join(f'''<td class="q4" width="25%" valign="top" style="padding:0 5px;">
{img(f'12-dix-{h_}.jpg', f'{n}, 10 ml et son étui', L_DIX, 130, 'background:#efecf0;border-radius:4px;')}
<p style="margin:10px 0 0;font-family:{BO};font-size:15px;line-height:19px;color:{INK};text-align:center;">{n}</p></td>''' for h_, n in DIX)

PRE = 'Notre sélection de Noël : le coffret rouge de Librery, le nouveau 10 ml et −10 % jusqu’au 31 décembre.'

html = f'''<!DOCTYPE html>
<html lang="fr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light only">
<title>Notre sélection de Noël · Beyscentia</title>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  body {{ margin:0 !important; padding:0 !important; background:#dcd5c9; -webkit-text-size-adjust:100%; }}
  table, td {{ border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }}
  a[x-apple-data-detectors] {{ color:inherit !important; text-decoration:none !important; }}
  @media (max-width:620px) {{
    .wrap {{ width:100% !important; }}
    .pad {{ padding-left:26px !important; padding-right:26px !important; }}
    .col {{ display:block !important; width:100% !important; box-sizing:border-box !important; padding-left:0 !important; padding-right:0 !important; }}
    .col-gap {{ padding-bottom:28px !important; }}
    .h1 {{ font-size:46px !important; line-height:48px !important; }}
    .h2 {{ font-size:32px !important; line-height:36px !important; }}
    .tag {{ display:block !important; width:100% !important; box-sizing:border-box !important; padding:0 !important; }}
    .tag-gap {{ padding:0 0 14px 0 !important; }}
    .q4 {{ display:inline-block !important; width:48% !important; box-sizing:border-box !important; padding:0 4px 16px !important; }}
    .nav a {{ padding:0 6px !important; letter-spacing:2px !important; }}
  }}
</style>
</head>
<body style="margin:0;padding:0;background:#dcd5c9;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#dcd5c9;">{PRE}{'&#847;&zwnj;&nbsp;' * 60}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#dcd5c9;"><tr><td align="center" style="padding:28px 0 44px;">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:{IV};">

  <!-- Bandeau -->
  <tr><td bgcolor="{INK}" class="pad" style="background:{INK};padding:12px 30px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="font-family:{JO};font-size:10px;line-height:14px;letter-spacing:3px;text-transform:uppercase;color:{GR};">Édition de Noël</td>
      <td align="right" style="font-family:{JO};font-size:10px;line-height:14px;letter-spacing:3px;text-transform:uppercase;color:{CH};">Jusqu’au 31.12</td>
    </tr></table>
  </td></tr>

  <!-- En-tête -->
  <tr><td align="center" style="padding:36px 0 22px;">
    <a href="{u('/')}" target="_blank"><img src="{IMG}logo-actuel-encre.png" width="230" alt="Beyscentia Paris" style="width:230px;height:auto;display:block;border:0;"></a>
  </td></tr>
  <tr><td align="center" class="nav" style="padding:0 0 30px;font-family:{JO};font-size:10.5px;line-height:14px;letter-spacing:3px;text-transform:uppercase;">
    <a href="{u('/collections/parfums')}" target="_blank" style="color:{INK};text-decoration:none;padding:0 12px;">Parfums</a><a href="{u(L_SO)}" target="_blank" style="color:{INK};text-decoration:none;padding:0 12px;">Librery</a><a href="{u('/collections/echantillons')}" target="_blank" style="color:{INK};text-decoration:none;padding:0 12px;">Échantillons</a><a href="{u(L_NOEL)}" target="_blank" style="color:{CH};text-decoration:none;padding:0 12px;">Noël</a>
  </td></tr>

  <!-- Ouverture -->
  <tr><td>{img('hero-velours.jpg', 'Le coffret de Noël Librery, rouge noué de noir, et un flacon Hot Sand sur un velours rouge', L_NOEL)}</td></tr>
  <tr><td bgcolor="{INK}" class="pad" style="background:{INK};padding:54px 56px 58px;">
    {kick('Notre sélection de Noël', CH, 22)}
    <h1 class="h1" style="margin:0 0 24px;font-family:{BO};font-weight:400;font-size:60px;line-height:60px;color:{IV};">Le rouge<br>{it('de Librery')}</h1>
    {p('Cette année, la parfumerie met à l’honneur la maison Librery&nbsp;: son coffret de Noël à composer, son nouveau format 10&nbsp;ml et quelques attentions, jusqu’au 31&nbsp;décembre.', 16, 27, '#d9d1c4', 32)}
    {btn_line('Découvrir la sélection', L_NOEL, IV)}
  </td></tr>

  <!-- Les attentions : deux étiquettes -->
  <tr><td class="pad" style="padding:56px 40px 18px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="tag tag-gap" width="50%" valign="top" style="padding:0 8px 0 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid {CH};"><tr><td style="padding:26px 24px 24px;">
          {num(1)}
          <p style="margin:0 0 8px;font-family:{BO};font-size:52px;line-height:52px;color:{INK};">−10&nbsp;%</p>
          {p('sur votre commande avec le code', 13, 20, MUT, 14)}
          <p style="margin:0;font-family:{JO};font-weight:500;font-size:14px;line-height:14px;letter-spacing:4px;color:{INK};">CHRISTMAS10</p>
        </td></tr></table>
      </td>
      <td class="tag" width="50%" valign="top" style="padding:0 0 0 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{INK}" style="background:{INK};border:1px solid {INK};"><tr><td style="padding:26px 24px 24px;">
          {num(2)}
          <p style="margin:0 0 8px;font-family:{BO};font-size:52px;line-height:52px;color:{IV};">10&nbsp;ml</p>
          {p('offert dès 150&nbsp;€ d’achat, au choix parmi les parfums en stock', 13, 20, GR, 0)}
        </td></tr></table>
      </td>
    </tr></table>
  </td></tr>
  <tr><td align="center" style="padding:0 0 60px;">{p('Offres valables jusqu’au 31 décembre 2026', 11, 16, MUT, 0, 'center', 400).replace('font-size:11px', 'font-size:11px;letter-spacing:2px;text-transform:uppercase')}</td></tr>

  <tr><td class="pad" style="padding:0 40px;">{hair()}</td></tr>

  <!-- N°01 Le coffret de Noël : image à gauche -->
  <tr><td class="pad" style="padding:56px 40px 56px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col col-gap" width="50%" valign="middle" style="padding:0 18px 0 0;">{img('coffret-noel.jpg', 'Le grand coffret de Noël Librery, rouge à liserés dorés, noué de noir', L_NOEL, 260, 'border-radius:4px;')}</td>
      <td class="col" width="50%" valign="middle" style="padding:0 0 0 18px;">
        {kick('La sélection · N° 01', CH, 14)}
        {h('Le coffret<br>' + it('de Noël'), 36, 40)}
        {p('Un écrin rouge noué d’un ruban noir, à composer avec les extraits 30&nbsp;ml de votre choix parmi les huit parfums Librery.', 15, 25, BODY, 18)}
        <p style="margin:0 0 4px;font-family:{BO};font-size:18px;line-height:24px;color:{INK};">3 extraits 30&nbsp;ml · 250&nbsp;€</p>
        {p('Le coffret de 5 extraits arrive très bientôt.', 13, 20, MUT, 22)}
        {lien('Composer', L_NOEL)}
      </td>
    </tr></table>
  </td></tr>

  <!-- N°02 Le 10 ml : frise de quatre -->
  <tr><td bgcolor="{IV2}" class="pad" style="background:{IV2};padding:56px 34px 50px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr><td align="center" style="padding:0 10px 30px;">
        {kick('La sélection · N° 02', CH, 14)}
        {h('Le 10&nbsp;ml, ' + it('nouveau'), 36, 40, INK, 'h2', 14, 'center')}
        {p('Le même extrait de parfum, en tube de verre et étui long. Quatre parfums disponibles dès maintenant, à 40&nbsp;€.', 15, 25, BODY, 0, 'center')}
      </td></tr>
      <tr><td style="font-size:0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>{dix_cells}</tr></table>
      </td></tr>
      <tr><td align="center" style="padding:30px 0 0;">{lien('Voir les 10 ml', L_DIX)}</td></tr>
    </table>
  </td></tr>

  <!-- N°03 Le coffret découverte : image à droite -->
  <tr><td class="pad" style="padding:56px 40px 56px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" dir="rtl"><tr>
      <td class="col col-gap" width="50%" valign="middle" dir="ltr" style="padding:0 0 0 18px;">{img('coffret-decouverte.jpg', 'Le Coffret Découverte Librery ouvert, huit échantillons 2 ml de couleurs', L_DECOUVERTE, 260, 'border-radius:4px;')}</td>
      <td class="col" width="50%" valign="middle" dir="ltr" style="padding:0 18px 0 0;">
        {kick('La sélection · N° 03', CH, 14)}
        {h('Le coffret<br>' + it('découverte'), 36, 40)}
        {p('Les huit parfums de la maison en 2&nbsp;ml, pour faire son choix, ou laisser la personne à qui on l’offre faire le sien.', 15, 25, BODY, 18)}
        <p style="margin:0 0 22px;font-family:{BO};font-size:18px;line-height:24px;color:{INK};">8 × 2&nbsp;ml · 40&nbsp;€</p>
        {lien('Le découvrir', L_DECOUVERTE)}
      </td>
    </tr></table>
  </td></tr>

  <!-- Le conseil -->
  <tr><td bgcolor="{GR}" align="center" class="pad" style="background:{GR};padding:58px 64px 56px;">
    <img src="{IMG}embleme-actuel-champagne.png" width="46" alt="" style="width:46px;height:auto;display:block;border:0;margin:0 auto 22px;">
    <p class="h2" style="margin:0 0 20px;font-family:{BO};font-style:italic;font-size:30px;line-height:38px;color:{INK};">« Un parfum s’offre comme un livre&nbsp;: on choisit celui qui ressemble à la personne. »</p>
    {kick('Le conseil de la parfumerie', BODY, 0, 3)}
  </td></tr>

  <!-- Les collections -->
  <tr><td class="pad" style="padding:56px 40px 60px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col col-gap" width="50%" valign="top" style="padding:0 18px 0 0;">
        {hair(INK)}<p style="margin:18px 0 6px;font-family:{BO};font-size:26px;line-height:30px;color:{INK};">Skin {it('Obsession')}</p>
        {p('Vanilla Plum, Magnetic Flowers, Tonka Love', 13, 21, MUT, 14)}{lien('La collection', L_SO)}
      </td>
      <td class="col" width="50%" valign="top" style="padding:0 0 0 18px;">
        {hair(INK)}<p style="margin:18px 0 6px;font-family:{BO};font-size:26px;line-height:30px;color:{INK};">Summer {it('Vibes')}</p>
        {p('Hot Sand, Mango Wave, Sun Ice, Palmeira, Ambert Sunset', 13, 21, MUT, 14)}{lien('La collection', L_SV)}
      </td>
    </tr></table>
  </td></tr>

  <!-- Fermeture -->
  <tr><td>{img('bibliotheque.jpg', 'Flacons Librery entre de vieux livres reliés, dans la lumière chaude du soir', L_SO)}</td></tr>
  <tr><td bgcolor="{INK}" align="center" class="pad" style="background:{INK};padding:54px 50px 56px;">
    <p class="h2" style="margin:0 0 12px;font-family:{BO};font-size:42px;line-height:46px;color:{IV};">Joyeuses {it('fêtes')}</p>
    {p('Toute l’équipe Beyscentia, à Paris.', 15, 24, GR, 28, 'center')}
    {btn('Voir la sélection', L_NOEL, False, 'center')}
  </td></tr>

  <!-- Pied -->
  <tr><td bgcolor="{INK}" align="center" class="pad" style="background:{INK};padding:0 48px 44px;">
    {hair('#3a3632')}
    <img src="{IMG}embleme-actuel-ivoire.png" width="60" alt="Beyscentia" style="width:60px;height:auto;display:block;border:0;margin:34px auto 22px;">
    <p style="margin:0 0 20px;font-family:{JO};font-size:10.5px;line-height:18px;letter-spacing:3px;text-transform:uppercase;">
      <a href="{u('/collections/parfums')}" target="_blank" style="color:{IV};text-decoration:none;">Parfums</a><span style="color:{CH};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="{u('/collections/echantillons')}" target="_blank" style="color:{IV};text-decoration:none;">Échantillons</a><span style="color:{CH};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="{u('/')}" target="_blank" style="color:{IV};text-decoration:none;">beyscentia.fr</a>
    </p>
    <p style="margin:0;font-family:{JO};font-weight:300;font-size:11px;line-height:18px;color:#8f877c;">
      Offres valables jusqu’au 31 décembre 2026 sur beyscentia.fr, dans la limite des stocks.<br>
      Vous recevez cette lettre car vous êtes inscrit·e à la newsletter Beyscentia.<br>
      <a href="{UNSUB}" style="color:{GR};">Se désinscrire</a>
    </p>
  </td></tr>

</table>
</td></tr></table>
</body>
</html>
'''
pathlib.Path(OUT).write_text(html, encoding='utf-8')
print('écrit', OUT, len(html.encode()), 'octets')
