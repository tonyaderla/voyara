-- ====================================================================
-- VOYARA LUXURY TRAVEL PLATFORM — RELATIONAL DATABASE SCHEMA (MySQL 8+)
-- Milestone 3: Stage 13 — Database Design & Entity Architecture
-- ====================================================================

-- 1. Create and select the database
CREATE DATABASE IF NOT EXISTS voyara_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE voyara_db;

-- --------------------------------------------------------------------
-- TABLE 1: USERS
-- Represents guests and platform administrators
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- --------------------------------------------------------------------
-- TABLE 2: DESTINATIONS
-- Represents the handpicked luxury sovereign enclaves
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS destinations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    location VARCHAR(150) NOT NULL,
    category ENUM('COASTAL', 'ALPINE', 'CULTURAL', 'ISLAND', 'DESERT') NOT NULL,
    price_per_night DECIMAL(10, 2) NOT NULL,
    rating DECIMAL(2, 1) NOT NULL DEFAULT 5.0,
    reviews_count INT NOT NULL DEFAULT 0,
    image_url VARCHAR(500) NOT NULL,
    tag VARCHAR(50) NULL,
    description TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- --------------------------------------------------------------------
-- TABLE 3: BOOKINGS (RESERVATION DOSSIERS)
-- 1:N relationship with USERS and 1:N relationship with DESTINATIONS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dossier_code VARCHAR(30) NOT NULL UNIQUE, -- e.g., 'VY-2026-8812'
    user_id BIGINT NOT NULL,
    destination_id BIGINT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    nights INT NOT NULL,
    guests INT NOT NULL DEFAULT 2,
    guest_name VARCHAR(100) NOT NULL,
    guest_email VARCHAR(150) NOT NULL,
    total_investment DECIMAL(10, 2) NOT NULL,
    status ENUM('CONFIRMED', 'CANCELLED', 'COMPLETED') NOT NULL DEFAULT 'CONFIRMED',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_booking_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_booking_destination
        FOREIGN KEY (destination_id) REFERENCES destinations(id)
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- --------------------------------------------------------------------
-- TABLE 4: TRIPS (ITINERARY EXPEDITIONS)
-- 1:N relationship with USERS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS trips (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    destination_title VARCHAR(200) NOT NULL,
    cover_image VARCHAR(500) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_trip_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- --------------------------------------------------------------------
-- TABLE 5: ITINERARY_ITEMS (DAILY MILESTONES)
-- 1:N relationship with TRIPS (Deleting a trip deletes its milestones)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS itinerary_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    trip_id BIGINT NOT NULL,
    day_number INT NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    category VARCHAR(50) NOT NULL,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_itinerary_trip
        FOREIGN KEY (trip_id) REFERENCES trips(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- --------------------------------------------------------------------
-- TABLE 6: USER_FAVORITES (SAVED DESTINATIONS JOIN TABLE)
-- M:N relationship between USERS and DESTINATIONS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_favorites (
    user_id BIGINT NOT NULL,
    destination_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (user_id, destination_id),

    CONSTRAINT fk_fav_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_fav_destination
        FOREIGN KEY (destination_id) REFERENCES destinations(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- ====================================================================
-- SEED DATA: INITIAL ENCLAVES (Matching src/data/destinations.js)
-- ====================================================================

-- 1. Insert Sample User (for local testing)
INSERT INTO users (id, email, password_hash, full_name, role)
VALUES (1, 'alex.harrison@voyara.com', '$2a$12$sampleHashedPasswordVoyara2026', 'Alex Harrison', 'USER')
ON DUPLICATE KEY UPDATE email=email;

-- 2. Insert Destinations
INSERT INTO destinations (id, title, location, category, price_per_night, rating, reviews_count, image_url, tag, description)
VALUES 
(1, 'Kyoto Bamboo Sanctuary', 'Arashiyama, Kyoto, Japan', 'CULTURAL', 450.00, 4.9, 128, 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80', 'Architectural Enclave', 'Experience complete architectural serenity in this handpicked cultural sanctuary.'),
(2, 'Amalfi Cliffside Villa', 'Positano, Amalfi Coast, Italy', 'COASTAL', 680.00, 4.8, 94, 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', 'Private Marina', 'Private clifftop villa overlooking the Tyrrhenian Sea with yacht charter access.'),
(3, 'Swiss Alpine Monolith', 'Zermatt, Valais, Switzerland', 'ALPINE', 820.00, 5.0, 76, 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80', 'Sovereign Retreat', 'High-altitude modernist estate with direct Matterhorn views and private ski trail access.'),
(4, 'Santorini Cliffside Haven', 'Oia, Santorini, Greece', 'ISLAND', 490.00, 4.9, 142, 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80', 'Signature Suite', 'Sun-bleached cycladic cave suite suspended above the Aegean volcanic caldera.'),
(5, 'Sahara Starlit Pavilion', 'Merzouga Dunes, Morocco', 'DESERT', 390.00, 4.7, 61, 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80', 'Starlit Oasis', 'Architectural Berber pavilion nestled in deep amber dunes with astronomical observatory.'),
(6, 'Bali Rainforest Enclave', 'Ubud, Bali, Indonesia', 'CULTURAL', 340.00, 4.8, 115, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', 'Wellness Sanctuary', 'Canopy-level villa floating over the Ayung River canyon with holistic Ayurvedic spa.')
ON DUPLICATE KEY UPDATE title=title;

-- 3. Insert Initial Sample Booking
INSERT INTO bookings (id, dossier_code, user_id, destination_id, check_in, check_out, nights, guests, guest_name, guest_email, total_investment, status)
VALUES (1, 'VY-2026-8812', 1, 4, '2026-11-12', '2026-11-16', 4, 2, 'Alex Harrison', 'alex.harrison@voyara.com', 2025.00, 'CONFIRMED')
ON DUPLICATE KEY UPDATE dossier_code=dossier_code;
