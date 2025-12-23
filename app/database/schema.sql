CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mekanlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    age_min INTEGER DEFAULT 0,
    age_max INTEGER DEFAULT 100,
    rating REAL DEFAULT 0.0,
    address TEXT,
    maps_url TEXT,
    description TEXT,
    image_url TEXT,
    phone TEXT,
    opening_hours TEXT,
    price_range TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS yorumlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mekan_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    rating INTEGER CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    mekan_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE,
    UNIQUE(user_id, mekan_id)
);

CREATE TABLE IF NOT EXISTS recent_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    mekan_id INTEGER NOT NULL,
    viewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_mekanlar_category ON mekanlar(category);
CREATE INDEX IF NOT EXISTS idx_mekanlar_rating ON mekanlar(rating DESC);
CREATE INDEX IF NOT EXISTS idx_mekanlar_age ON mekanlar(age_min, age_max);
CREATE INDEX IF NOT EXISTS idx_yorumlar_mekan ON yorumlar(mekan_id);
CREATE INDEX IF NOT EXISTS idx_yorumlar_user ON yorumlar(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_mekan ON favorites(mekan_id);
CREATE INDEX IF NOT EXISTS idx_recent_user ON recent_views(user_id);
CREATE INDEX IF NOT EXISTS idx_recent_viewed ON recent_views(viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
