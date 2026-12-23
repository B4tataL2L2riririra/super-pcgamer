"""Abre o site sem backend: MODE=file (index.html do disco) ou MODE=pages (servidor estático em subpasta, como no GitHub Pages)."""
import functools, http.server, os, pathlib, shutil, tempfile, threading
ROOT = pathlib.Path(__file__).resolve().parents[2]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

def url():
    if os.environ.get("MODE", "file") == "file":
        return (ROOT / "index.html").as_uri()
    base = pathlib.Path(tempfile.mkdtemp())
    shutil.copytree(ROOT, base / "pc-sim-racing-builder")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(base)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{server.server_port}/pc-sim-racing-builder/index.html"
