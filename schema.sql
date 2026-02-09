
-- Enable foreign keys support
PRAGMA foreign_keys = ON;

-- --- CLEAN SLATE PROTOCOL ---
-- Drop tables if they exist to clear all old data and ensure clean schema
DROP TABLE IF EXISTS post_comments;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS matches;
DROP TABLE IF EXISTS territories;
DROP TABLE IF EXISTS user_follows;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS user_badges;
DROP TABLE IF EXISTS player_stats;
DROP TABLE IF EXISTS courts;
DROP TABLE IF EXISTS pickup_games;
DROP TABLE IF EXISTS court_ratings;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS users;

-- --- RECREATE STRUCTURE FOR SKATE-DOMINATION ---

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK(role IN ('OWNER', 'PLAYER')),
    team_id TEXT,
    avatar_url TEXT,
    bio TEXT,
    location TEXT,
    position TEXT, -- Stance (Goofy, Regular)
    shirt_number INTEGER, -- Kept for compatibility (Deck size?)
    onboarding_completed INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Player Stats Table
CREATE TABLE IF NOT EXISTS player_stats (
    user_id TEXT PRIMARY KEY,
    matches_played INTEGER DEFAULT 0, -- Sessions/Battles participated
    goals INTEGER DEFAULT 0, -- Tricks Landed / Game of SKATE points
    mvps INTEGER DEFAULT 0, -- Best Trick awards
    rating REAL DEFAULT 0.0, -- Style Rating
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. User Badges Table
CREATE TABLE IF NOT EXISTS user_badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    badge_name TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Teams Table (Crews)
CREATE TABLE IF NOT EXISTS teams (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    logo_url TEXT,
    wins INTEGER DEFAULT 0,
    losses INTEGER DEFAULT 0,
    draws INTEGER DEFAULT 0,
    territory_color TEXT,
    owner_id TEXT,
    category TEXT, -- 'Street', 'Park', 'Bowl', 'Vert', 'Downhill', 'Mix'
    home_turf TEXT,
    city TEXT,
    state TEXT,
    neighborhood TEXT,
    bio TEXT,
    FOREIGN KEY(owner_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 5. User Follows Team
CREATE TABLE IF NOT EXISTS user_follows (
    user_id TEXT NOT NULL,
    team_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, team_id),
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY(team_id) REFERENCES teams(id) ON DELETE CASCADE
);

-- 6. Territories Table (Picos Dominados)
CREATE TABLE IF NOT EXISTS territories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    owner_team_id TEXT,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    points INTEGER DEFAULT 0,
    FOREIGN KEY(owner_team_id) REFERENCES teams(id) ON DELETE SET NULL
);

-- 7. Courts Table (Skate Spots / Pistas)
CREATE TABLE IF NOT EXISTS courts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT,
    cep TEXT,
    number TEXT,
    phone TEXT,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    registered_by_team_id TEXT,
    is_paid INTEGER DEFAULT 0, -- 0 = Street/Free, 1 = Skatepark/Paid
    rating REAL DEFAULT 0,
    rating_count INTEGER DEFAULT 0
);

-- 8. Court Ratings
CREATE TABLE IF NOT EXISTS court_ratings (
    court_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    rating INTEGER NOT NULL,
    PRIMARY KEY (court_id, user_id),
    FOREIGN KEY(court_id) REFERENCES courts(id) ON DELETE CASCADE,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 9. Matches Table (Sessões / Batalhas de Crew)
CREATE TABLE IF NOT EXISTS matches (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    location_name TEXT NOT NULL,
    court_id TEXT,
    home_team_id TEXT NOT NULL,
    away_team_name TEXT NOT NULL,
    away_team_id TEXT,
    home_score INTEGER DEFAULT 0, -- SKATE Letters or Points
    away_score INTEGER DEFAULT 0,
    is_verified INTEGER DEFAULT 0,
    status TEXT, -- SCHEDULED, FINISHED, PENDING, CANCELLED
    goals TEXT, -- JSON string for tricks log / specific points
    FOREIGN KEY(home_team_id) REFERENCES teams(id) ON DELETE CASCADE
);

-- 10. Pickup Games (Sessões Abertas / Peladas)
CREATE TABLE IF NOT EXISTS pickup_games (
    id TEXT PRIMARY KEY,
    host_id TEXT NOT NULL,
    host_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    date TEXT NOT NULL,
    location_name TEXT NOT NULL,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    max_players INTEGER DEFAULT 14,
    price REAL DEFAULT 0,
    confirmed_players TEXT -- JSON Array of IDs
);

-- 11. Posts Table (Feed Social)
CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    author_role TEXT,
    content TEXT NOT NULL,
    image_url TEXT,
    likes INTEGER DEFAULT 0,
    timestamp TEXT NOT NULL,
    team_id TEXT,
    match_opponent TEXT,
    match_result TEXT,
    match_location TEXT,
    FOREIGN KEY(author_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY(team_id) REFERENCES teams(id) ON DELETE CASCADE
);

-- 12. Post Comments Table
CREATE TABLE IF NOT EXISTS post_comments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    content TEXT NOT NULL,
    timestamp TEXT NOT NULL,
    FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
);

-- 13. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    related_id TEXT,
    related_image TEXT,
    read INTEGER DEFAULT 0,
    timestamp TEXT NOT NULL,
    action_data TEXT -- JSON data for actions (invites, match dates, etc)
);
