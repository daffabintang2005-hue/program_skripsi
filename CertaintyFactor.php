<?php
require_once __DIR__ . "/Antarmuka.php";

class CertaintyFactor implements IHitungCF {
    // Persamaan 2.1
    public function hitungCFGejala(float $cfPakar, float $cfPengguna): float {
        return $cfPakar * $cfPengguna;
    }
    // Persamaan 2.2, bertahap
    public function gabungCF(array $daftarCF): float {
        $cf = 0.0;
        foreach ($daftarCF as $x) {
            $cf = $cf + $x * (1 - $cf);
        }
        return $cf;
    }
    // Persamaan 2.3
    public function hitungPersentase(float $cf): float {
        return round($cf * 100, 2);
    }
}
