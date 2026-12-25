<?php
/** «entity» sesuai class diagram */
class Gejala {
    public function __construct(private PDO $db) {}
    public function daftar(): array {
        return $this->db->query('SELECT * FROM gejala ORDER BY kode_gejala')->fetchAll();
    }
}
class Kerusakan {
    public function __construct(private PDO $db) {}
    public function cari(string $kode): array {
        $q = $this->db->prepare('SELECT * FROM kerusakan WHERE kode_kerusakan = ?');
        $q->execute([$kode]);
        return $q->fetch();
    }
}
class Aturan {
    public function __construct(private PDO $db) {}
    public function ambilAturan(): array {
        $aturan = [];
        foreach ($this->db->query('SELECT * FROM aturan ORDER BY kode_aturan, kode_gejala') as $r) {
            $aturan[$r['kode_aturan']]['kerusakan'] = $r['kode_kerusakan'];
            $aturan[$r['kode_aturan']]['gejala'][$r['kode_gejala']] = (float) $r['cf_pakar'];
        }
        return $aturan;
    }
}
class Diagnosa {
    public function __construct(private PDO $db) {}
    public function simpan(): int {
        $this->db->exec('INSERT INTO diagnosa (tanggal) VALUES (NOW())');
        return (int) $this->db->lastInsertId();
    }
}
class DetailDiagnosa {
    public function __construct(private PDO $db) {}
    public function simpan(int $id, array $fakta): void {
        $q = $this->db->prepare('INSERT INTO detail_diagnosa VALUES (?, ?, ?, ?)');
        foreach ($fakta as $gejala => $v) {
            $q->execute([$id, $gejala, $v, $v]);
        }
    }
}
class HasilDiagnosa {
    public function __construct(private PDO $db) {}
    public function simpan(int $id, array $hasil): void {
        $q = $this->db->prepare('INSERT INTO hasil_diagnosa VALUES (?, ?, ?, ?, ?)');
        foreach ($hasil as $i => $r) {
            $q->execute([$id, $r['kode_kerusakan'], number_format($r['cf'], 7, '.', ''), $r['persentase'], $i + 1]);
        }
    }
}
