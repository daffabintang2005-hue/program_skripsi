<?php
// Sesuaikan dengan server Anda. Nilai bawaan cocok untuk XAMPP.
const DB_HOST = 'localhost';
const DB_NAME = 'sistem_pakar';
const DB_USER = 'root';
const DB_PASS = '';

// Tabel 4.7: skala keyakinan pengguna
const SKALA = ['0.0' => 'Tidak tahu', '0.2' => 'Tidak yakin', '0.4' => 'Sedikit yakin',
               '0.6' => 'Cukup yakin', '0.8' => 'Yakin', '1.0' => 'Sangat yakin'];

function koneksi(): PDO {
    return new PDO('mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
}
function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
