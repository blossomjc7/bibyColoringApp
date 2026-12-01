-- Cloudflare D1 SQLite Schema for bibyColoringApp

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    display_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coloring_books (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    subtitle TEXT,
    child_name TEXT,
    author_name TEXT,
    target_age TEXT NOT NULL DEFAULT '4-8',
    category TEXT NOT NULL,
    subject TEXT NOT NULL,
    object_nodes TEXT,
    line_style TEXT DEFAULT 'bold-pixie',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coloring_pages (
    id TEXT PRIMARY KEY,
    book_id TEXT NOT NULL REFERENCES coloring_books(id) ON DELETE CASCADE,
    page_number INTEGER NOT NULL,
    chapter_title TEXT NOT NULL,
    caption TEXT,
    coloring_prompt TEXT NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(book_id, page_number)
);

CREATE INDEX IF NOT EXISTS idx_books_created ON coloring_books(created_at);
CREATE INDEX IF NOT EXISTS idx_coloring_pages_book_id ON coloring_pages(book_id);
