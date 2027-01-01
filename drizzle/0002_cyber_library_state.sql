DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE shelf (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL UNIQUE, status TEXT NOT NULL DEFAULT 'saved', progress INTEGER NOT NULL DEFAULT 0, chapter INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE highlights (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, chapter INTEGER NOT NULL DEFAULT 0, text TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE notes (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, chapter INTEGER NOT NULL DEFAULT 0, text TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE history (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, action TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE steps (step_id TEXT PRIMARY KEY, done INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE phase_progress (phase_id TEXT PRIMARY KEY, percent REAL NOT NULL, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE daily (id INTEGER PRIMARY KEY, date_label TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, checkpoint TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
