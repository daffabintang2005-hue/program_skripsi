<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hasil Diagnosa</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="hero">
  <span class="label">DTC Multimedia</span>
  <h1>Hasil Diagnosa</h1>
  <p>Kerusakan diurutkan dari persentase tertinggi.</p>
</header>
<main>
<?php if ($pesan): ?><p class="kartu"><?= e($pesan) ?></p><?php endif; ?>
<?php foreach ($hasil as $i => $r): ?>
<section class="kartu<?= $i === 0 ? ' utama' : '' ?>">
  <div class="judul">
    <strong><?= $i + 1 ?>. <?= e($r['kode_kerusakan'] . ' ' . $r['nama_kerusakan']) ?></strong>
    <span><?= number_format($r['persentase'], 2, ',', '.') ?>%</span>
  </div>
  <div class="batang"><div style="width: <?= (float) $r['persentase'] ?>%"></div></div>
  <p><b>Solusi:</b> <?= e($r['solusi']) ?></p>
</section>
<?php endforeach; ?>
<p class="catatan">Hasil ini diagnosa awal. Teknisi tetap memeriksa komputer secara fisik.</p>
<a class="tombol" href="index.php">Diagnosa lagi</a>
</main>
</body>
</html>
