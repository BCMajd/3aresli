# -*- coding: utf-8 -*-
"""Local preview server with Vercel-like clean URL support."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class CleanHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        raw_path, _, query = self.path.partition("?")
        file_path = Path(self.translate_path(raw_path))
        if not file_path.exists():
            if file_path.with_suffix(".html").exists():
                raw_path = raw_path + ".html"
            elif (file_path / "index.html").exists():
                raw_path = raw_path.rstrip("/") + "/index.html"
        self.path = raw_path + (("?" + query) if query else "")
        return super().do_GET()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8000), CleanHandler)
    print("Serving http://127.0.0.1:8000 with clean URLs")
    server.serve_forever()
