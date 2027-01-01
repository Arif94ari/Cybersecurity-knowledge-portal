CREATE TABLE beginner_lessons (lesson_id TEXT PRIMARY KEY, done INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE beginner_state (id INTEGER PRIMARY KEY, last_lesson_id TEXT NOT NULL DEFAULT '', updated_at INTEGER NOT NULL);
