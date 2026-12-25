<?php
require __DIR__ . '/config.php';
require __DIR__ . '/lib/KontrolDiagnosa.php';
require __DIR__ . '/lib/AntarmukaWeb.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php'); exit; }

$kontrol = new KontrolDiagnosa(koneksi());
$sah = array_column($kontrol->ambilGejala(), 'kode_gejala');
$fakta = [];
$kurang = [];
foreach ((array) ($_POST['pilih'] ?? []) as $g) {
    if (!is_string($g) || !in_array($g, $sah, true)) continue;
    $v = $_POST['yakin'][$g] ?? '';
    if (is_string($v) && array_key_exists($v, SKALA)) $fakta[$g] = (float) $v;
    else $kurang[] = $g;
}
$hasil = [];
$pesan = '';
if ($kurang) $pesan = 'Pilih tingkat keyakinan untuk gejala: ' . implode(', ', $kurang) . '.';
elseif (!$fakta) $pesan = 'Anda belum memilih gejala.';
else {
    $hasil = $kontrol->prosesDiagnosa($fakta);
    $kontrol->simpan($fakta, $hasil);
    if (!$hasil) $pesan = 'Diagnosa tidak ditemukan. Gejala yang Anda pilih belum memenuhi satu aturan pun.';
}
(new AntarmukaWeb())->tampilHasil($hasil, $pesan);
