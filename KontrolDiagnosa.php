<?php
require_once __DIR__ . '/Antarmuka.php';
require_once __DIR__ . '/Entitas.php';
require_once __DIR__ . '/ForwardChaining.php';
require_once __DIR__ . '/CertaintyFactor.php';

/** «control» */
class KontrolDiagnosa implements IBasisPengetahuan {
    public function __construct(private PDO $db) {}

    public function ambilGejala(): array {
        return (new Gejala($this->db))->daftar();
    }

    /** $fakta = [kode_gejala => CF pengguna] */
    public function prosesDiagnosa(array $fakta): array {
        $fc = new ForwardChaining();
        $cf = new CertaintyFactor();
        $aktif = $fc->cocokkanAturan((new Aturan($this->db))->ambilAturan(), $fakta);

        // CF gejala dikumpulkan per kerusakan; setiap gejala dihitung satu kali.
        $perKerusakan = [];
        foreach ($aktif as $a) {
            foreach ($a['gejala'] as $gejala => $cfPakar) {
                $perKerusakan[$a['kerusakan']][$gejala] = $cf->hitungCFGejala($cfPakar, $fakta[$gejala]);
            }
        }

        $hasil = [];
        $kerusakan = new Kerusakan($this->db);
        foreach ($perKerusakan as $kode => $daftar) {
            $gabungan = $cf->gabungCF($daftar);
            $hasil[] = $kerusakan->cari($kode) + ['cf' => $gabungan, 'persentase' => $cf->hitungPersentase($gabungan)];
        }
        return $this->urutkan($hasil);
    }

    public function urutkan(array $hasil): array {
        usort($hasil, fn($a, $b) => [$b['cf'], $a['kode_kerusakan']] <=> [$a['cf'], $b['kode_kerusakan']]);
        return $hasil;
    }

    public function simpan(array $fakta, array $hasil): void {
        $this->db->beginTransaction();
        $id = (new Diagnosa($this->db))->simpan();
        (new DetailDiagnosa($this->db))->simpan($id, $fakta);
        (new HasilDiagnosa($this->db))->simpan($id, $hasil);
        $this->db->commit();
    }
}
