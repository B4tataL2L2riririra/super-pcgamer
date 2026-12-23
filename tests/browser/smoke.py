"""Fumaça: telas, catálogo, persistência após recarregar, exportação e nenhum pedido externo."""
import json, os, sys
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(__file__))
from local_site import url
B = url()
with sync_playwright() as pw:
    p = pw.chromium.launch().new_page(viewport={"width": 375, "height": 700}); errors, requests = [], []
    p.set_default_timeout(6000)
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("console", lambda m: m.type == "error" and errors.append(m.text))
    p.on("request", lambda r: requests.append(r.url))
    p.goto(B + "#inicio"); p.wait_for_selector("text=Banco de dados local pronto")
    for r in "novo projetos pc simulador catalogo comparador compras upgrades configuracoes".split():
        p.evaluate(f"location.hash='{r}'"); p.wait_for_timeout(300)
        assert p.evaluate("document.documentElement.scrollWidth") <= 375, r
    p.goto(B + "#catalogo"); p.wait_for_timeout(500); assert p.locator("#list li").count() == 14
    p.click("#new"); p.fill("#name", "Meu SSD"); p.select_option("#category", "ssd"); p.fill("#store", "Pichau"); p.fill("#price", "199.90"); p.click("#save")
    p.wait_for_selector("text=Produto salvo.")
    p.goto(B + "#catalogo"); p.reload(); p.wait_for_selector("text=Meu SSD"); assert "199,90" in p.inner_text("#list")
    with p.expect_download() as d: p.click("#export-catalog")
    assert len(json.load(open(d.value.path()))["products"]) == 15
    p.on("dialog", lambda x: x.accept())
    p.locator("#list li", has_text="Meu SSD").get_by_text("Excluir").click(); p.wait_for_timeout(400)
    p.reload(); p.wait_for_timeout(800); assert p.locator("#list li").count() == 14
    outside = [u for u in requests if not u.startswith((B.rsplit("/", 1)[0], "blob:"))]
    assert not outside and not errors, (outside, errors)
    print("OK     telas, catálogo persistente, exportação, sem pedidos externos")
