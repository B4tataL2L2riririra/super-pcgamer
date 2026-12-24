"""Site sem backend: index.html direto do disco e hospedagem estática em subpasta, como no GitHub Pages."""
import os, shutil, subprocess, sys, tempfile, time
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd(); site = Path(tempfile.mkdtemp())
shutil.copytree(root, site / "meu-repo", ignore=shutil.ignore_patterns("node_modules", "*.db", ".git"))
server = subprocess.Popen([sys.executable, "-m", "http.server", "3465", "-d", str(site)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
failed = 0
TARGETS = [("arquivo index.html da raiz", (root / "index.html").as_uri()),
           ("arquivo docs/index.html", (root / "docs/index.html").as_uri()),
           ("subpasta, Pages em /(root)", "http://localhost:3465/meu-repo/"),
           ("subpasta, Pages em /docs", "http://localhost:3465/meu-repo/docs/")]
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for name, url in TARGETS:
        ctx = browser.new_context(viewport={"width": 375, "height": 700}, accept_downloads=True)
        g = ctx.new_page(); g.set_default_timeout(15000); errors, outside = [], []
        g.on("pageerror", lambda e: errors.append(str(e))); g.on("dialog", lambda d: d.accept())
        g.on("request", lambda r: outside.append(r.url) if "/api/" in r.url or not r.url.startswith(("file:", "blob:", "http://localhost:3465")) else None)
        try:
            g.goto(url); g.wait_for_selector("text=Catálogo local carregado"); base = g.url.split("#")[0]
            def go(r): g.goto(base + "#" + r); g.wait_for_timeout(500)
            go("catalogo"); g.wait_for_selector("#list li strong"); total = g.locator("#list li").count(); assert total == 14, total
            g.click("#new"); g.fill("#name", "Produto teste"); g.select_option("#category", "cpu"); g.fill("#specs", '{"socket":"AM5"}')
            g.fill("#store", "Pichau"); g.fill("#price", "500"); g.click("#save"); g.wait_for_selector("text=Produto salvo")
            g.reload(); go("catalogo"); g.wait_for_selector("text=Produto teste")
            with g.expect_download() as d: g.click("text=Exportar catálogo")
            assert "Produto teste" in open(d.value.path(), encoding="utf-8").read()
            go("novo"); g.fill("#name", "P"); g.select_option("#type", "ambos"); g.click("#create"); g.wait_for_timeout(300)
            g.fill("#budget", "5000"); g.click("#recommend"); g.click("text=Aplicar ao projeto"); g.wait_for_timeout(500)
            assert "500,00" in g.inner_text("#total")
            go("pc"); assert g.locator("#slots select").count() == 15; go("simulador"); assert g.locator("#slots select").count() == 15
            z = ctx.new_page(); z.goto(base + "#catalogo"); z.wait_for_selector("text=Produto teste")
            go("catalogo"); g.locator("#list li").filter(has_text="Produto teste").get_by_text("Excluir").click(); g.wait_for_timeout(500)
            z.click("#new"); z.fill("#name", "Da outra aba"); z.select_option("#category", "mouse"); z.click("#save"); z.wait_for_selector("text=Produto salvo")
            go("inicio"); go("catalogo"); g.wait_for_selector("text=Da outra aba"); assert g.locator("text=Produto teste").count() == 0, "aba antiga desfez exclusão"
            for r in "inicio novo projetos projeto pc simulador catalogo produto comparador compras upgrades configuracoes".split():
                go(r); assert g.evaluate("document.documentElement.scrollWidth") <= 375, r
            assert not errors and not outside, (errors[:2], outside[:2])
            print("OK    ", name)
        except Exception as e:
            failed += 1; print("FALHOU", name, "->", str(e)[:250])
        ctx.close()
server.terminate()
sys.exit(1 if failed else 0)
