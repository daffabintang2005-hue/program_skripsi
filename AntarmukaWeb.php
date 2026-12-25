<?php
/** «boundary» */
class AntarmukaWeb {
    public function tampilInput(array $gejala): void {
        require __DIR__ . '/../views/input.php';
    }
    public function tampilHasil(array $hasil, string $pesan): void {
        require __DIR__ . '/../views/hasil.php';
    }
}
