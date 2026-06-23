-- ═══════════════════════════════════════════════════════════════════
-- Main D'or Services — Script d'initialisation de la base de données
-- ═══════════════════════════════════════════════════════════════════

-- Créer la base de données (à exécuter en tant que superuser si besoin)
-- CREATE DATABASE maindorservices;

-- Types ENUM
CREATE TYPE service_type AS ENUM (
    'RESIDENTIAL', 'COMMERCIAL', 'HOTEL', 'SCHOOL', 'PUBLIC_SPACE', 'OTHER'
);

CREATE TYPE request_status AS ENUM (
    'NEW', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'
);

-- Table des demandes de contact
CREATE TABLE IF NOT EXISTS contact_requests (
    id             BIGSERIAL PRIMARY KEY,
    full_name      VARCHAR(100)    NOT NULL,
    email          VARCHAR(255)    NOT NULL,
    phone          VARCHAR(30)     NOT NULL,
    service_type   VARCHAR(20)     NOT NULL,
    message        TEXT            NOT NULL,
    preferred_date VARCHAR(50),
    status         VARCHAR(20)     NOT NULL DEFAULT 'NEW',
    created_at     TIMESTAMP       NOT NULL DEFAULT NOW()
);

-- Table des administrateurs
CREATE TABLE IF NOT EXISTS admin_users (
    id            BIGSERIAL PRIMARY KEY,
    username      VARCHAR(50)  NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(20)  NOT NULL DEFAULT 'ADMIN'
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_contact_requests_status     ON contact_requests(status);
CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at ON contact_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_requests_email      ON contact_requests(email);

-- ─── Administrateur par défaut ────────────────────────────────────────────────
-- Mot de passe : Admin@2024!  (bcrypt hash)
-- IMPORTANT : Changez ce mot de passe après la première connexion !
INSERT INTO admin_users (username, password_hash, role)
VALUES ('admin', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN')
ON CONFLICT (username) DO NOTHING;
