CREATE DATABASE IF NOT EXISTS web_osis
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE web_osis;

CREATE TABLE IF NOT EXISTS osis_settings (
  key_name VARCHAR(64) PRIMARY KEY,
  json_value LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pengurus_inti (
  id VARCHAR(64) PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  jabatan VARCHAR(150) NOT NULL,
  kelas VARCHAR(32) NOT NULL,
  motto TEXT NOT NULL,
  image_url VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sekbid (
  nomor INT PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  singkatan VARCHAR(120) NOT NULL,
  koordinator VARCHAR(150) NOT NULL,
  kelas VARCHAR(32) NOT NULL,
  deskripsi TEXT NOT NULL,
  fokus_json LONGTEXT NOT NULL,
  image_url VARCHAR(500) DEFAULT ''
);

CREATE TABLE IF NOT EXISTS proker (
  id VARCHAR(64) PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  sekbid_nomor INT NOT NULL,
  sekbid_nama VARCHAR(150) NOT NULL,
  status ENUM('Terlaksana', 'Berjalan', 'Direncanakan') NOT NULL DEFAULT 'Direncanakan',
  jadwal VARCHAR(120) NOT NULL,
  deskripsi TEXT NOT NULL,
  target_peserta VARCHAR(200) NOT NULL,
  image_url VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS berita (
  slug VARCHAR(180) PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  kategori VARCHAR(64) NOT NULL,
  tanggal VARCHAR(64) NOT NULL,
  penulis VARCHAR(150) NOT NULL,
  ringkasan TEXT NOT NULL,
  konten_json LONGTEXT NOT NULL,
  accent_color VARCHAR(120) NOT NULL,
  image_url VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS galeri (
  id VARCHAR(64) PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  kategori VARCHAR(80) NOT NULL,
  tanggal VARCHAR(64) NOT NULL,
  deskripsi TEXT NOT NULL,
  gradient VARCHAR(150) NOT NULL,
  image_url VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS aspirasi (
  id VARCHAR(64) PRIMARY KEY,
  anonim TINYINT(1) NOT NULL DEFAULT 0,
  nama VARCHAR(150) NOT NULL,
  kelas VARCHAR(32) NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  pesan TEXT NOT NULL,
  status ENUM('Baru', 'Dibaca', 'Ditindaklanjuti') NOT NULL DEFAULT 'Baru',
  created_at VARCHAR(64) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  nama VARCHAR(150) NOT NULL,
  role ENUM('Super Admin', 'Pengurus OSIS') NOT NULL DEFAULT 'Pengurus OSIS',
  password_hash VARCHAR(255) NOT NULL,
  created_at VARCHAR(64) NOT NULL
);

