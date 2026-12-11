
CREATE DATABASE IF NOT EXISTS debatetanaw;
USE debatetanaw;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS speaker_scores;
DROP TABLE IF EXISTS ballots;
DROP TABLE IF EXISTS matches;
DROP TABLE IF EXISTS rooms;
DROP TABLE IF EXISTS speakers;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS rounds;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('tab_director', 'adjudicator') NOT NULL,
    account_status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TEAMS
CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(100) NOT NULL UNIQUE,
    department_name VARCHAR(100) NOT NULL,
    total_wins INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. SPEAKERS
CREATE TABLE speakers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    speaker_name VARCHAR(100) NOT NULL,
    total_score DECIMAL(8,2) DEFAULT 0,
    FOREIGN KEY (team_id) REFERENCES teams(id)
        ON DELETE CASCADE
);

-- 4. ROUNDS
CREATE TABLE rounds (
    id INT AUTO_INCREMENT PRIMARY KEY,
    round_number INT NOT NULL UNIQUE,
    round_status ENUM('pending', 'ongoing', 'completed', 'released')
        DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. ROOMS
CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(50) NOT NULL UNIQUE
);

-- 6. MATCHES
CREATE TABLE matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    round_id INT NOT NULL,
    team_a_id INT NOT NULL,
    team_b_id INT NOT NULL,
    room_id INT,
    adjudicator_id INT,
    match_status ENUM('pending', 'completed') DEFAULT 'pending',

    FOREIGN KEY (round_id) REFERENCES rounds(id),
    FOREIGN KEY (team_a_id) REFERENCES teams(id),
    FOREIGN KEY (team_b_id) REFERENCES teams(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    FOREIGN KEY (adjudicator_id) REFERENCES users(id),

    CHECK (team_a_id <> team_b_id)
);

-- 7. BALLOTS
CREATE TABLE ballots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL UNIQUE,
    adjudicator_id INT NOT NULL,
    winner_team_id INT NOT NULL,
    reason TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (match_id) REFERENCES matches(id),
    FOREIGN KEY (adjudicator_id) REFERENCES users(id),
    FOREIGN KEY (winner_team_id) REFERENCES teams(id)
);

-- 8. SPEAKER SCORES
CREATE TABLE speaker_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ballot_id INT NOT NULL,
    speaker_id INT NOT NULL,
    score DECIMAL(5,2) NOT NULL,

    FOREIGN KEY (ballot_id) REFERENCES ballots(id)
        ON DELETE CASCADE,
    FOREIGN KEY (speaker_id) REFERENCES speakers(id)
);

-- SAMPLE TEAMS
INSERT INTO teams (team_name, department_name) VALUES
('Team Alpha', 'BSIT'),
('Team Bravo', 'BSIT'),
('Team Charlie', 'BSBA'),
('Team Delta', 'BSBA'),
('Team Echo', 'EDUC'),
('Team Foxtrot', 'EDUC'),
('Team Golf', 'BSHM'),
('Team Hotel', 'BSHM');

-- SAMPLE SPEAKERS
INSERT INTO speakers (team_id, speaker_name) VALUES
(1, 'Alpha Speaker 1'),
(1, 'Alpha Speaker 2'),
(2, 'Bravo Speaker 1'),
(2, 'Bravo Speaker 2'),
(3, 'Charlie Speaker 1'),
(3, 'Charlie Speaker 2'),
(4, 'Delta Speaker 1'),
(4, 'Delta Speaker 2'),
(5, 'Echo Speaker 1'),
(5, 'Echo Speaker 2'),
(6, 'Foxtrot Speaker 1'),
(6, 'Foxtrot Speaker 2'),
(7, 'Golf Speaker 1'),
(7, 'Golf Speaker 2'),
(8, 'Hotel Speaker 1'),
(8, 'Hotel Speaker 2');

-- SAMPLE ROUND
INSERT INTO rounds (round_number, round_status) VALUES
(1, 'pending');

-- SAMPLE ROOMS
INSERT INTO rooms (room_name) VALUES
('Room 101'),
('Room 102'),
('Room 103'),

CREATE DATABASE IF NOT EXISTS debatetanaw;
USE debatetanaw;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS speaker_scores;
DROP TABLE IF EXISTS ballots;
DROP TABLE IF EXISTS matches;
DROP TABLE IF EXISTS rooms;
DROP TABLE IF EXISTS speakers;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS rounds;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('tab_director', 'adjudicator') NOT NULL,
    account_status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TEAMS
CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(100) NOT NULL UNIQUE,
    department_name VARCHAR(100) NOT NULL,
    total_wins INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. SPEAKERS
CREATE TABLE speakers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    speaker_name VARCHAR(100) NOT NULL,
    total_score DECIMAL(8,2) DEFAULT 0,
    FOREIGN KEY (team_id) REFERENCES teams(id)
        ON DELETE CASCADE
);

-- 4. ROUNDS
CREATE TABLE rounds (
    id INT AUTO_INCREMENT PRIMARY KEY,
    round_number INT NOT NULL UNIQUE,
    round_status ENUM('pending', 'ongoing', 'completed', 'released')
        DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. ROOMS
CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(50) NOT NULL UNIQUE
);

-- 6. MATCHES
CREATE TABLE matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    round_id INT NOT NULL,
    team_a_id INT NOT NULL,
    team_b_id INT NOT NULL,
    room_id INT,
    adjudicator_id INT,
    match_status ENUM('pending', 'completed') DEFAULT 'pending',

    FOREIGN KEY (round_id) REFERENCES rounds(id),
    FOREIGN KEY (team_a_id) REFERENCES teams(id),
    FOREIGN KEY (team_b_id) REFERENCES teams(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    FOREIGN KEY (adjudicator_id) REFERENCES users(id),

    CHECK (team_a_id <> team_b_id)
);

-- 7. BALLOTS
CREATE TABLE ballots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL UNIQUE,
    adjudicator_id INT NOT NULL,
    winner_team_id INT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (match_id) REFERENCES matches(id),
    FOREIGN KEY (adjudicator_id) REFERENCES users(id),
    FOREIGN KEY (winner_team_id) REFERENCES teams(id)
);

-- 8. SPEAKER SCORES
CREATE TABLE speaker_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ballot_id INT NOT NULL,
    speaker_id INT NOT NULL,
    score DECIMAL(5,2) NOT NULL,

    FOREIGN KEY (ballot_id) REFERENCES ballots(id)
        ON DELETE CASCADE,
    FOREIGN KEY (speaker_id) REFERENCES speakers(id)
);

-- SAMPLE TEAMS
INSERT INTO teams (team_name, department_name) VALUES
('Team Alpha', 'BSIT'),
('Team Bravo', 'BSIT'),
('Team Charlie', 'BSBA'),
('Team Delta', 'BSBA'),
('Team Echo', 'EDUC'),
('Team Foxtrot', 'EDUC'),
('Team Golf', 'BSHM'),
('Team Hotel', 'BSHM');

-- SAMPLE SPEAKERS
INSERT INTO speakers (team_id, speaker_name) VALUES
(1, 'Alpha Speaker 1'),
(1, 'Alpha Speaker 2'),
(2, 'Bravo Speaker 1'),
(2, 'Bravo Speaker 2'),
(3, 'Charlie Speaker 1'),
(3, 'Charlie Speaker 2'),
(4, 'Delta Speaker 1'),
(4, 'Delta Speaker 2'),
(5, 'Echo Speaker 1'),
(5, 'Echo Speaker 2'),
(6, 'Foxtrot Speaker 1'),
(6, 'Foxtrot Speaker 2'),
(7, 'Golf Speaker 1'),
(7, 'Golf Speaker 2'),
(8, 'Hotel Speaker 1'),
(8, 'Hotel Speaker 2');

-- SAMPLE ROUND
INSERT INTO rounds (round_number, round_status) VALUES
(1, 'pending');

-- SAMPLE ROOMS
INSERT INTO rooms (room_name) VALUES
('Room 101'),
('Room 102'),
('Room 103'),
('Room 104');