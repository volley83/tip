# Film de démonstration du site TIP : pilote la page (mode aperçu, scores fictifs) et capture les images une à une.
import sys, os, shutil, math, subprocess
sys.path.insert(0, '/home/claude/scripts')
from harness_test import *  # harness_test.py : rejoue les appels Supabase sur une base PostgreSQL locale
from playwright.sync_api import sync_playwright

FMT = sys.argv[1] if len(sys.argv) > 1 else 'mob'
OUT = f'/home/claude/demo/frames_{FMT}'
ONLY = sys.argv[2] if len(sys.argv) > 2 else None   # 'stills' : quelques images de contrôle
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
if FMT == 'mob': VW, VH, DSF = 405, 720, 8/3
else: VW, VH, DSF = 1280, 720, 1.5
FPS = 30
n = 0
def snap():
    global n
    pg.screenshot(path=f'{OUT}/f{n:05d}.jpg', type='jpeg', quality=92); n += 1
def hold(sec):
    global n
    last = f'{OUT}/f{n-1:05d}.jpg'
    for _ in range(int(sec * FPS)):
        os.link(last, f'{OUT}/f{n:05d}.jpg'); n += 1
def ease(t): return t * t * (3 - 2 * t)
def anim(sec, fn):
    k = max(1, int(sec * FPS))
    for i in range(k):
        fn(ease((i + 1) / k)); snap()

INJECT = r'''
(() => {
  const st = document.createElement('style');
  st.textContent = `#apercu-banner,#apercu-box,#orga-bar,.tm-move,.terr-drop,.tm-btns,#admin-toggle-btn,.admin-fab,[class*="espace-comite"]{display:none!important}
    .tab-btn.admin-only-visible{opacity:1!important}.tab-btn.admin-only-visible::after{display:none!important}
    #demo-cap{position:fixed;left:50%;transform:translateX(-50%);bottom:${FMT==='mob'?'22px':'34px'};z-index:100000;width:${FMT==='mob'?'90%':'auto'};max-width:${FMT==='mob'?'90%':'1000px'};
      background:rgba(10,15,30,.94);border:2px solid #f59e0b;color:#fff;border-radius:16px;padding:${FMT==='mob'?'12px 14px':'14px 26px'};
      font:600 ${FMT==='mob'?'17px':'24px'}/1.35 Inter,system-ui,sans-serif;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.6);pointer-events:none}
    #demo-cap b{color:#fbbf24}
    #demo-tap{position:fixed;z-index:100001;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:4px solid #fbbf24;background:rgba(251,191,36,.25);pointer-events:none;opacity:0}
    #demo-card{position:fixed;inset:0;z-index:100002;background:radial-gradient(circle at 30% 20%,#1e3a8a,#0b1020 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding:30px;font-family:Inter,system-ui,sans-serif;opacity:0;pointer-events:none}
    #demo-card .t1{font-family:'Bebas Neue',sans-serif;font-size:${FMT==='mob'?'52px':'84px'};letter-spacing:2px;line-height:1;color:#fbbf24}
    #demo-card .t2{font-size:${FMT==='mob'?'22px':'34px'};font-weight:700;margin-top:18px;line-height:1.3}
    #demo-card .t3{font-size:${FMT==='mob'?'15px':'22px'};color:#cbd5e1;margin-top:22px;line-height:1.5}`.replaceAll('${FMT===\'mob\'?', '');
  document.head.appendChild(st);
  for (const id of ['demo-cap','demo-tap','demo-card']) { const d=document.createElement('div'); d.id=id; d.style.opacity=0; document.body.appendChild(d); }
  window.__cap = (html, o) => { const c=document.getElementById('demo-cap'); if (html!==null) c.innerHTML=html; c.style.opacity=o; };
  window.__tap = (x,y,t) => { const e=document.getElementById('demo-tap'); e.style.left=x+'px'; e.style.top=y+'px'; e.style.opacity = t<0.5 ? t*2 : 2-2*t; e.style.transform='scale('+(0.6+0.8*t)+')'; };
  window.__card = (html, o) => { const c=document.getElementById('demo-card'); if (html!==null) c.innerHTML=html; c.style.opacity=o; };
})();
'''
def prep_css():
    css = INJECT.replace("${FMT==='mob'?'22px':'34px'}", '22px' if FMT=='mob' else '34px')
    import re as _re
    css = _re.sub(r"\$\{FMT==='mob'\?'([^']*)':'([^']*)'\}", lambda m: m.group(1) if FMT=='mob' else m.group(2), INJECT)
    pg.evaluate(css)

def cap_in(html, sec=0.35):
    pg.evaluate("h => __cap(h, 0)", html); anim(sec, lambda t: pg.evaluate("o => __cap(null, o)", t))
def cap_out(sec=0.3):
    anim(sec, lambda t: pg.evaluate("o => __cap(null, o)", 1 - t))
def card(html, sec):
    pg.evaluate("h => __card(h, 0)", html)
    anim(0.4, lambda t: pg.evaluate("o => __card(null, o)", t)); hold(sec)
def card_out():
    anim(0.4, lambda t: pg.evaluate("o => __card(null, o)", 1 - t))
def scroll_to(y, sec=1.2):
    y0 = pg.evaluate('scrollY')
    anim(sec, lambda t: pg.evaluate("y => scrollTo(0, y)", y0 + (y - y0) * t))
def scroll_el(sel, offset=90, sec=1.2):
    y = pg.evaluate("([s,o]) => { const e=document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY - o : scrollY }", [sel, offset])
    scroll_to(max(0, y), sec)
def tap(sel, action=None):
    bb = pg.locator(sel).first.bounding_box()
    if not bb: return
    x, y = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
    anim(0.35, lambda t: pg.evaluate("([x,y,t]) => __tap(x,y,t*0.5)", [x, y, t]))
    if action: action()
    anim(0.35, lambda t: pg.evaluate("([x,y,t]) => __tap(x,y,0.5+t*0.5)", [x, y, t]))
def etape(k):
    pg.evaluate(f"APERCU={k}; apercuApplique()"); pg.wait_for_timeout(150)

serve('/home/claude/tip')
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': VW, 'height': VH}, device_scale_factor=DSF)
    pg.route('**/rest/v1/**', handle)
    pg.goto('http://127.0.0.1:8765/index.html'); pg.wait_for_timeout(2500)
    pg.evaluate("toggleAdminPanel()"); pg.fill('#admin-pwd', 'testpwd'); pg.evaluate('doLogin()'); pg.wait_for_timeout(1500)
    pg.evaluate("closeAdmin(); try{localStorage.clear()}catch(e){}; TERR_VUE='col'; TERR_SALLE=''; showTab('terrains')"); pg.wait_for_timeout(300)
    etape(3)
    prep_css()
    MOB = FMT == 'mob'
    if ONLY == 'stills':
        pg.evaluate("h => { __cap(h,1) }", "Exemple de <b>sous-titre</b> assez long pour voir le retour à la ligne"); snap()
        pg.evaluate("h => { __card(h,1) }", "<div class='t1'>TIP</div><div class='t2'>Suivre son équipe</div><div class='t3'>texte</div>"); snap()
        pg.evaluate("__card(null,0); __cap(null,0); TERR_SALLE='Costebelle'; document.getElementById('terr-team').value='Draguignan Var VB'; renderTerrains()"); pg.wait_for_timeout(200)
        scroll_el('.terr-salle', 10, 0.05); snap()
        etape(12); pg.evaluate("showTab('search')"); pg.wait_for_timeout(300); pg.select_option('#parcours-team', 'm|Draguignan Var VB'); pg.wait_for_timeout(300)
        scroll_el('#parcours', 10, 0.05); snap()
        b.close(); sys.exit()

    # 1. Carte titre
    pg.evaluate("scrollTo(0,0)")
    card("<div class='t1'>TIP · Le site pendant le tournoi</div><div class='t2'>Suivre son équipe<br>match après match</div><div class='t3'>Démonstration avec les équipes 2026<br>et des scores fictifs</div>", 2.6)
    card_out()
    # 2. Ordre des rencontres
    tap('[data-tab="terrains"]')
    cap_in("Onglet <b>« Ordre des rencontres »</b> : tous les matchs, salle par salle et terrain par terrain"); hold(2.2)
    scroll_el('.terr-salle', 70 if MOB else 80, 1.4); hold(1.6)
    cap_out()
    cap_in("<b style='color:#4ade80'>Vert</b> : joué · <b style='color:#86efac'>Vert clair</b> : en cours<br><b>Cadre doré</b> : prochaine rencontre, préparez-vous · Gris : à venir"); hold(3.4)
    scroll_to(pg.evaluate('scrollY') + (380 if MOB else 260), 1.6); hold(1.4)
    cap_out()
    # 3. Avancement
    cap_in("Les couleurs avancent toutes seules, <b>au fil des matchs lancés et des scores</b>")
    for k in (4, 5, 6):
        etape(k); snap(); hold(1.1)
    cap_out()
    # 4. Suivre son club
    scroll_el('.terr-tools', 70 if MOB else 90, 1.0)
    cap_in("Choisissez <b>votre club</b> : ses matchs et ses arbitrages ressortent")
    tap('#terr-team', lambda: (pg.evaluate("document.getElementById('terr-team').value='Draguignan Var VB'; renderTerrains()")))
    hold(1.0)
    tap('#terr-salles button:has-text("Costebelle")', lambda: pg.evaluate("TERR_SALLE='Costebelle'; renderTerrains()"))
    scroll_el('.terr-salle', 70 if MOB else 80, 1.2); hold(2.6)
    cap_out()
    cap_in("Cadre blanc : <b>vos matchs</b> · pointillés : <b>vos arbitrages</b>"); hold(2.8)
    scroll_to(pg.evaluate('scrollY') + (420 if MOB else 300), 1.6); hold(1.4)
    cap_out()
    scroll_el('.terr-tools', 70 if MOB else 90, 1.0)
    cap_in("Filtre <b>Masculin / Féminin</b> : l'autre tableau passe en gris")
    tap('#terr-genre button[data-g="f"]', lambda: pg.evaluate("setTerrGenre('f')"))
    scroll_el('.terr-salle', 70 if MOB else 80, 1.0); hold(2.4)
    cap_out()
    # 5. Mon équipe
    pg.evaluate("setTerrGenre(''); document.getElementById('terr-team').value=''; TERR_SALLE=''; renderTerrains(); scrollTo(0,0)"); snap()
    etape(8)
    btn = '[data-tab="search"]'
    pg.evaluate("document.querySelector('[data-tab=\"search\"]').scrollIntoView({inline:'center'})"); snap()
    cap_in("Onglet <b>« 🧭 Mon équipe »</b> : votre parcours dans le tournoi")
    tap(btn, lambda: pg.evaluate("showTab('search')"))
    pg.wait_for_timeout(200); snap(); hold(0.8)
    tap('#parcours-team', lambda: (pg.select_option('#parcours-team', 'm|Draguignan Var VB'), pg.wait_for_timeout(200)))
    hold(1.2)
    cap_out()
    cap_in("Votre poule, votre classement… et <b>où vous jouerez ensuite</b> selon votre place")
    scroll_el('#parcours', 70 if MOB else 80, 1.2); hold(2.4)
    scroll_to(pg.evaluate('scrollY') + (430 if MOB else 260), 1.6); hold(2.2)
    cap_out()
    # 6. Fin de la 1re phase
    scroll_el('#parcours', 70 if MOB else 80, 1.0)
    cap_in("Fin de la 1re phase : votre nouvelle poule,<br>et en gros <b>« même gymnase »</b> ou <b style='color:#fca5a5'>« changement de gymnase »</b>")
    etape(12); pg.evaluate("renderParcours()"); snap(); hold(3.6)
    scroll_el('.pc-next', 220 if MOB else 300, 1.4)
    cap_out()
    cap_in("Et votre <b>prochain match</b> : le terrain, et combien de matchs avant le vôtre"); hold(3.2)
    cap_out()
    # 7. Phase finale
    scroll_el('#parcours', 70 if MOB else 80, 1.0)
    cap_in("En phase finale : <b>si victoire</b> ou <b>si défaite</b>, le match suivant et son gymnase")
    etape(23); pg.evaluate("renderParcours()"); snap(); hold(0.6)
    scroll_el('.pc-step:nth-of-type(6)', 120 if MOB else 160, 1.4); hold(3.4)
    cap_out()
    # 8. Fin
    card("<div class='t1'>volley83.fr/tip</div><div class='t2'>33e Tournoi International<br>Poussins / Poussines</div><div class='t3'>22 et 23 mai 2027 · Hyères<br>Comité du Var de Volley-Ball</div>", 3.2)
    b.close()
print('frames', n)
