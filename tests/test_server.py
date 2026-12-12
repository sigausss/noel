import json
import sqlite3
import sys
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.request import urlopen

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import server

class AppTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp=tempfile.TemporaryDirectory()
        cls.original_db=server.DB
        server.DB=Path(cls.temp.name)/'test.sqlite'
        server.init_db()
        cls.http=server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        cls.thread=threading.Thread(target=cls.http.serve_forever,daemon=True)
        cls.thread.start()
        cls.base=f'http://127.0.0.1:{cls.http.server_port}'

    @classmethod
    def tearDownClass(cls):
        cls.http.shutdown()
        cls.http.server_close()
        server.DB=cls.original_db
        cls.temp.cleanup()

    def test_seed_idempotent_and_preserves_import_status(self):
        with sqlite3.connect(server.DB) as db:
            db.execute("UPDATE resources SET status='downloaded' WHERE id='glasses-ipoly'")
        server.init_db()
        rows=server.resources()
        self.assertEqual(len(rows),len(json.loads((server.ROOT / "data/sources.json").read_text())))
        self.assertEqual(next(r for r in rows if r['id']=='glasses-ipoly')['status'],'downloaded')

    def test_api_serves_credits_from_database(self):
        with urlopen(self.base+'/api/credits') as r:
            rows=json.load(r)
            self.assertTrue(any(x['artist']=='iPoly3D' and x['license']=='CC0' for x in rows))
            self.assertIn('no-store',r.headers['Cache-Control'])

    def test_app_and_health(self):
        with urlopen(self.base+'/api/health') as r:
            self.assertEqual(json.load(r),{'ok':True})
        with urlopen(self.base+'/?demo=1') as r:
            self.assertIn(b'main.mjs',r.read())

if __name__=='__main__':
    unittest.main()
