<?php
// Antarmuka pada component diagram
interface IForwardChaining {
    public function cocokkanAturan(array $aturan, array $fakta): array;
}
interface IHitungCF {
    public function hitungCFGejala(float $cfPakar, float $cfPengguna): float;
    public function gabungCF(array $daftarCF): float;
    public function hitungPersentase(float $cf): float;
}
interface IBasisPengetahuan {
    public function ambilGejala(): array;
}
