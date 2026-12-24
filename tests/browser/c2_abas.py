"""C2: duas abas e respostas atrasadas. Requer Python com Playwright e Chromium.
Uso, na pasta do projeto: python3 tests/browser/c2_abas.py   (usa banco temporário)"""
import json, os, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

B = "http://localhost:3461"
env = dict(os.environ, PORT="3461", DB_PATH=os.path.join(tempfile.mkdtemp(), "t.db"))

server = subprocess.Popen([sys.executable, "-m", "http.server", env["PORT"], "-d", "docs"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
failed = []

def get(page): return json.loads(page.evaluate("localStorage.projects"))
def go(page, route): page.goto(B + "/#" + route); page.wait_for_timeout(600)
def pick(page, text):
    s = page.locator("#slots select").filter(has=page.locator("option", has_text=text))
    s.select_option(s.locator("option", has_text=text).get_attribute("value")); page.wait_for_timeout(500)

def s1(a, z):
    go(a, "projeto"); go(z, "projeto"); a.fill("#notes", "nota da aba 1"); z.fill("#budget", "5000")
    p = get(a)[0]; assert (p["notes"], p["budgetCents"]) == ("nota da aba 1", 500000), p

def s2(a, z):
    go(a, "pc"); go(z, "pc"); pick(a, "Processador de"); pick(z, "Placa de vídeo de")
    assert len(get(a)[0]["components"]) == 2, get(a)[0]["components"]

def s3(a, z):
    go(z, "projeto"); go(a, "projetos"); a.get_by_text("Excluir").click(); a.wait_for_timeout(300)
    z.fill("#notes", "texto da aba 2"); z.wait_for_timeout(200)
    assert get(a) == [], "projeto excluído voltou"
    z.get_by_text("Salvar como cópia").click(); z.wait_for_timeout(500)
    p = get(a); assert len(p) == 1 and p[0]["id"] != "p" and p[0]["notes"] == "texto da aba 2", p

def conflict(choice, expected):
    def run(a, z):
        go(a, "projeto"); go(z, "projeto"); z.click("#notes")      # aba 2 começa a editar
        a.fill("#notes", "versão 1"); z.wait_for_timeout(200); z.fill("#notes", "versão 2")
        assert get(a)[0]["notes"] == "versão 1", "primeira gravação não foi preservada"
        assert z.input_value("#notes") == "versão 2", "texto local sumiu"
        z.get_by_role("button", name=choice).click(); z.wait_for_timeout(300)
        assert get(a)[0]["notes"] == expected and z.input_value("#notes") == expected, get(a)[0]["notes"]
    return run

def s5(a, z):
    go(a, "inicio")
    a.evaluate("""()=>{const f=window.fetch;window.fetch=async(u,o)=>{if(String(u).includes('compatibility'))await new Promise(r=>setTimeout(r,1500));return f(u,o)}}""")
    a.evaluate("location.hash='pc'"); a.wait_for_timeout(500); a.evaluate("location.hash='projeto'"); a.wait_for_timeout(200)
    a.fill("#notes", "nota nova"); a.wait_for_timeout(2000)
    assert get(a)[0]["notes"] == "nota nova", repr(get(a)[0]["notes"])

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for name, fn in [("1 campos diferentes", s1), ("2 peças diferentes", s2), ("3 excluído em outra aba", s3),
                     ("4a conflito, usar a minha", conflict("Usar a minha", "versão 2")),
                     ("4b conflito, usar a da outra", conflict("Usar a da outra aba", "versão 1")),
                     ("5 resposta atrasada", s5)]:
        ctx = browser.new_context(); a, z = ctx.new_page(), ctx.new_page(); errors = []
        for p in (a, z):
            p.set_default_timeout(4000); p.on("dialog", lambda d: d.accept()); p.on("pageerror", lambda e: errors.append(str(e)))
        a.goto(B + "/#inicio"); a.wait_for_timeout(200)
        a.evaluate("""localStorage.projects=JSON.stringify([{id:'p',name:'A',type:'ambos'}]);localStorage.currentProject='p'""")
        try:
            fn(a, z); assert not errors, errors; print("OK    ", name)
        except Exception as e:
            failed.append(name); print("FALHOU", name, "->", str(e).splitlines()[0][:110])
        ctx.close()
server.terminate()
sys.exit(1 if failed else 0)
