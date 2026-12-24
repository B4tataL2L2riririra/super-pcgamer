"""Painel de pesquisa nas lojas: links, cópia, CEP salvo e nenhum preço."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(); g = b.new_page(viewport={"width": 375, "height": 700}); errors = []
    g.on("pageerror", lambda e: errors.append(str(e)))
    g.goto((Path.cwd() / "docs/index.html").as_uri() + "#catalogo")
    g.locator("#list li").first.get_by_text("Pesquisar nas lojas").click()
    d = g.locator("#stores-dialog"); d.locator("a").nth(4).wait_for()
    assert d.locator("a").count() == 5 and "R$" not in d.inner_text()
    assert all(a.get_attribute("href").startswith("https://") for a in d.locator("a").all())
    d.get_by_text("Copiar nome").click()
    d.locator("input").last.fill("09000-000"); d.get_by_text("Fechar").click(); g.reload()
    g.locator("#list li").first.get_by_text("Pesquisar nas lojas").click()
    assert g.locator("#stores-dialog input").last.input_value() == "09000-000"
    assert not errors, errors
    print("OK     pesquisa nas lojas")
    b.close()
