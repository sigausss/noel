PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS resources (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 artist TEXT NOT NULL,
 license TEXT NOT NULL,
 source_url TEXT NOT NULL,
 kind TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('original','pending','downloaded','blocked')),
 notes TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS downloads (
 id INTEGER PRIMARY KEY,
 resource_id TEXT NOT NULL REFERENCES resources(id),
 url TEXT NOT NULL,
 path TEXT,
 sha256 TEXT,
 downloaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 error TEXT
);
