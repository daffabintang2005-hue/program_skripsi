<?php
require __DIR__ . '/config.php';
require __DIR__ . '/lib/KontrolDiagnosa.php';
require __DIR__ . '/lib/AntarmukaWeb.php';

$kontrol = new KontrolDiagnosa(koneksi());
(new AntarmukaWeb())->tampilInput($kontrol->ambilGejala());
