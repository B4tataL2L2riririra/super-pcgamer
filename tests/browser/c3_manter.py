"""C3: peças mantidas na tela. Uso: python3 tests/browser/c3_manter.py (Python com Playwright)."""
import json, os, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

B = "http://localhost:3464"
env = dict(os.environ, PORT="3464", DB_PATH=os.path.join(tempfile.mkdtemp(), "t.db"))

server = subprocess.Popen([sys.executable, "-m", "http.server", env["PORT"], "-d", "docs"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
code = 0
try:
    with sync_playwright() as pw:
        g = pw.chromium.launch().new_page(viewport={"width": 375, "height": 700}); errors = []
        g.set_default_timeout(4000); g.on("pageerror", lambda e: errors.append(str(e)))
        g.goto(B + "/#inicio"); g.wait_for_timeout(300)
        ids = g.evaluate("""async()=>{const post=(u,b)=>fetch('/api'+u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
          const o=(name,category,priceCents,socket)=>({name,category,type:'personalizado',specs:{socket},offers:[{store:'Pichau',priceCents}]});
          await post('/products/import',{products:[o('CPU AM5','cpu',100,'AM5'),o('CPU AM4','cpu',300,'AM4'),o('Placa AM4','motherboard',500,'AM4'),o('Placa AM5','motherboard',80,'AM5')]});
          const all=await (await fetch('/api/products')).json();const p=all.find(x=>x.name==='Placa AM4');
          localStorage.projects=JSON.stringify([{id:'p',name:'A',type:'pc',budgetCents:100000,components:[{productId:p.id,name:p.name,category:p.category,priceCents:500,bought:true}]}]);
          localStorage.currentProject='p';return p.id}""")
        names = lambda: sorted(i["name"] for i in json.loads(g.evaluate("localStorage.projects"))[0]["components"])
        g.goto(B + "/#projeto"); g.wait_for_timeout(600)
        assert g.get_by_label("Placa AM4").is_checked()
        g.click("#recommend"); g.wait_for_timeout(600)
        assert "CPU AM4" in g.inner_text("#advice") and "CPU AM5" not in g.inner_text("#advice")
        g.click("text=Aplicar ao projeto"); g.wait_for_timeout(600)
        assert names() == ["CPU AM4", "Placa AM4"], names()
        assert json.loads(g.evaluate("localStorage.projects"))[0]["components"][0]["bought"]
        print("OK     mantida permanece e a sugestão é compatível")
        g.get_by_label("Placa AM4").uncheck(); g.get_by_label("CPU AM4").uncheck()
        assert g.inner_text("#advice") == ""
        g.click("#recommend"); g.wait_for_timeout(600); g.click("text=Aplicar ao projeto"); g.wait_for_timeout(600)
        assert names() == ["CPU AM5", "Placa AM5"] or names() == ["CPU AM4", "Placa AM4"], names()
        print("OK     desmarcadas podem ser substituídas ->", names())
        assert g.evaluate("document.documentElement.scrollWidth") <= 375 and not errors, errors
        print("OK     sem erros nem rolagem lateral")
except Exception as e:
    code = 1; print("FALHOU", str(e)[:300])
server.terminate()
sys.exit(code)
