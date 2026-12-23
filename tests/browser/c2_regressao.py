"""Regressão das telas e casos extras de duas abas. Uso: python3 tests/browser/c2_regressao.py"""
import json, os, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

B = "http://localhost:3462"
env = dict(os.environ, PORT="3462", DB_PATH=os.path.join(tempfile.mkdtemp(), "t.db"))

server = subprocess.Popen([sys.executable, "-m", "http.server", env["PORT"], "-d", "docs"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
failed = []

def get(p): return json.loads(p.evaluate("localStorage.projects"))[0]
def go(p, r): p.goto(B + "/#" + r); p.wait_for_timeout(600)
def pick(p, text):
    s = p.locator("#slots select").filter(has=p.locator("option", has_text=text))
    s.select_option(s.locator("option", has_text=text).get_attribute("value")); p.wait_for_timeout(500)

def pc_sim(a, z):
    go(a, "pc"); pick(a, "Processador de"); pick(a, "Placa-mãe de"); assert "Compatível. Socket" in a.inner_text("#checks")
    go(z, "simulador"); pick(z, "8 Nm"); z.select_option("#modality", "rally"); z.wait_for_timeout(500)
    p = get(a); assert len(p["components"]) == 2 and len(p["equipment"]) == 1 and p["sim"]["modality"] == "rally", p

def atualiza_outra_aba(a, z):
    go(a, "projeto"); go(z, "projeto"); a.fill("#notes", "vinda da aba 1"); z.wait_for_timeout(300)
    assert z.input_value("#notes") == "vinda da aba 1"
    z.fill("#notes", "edição seguinte"); assert get(a)["notes"] == "edição seguinte"
    assert z.locator(".notices p").count() == 0, "conflito falso em edição em sequência"

def digitando_nao_e_interrompido(a, z):
    go(a, "projeto"); go(z, "projeto"); z.click("#notes"); z.keyboard.type("abc ")
    a.fill("#budget", "1234"); z.wait_for_timeout(300); z.keyboard.type("def")
    assert z.input_value("#notes") == "abc def" and z.input_value("#budget") == "1234"
    assert (get(a)["notes"], get(a)["budgetCents"]) == ("abc def", 123400)

def configurador_aberto_atualiza(a, z):
    go(a, "pc"); go(z, "pc"); pick(a, "Processador de"); z.wait_for_timeout(800)
    shown = z.locator("#slots select").filter(has=z.locator("option", has_text="Processador de")).locator("option:checked").inner_text()
    assert "Processador de" in shown, ("tela mostra", shown, get(a)["components"])
    writes = a.evaluate("localStorage.projects"); a.wait_for_timeout(1500)
    assert a.evaluate("localStorage.projects") == writes, ("gravações em ciclo", writes, a.evaluate("localStorage.projects"))

def compras(a, z):
    go(a, "pc"); pick(a, "Processador de"); go(a, "compras"); go(z, "compras")
    a.get_by_label("Frete (R$)").fill("30"); a.get_by_label("Frete (R$)").press("Tab"); z.wait_for_timeout(400)
    assert z.get_by_label("Frete (R$)").input_value() == "30"
    z.get_by_label("Comprado").check(); z.wait_for_timeout(400)
    i = get(a)["components"][0]; assert i["bought"] and i["freightCents"] == 3000, i

def upgrades_e_comparador(a, z):
    go(a, "upgrades"); go(z, "upgrades"); a.select_option("#add", label="Fonte de referência 550 W"); z.wait_for_timeout(900)
    z.select_option("#add", label="Placa de vídeo de referência 300 mm"); z.wait_for_timeout(900)
    assert len(get(a)["upgrades"]) == 2 and a.locator("#list li").count() == 2
    a.evaluate("""const l=JSON.parse(localStorage.projects);l.push({id:'q',name:'B',type:'pc'});localStorage.projects=JSON.stringify(l)""")
    go(a, "comparador"); a.select_option("#mode", "projects")
    a.locator(".pick").nth(0).select_option("p"); a.locator(".pick").nth(1).select_option("q")
    assert a.locator("#table tr").count() >= 4

def recomendacao_desatualizada(a, z):
    a.evaluate("""fetch('/api/products/import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({products:[{name:'CPU r',category:'cpu',type:'personalizado',offers:[{store:'Pichau',priceCents:1000}]}]})})""")
    go(a, "projeto"); go(z, "projeto"); a.fill("#budget", "100"); a.click("#recommend"); a.wait_for_timeout(700)
    z.fill("#budget", "1"); z.wait_for_timeout(300); a.click("text=Aplicar ao projeto"); a.wait_for_timeout(500)
    assert get(a)["components"] == [] and "mudou" in a.inner_text("#advice")
    a.fill("#budget", "100"); a.click("#recommend"); a.wait_for_timeout(700); a.click("text=Aplicar ao projeto"); a.wait_for_timeout(500)
    assert len(get(a)["components"]) == 1, a.inner_text("#advice")

def navegacao(a, z):
    for r in "inicio novo projetos projeto pc simulador catalogo comparador compras upgrades configuracoes".split() * 2:
        a.evaluate(f"location.hash='{r}'"); a.wait_for_timeout(40)
    a.wait_for_timeout(1000)
    go(a, "novo"); a.fill("#name", "N"); a.click("#create"); a.wait_for_timeout(400)
    go(a, "projetos"); assert a.locator("#list li").count() == 2
    a.locator("#list li").filter(has=a.locator("strong", has_text="N")).filter(has_text="PC Gamer.").first.get_by_text("Duplicar").click(); assert a.locator("#list li").count() == 3

def conflito_sobrevive_navegacao(a, z):
    go(a, "projeto"); go(z, "projeto"); z.click("#notes"); a.fill("#notes", "um"); z.wait_for_timeout(200); z.fill("#notes", "dois")
    z.evaluate("location.hash='pc'"); z.wait_for_timeout(500); z.evaluate("location.hash='projeto'"); z.wait_for_timeout(500)
    assert z.input_value("#notes") == "dois" and get(a)["notes"] == "um" and z.locator(".notices p").count() == 1

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for fn in [pc_sim, atualiza_outra_aba, digitando_nao_e_interrompido, configurador_aberto_atualiza, compras,
               upgrades_e_comparador, recomendacao_desatualizada, navegacao, conflito_sobrevive_navegacao]:
        ctx = browser.new_context(viewport={"width": 375, "height": 700}); a, z = ctx.new_page(), ctx.new_page(); errors = []
        for p in (a, z):
            p.set_default_timeout(4000); p.on("dialog", lambda d: d.accept()); p.on("pageerror", lambda e: errors.append(str(e)))
        a.goto(B + "/#inicio"); a.wait_for_timeout(200)
        a.evaluate("""localStorage.projects=JSON.stringify([{id:'p',name:'A',type:'ambos'}]);localStorage.currentProject='p'""")
        try:
            fn(a, z); assert not errors, errors[:2]; print("OK    ", fn.__name__)
        except Exception as e:
            failed.append(fn.__name__); print("FALHOU", fn.__name__, "->", str(e).splitlines()[0][:160] if str(e) else repr(e))
        ctx.close()
server.terminate()
sys.exit(1 if failed else 0)
