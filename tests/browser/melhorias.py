"""Melhorias nas telas. Uso: python3 tests/browser/melhorias.py (Python com Playwright)."""
import json, pathlib, sys, os
from playwright.sync_api import sync_playwright

B = pathlib.Path(__file__).resolve().parents[2].joinpath("docs/index.html").as_uri()
shots = os.environ.get("SHOTS")
with sync_playwright() as pw:
    g = pw.chromium.launch().new_page(viewport={"width": 1280, "height": 900}); errors = []
    g.set_default_timeout(5000); g.on("pageerror", lambda e: errors.append(str(e))); g.on("dialog", lambda d: d.accept())
    def go(r):
        g.goto(B + "#" + r); g.wait_for_timeout(700)
        if shots: g.screenshot(path=f"{shots}/{r}.png", full_page=True)
    def project(): return json.loads(g.evaluate("localStorage.projects"))[0]
    go("inicio")
    go("compras"); assert "Escolher um projeto" in g.inner_text("#view"); print("OK     tela vazia orienta")

    go("catalogo"); g.click("#new"); g.wait_for_timeout(400)
    g.fill("#name", "CPU Teste"); g.select_option("#category", "cpu")
    g.get_by_label("Socket").fill("AM5"); g.get_by_label("TDP (W)").fill("65")
    assert json.loads(g.input_value("#specs")) == {"socket": "AM5", "tdp_w": 65}
    g.fill("#store", "Loja A"); g.fill("#price", "100"); g.fill("#freight", "10"); g.click("#save")
    g.wait_for_selector("text=Ofertas cadastradas"); print("OK     campos guiados e lista de ofertas")

    g.evaluate("""localStorage.projects=JSON.stringify([{id:'p',name:'A',type:'ambos',budgetCents:50000}]);localStorage.currentProject='p'""")
    go("pc")
    cpu = g.locator('[data-category="cpu"] select'); cpu.select_option(label="CPU Teste - R$\xa0100,00"); g.wait_for_timeout(700)
    g.evaluate("""fetch('/api/products',{method:'POST',body:JSON.stringify({name:'Placa AM4',category:'motherboard',type:'personalizado',specs:{socket:'AM4'}})})""")
    go("simulador"); go("pc")
    board = g.locator('[data-category="motherboard"] select')
    assert board.locator("option", has_text="Placa AM4").inner_text().endswith("incompatível")
    g.check("#only-fit"); g.wait_for_timeout(500)
    assert board.locator("option", has_text="Placa AM4").count() == 0; print("OK     incompatíveis marcadas e ocultáveis")
    assert "Falta: placa-mãe" in g.inner_text("#requirements")

    go("compras"); g.get_by_label("Loja").fill(""); g.get_by_label("Loja").press("Tab"); g.wait_for_timeout(500)
    assert g.get_by_label("Loja").input_value() == "" and project()["components"][0]["own"]; print("OK     loja pode ser apagada")
    with g.expect_download() as d: g.click("#export-csv")
    assert "CPU Teste" in open(d.value.path(), encoding="utf-8-sig").read(); print("OK     planilha CSV")

    go("upgrades"); g.select_option("#add", label="Fonte de referência 550 W"); g.wait_for_timeout(700)
    g.get_by_text("Marcar como feito").click(); g.wait_for_timeout(700)
    assert not project()["upgrades"] and len(project()["components"]) == 2; print("OK     upgrade concluído")

    go("catalogo"); g.locator("#list li").filter(has_text="CPU Teste").get_by_text("Editar").click(); g.wait_for_timeout(500)
    g.fill("#name", "CPU Renomeada"); g.click("#save"); g.wait_for_timeout(600)
    assert any(i["name"] == "CPU Renomeada" for i in project()["components"]); print("OK     renomear mantém vínculo")

    go("projeto"); assert "Restam" in g.inner_text("#budget-info")
    go("comparador"); g.select_option("#kind", "psu"); g.locator(".pick").nth(0).select_option(index=1); g.locator(".pick").nth(1).select_option(index=2)
    n = g.locator("#table tr").count(); g.check("#only-diff"); assert g.locator("#table tr").count() < n; print("OK     comparador filtra")
    go("configuracoes")
    for width in (375, 320):
        g.set_viewport_size({"width": width, "height": 700})
        for r in "inicio projeto pc simulador catalogo produto comparador compras upgrades configuracoes".split():
            g.goto(B + "#" + r); g.wait_for_timeout(500)
            over = g.evaluate("document.documentElement.scrollWidth")
            assert over <= width, (r, width, over)
            if shots and width == 375: g.screenshot(path=f"{shots}/m-{r}.png")
    assert not errors, errors; print("OK     sem erros nem rolagem lateral")
