"""Local development server. Camera images never reach this server."""
import argparse
import json
import mimetypes
import sqlite3
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DB = ROOT / 'data' / 'credits.sqlite'

def init_db():
    DB.parent.mkdir(exist_ok=True)
    with sqlite3.connect(DB) as db:
        db.executescript((ROOT / 'data' / 'schema.sql').read_text())
        for row in json.loads((ROOT / 'data' / 'sources.json').read_text()):
            db.execute('INSERT OR IGNORE INTO resources (id,title,artist,license,source_url,kind,status,notes) VALUES (:id,:title,:artist,:license,:source_url,:kind,:status,:notes)', row)

def resources():
    with sqlite3.connect(DB) as db:
        db.row_factory = sqlite3.Row
        return [dict(row) for row in db.execute('SELECT * FROM resources ORDER BY id')]

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / 'app'), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path in ('/api/credits', '/api/health'):
            payload = resources() if path == '/api/credits' else {'ok': True}
            body = json.dumps(payload, ensure_ascii=False).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def end_headers(self):
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8000)
    parser.add_argument('--host', default='127.0.0.1')
    args = parser.parse_args()
    init_db()
    mimetypes.add_type('text/javascript', '.mjs')
    print(f'Atelier Noël : http://{args.host}:{args.port}/ — démo : /?demo=1', flush=True)
    ThreadingHTTPServer((args.host, args.port), Handler).serve_forever()
