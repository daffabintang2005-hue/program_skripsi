<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sistem Pakar Diagnosa Kerusakan Hardware</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="hero">
  <span class="label">DTC Multimedia</span>
  <h1>Sistem Pakar Diagnosa Kerusakan Hardware Komputer</h1>
  <p>Centang gejala yang komputer Anda alami, lalu pilih seberapa yakin Anda.</p>
</header>
<main>
<input type="search" id="cari" class="cari" placeholder="Cari gejala, misalnya: beep, layar, kipas" aria-label="Cari gejala">
<form method="post" action="hasil.php">
<div class="daftar">
<?php foreach ($gejala as $g): $k = e($g['kode_gejala']); ?>
<div class="gejala">
  <input type="checkbox" name="pilih[]" value="<?= $k ?>" id="<?= $k ?>">
  <label for="<?= $k ?>"><span class="kode"><?= $k ?></span><?= e($g['nama_gejala']) ?></label>
  <select name="yakin[<?= $k ?>]" aria-label="Keyakinan <?= $k ?>">
    <option value="">Seberapa yakin?</option>
    <?php foreach (SKALA as $v => $n): ?><option value="<?= $v ?>"><?= $n ?></option><?php endforeach; ?>
  </select>
</div>
<?php endforeach; ?>
</div>
<div class="bar">
  <span id="jumlah">0 gejala dipilih</span>
  <button type="submit">Diagnosa</button>
</div>
</form>
</main>
<script>
document.documentElement.classList.add('js');
const kotak = document.querySelectorAll('.gejala input');
function perbarui() {
  let n = 0;
  kotak.forEach(c => {
    const kartu = c.closest('.gejala');
    kartu.classList.toggle('dipilih', c.checked);
    kartu.querySelector('select').required = c.checked;
    if (c.checked) n++;
  });
  document.getElementById('jumlah').textContent = n + ' gejala dipilih';
}
kotak.forEach(c => c.addEventListener('change', perbarui));
perbarui();
// Gejala yang sudah dicentang tetap terlihat saat mencari.
document.getElementById('cari').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  kotak.forEach(c => {
    const kartu = c.closest('.gejala');
    kartu.hidden = !c.checked && !kartu.textContent.toLowerCase().includes(q);
  });
});
</script>
</body>
</html>
