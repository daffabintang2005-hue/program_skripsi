<?php
require_once __DIR__ . "/Antarmuka.php";

class ForwardChaining implements IForwardChaining {
    /** Aturan aktif jika SELURUH gejala pada bagian IF dipilih pengguna. */
    public function cocokkanAturan(array $aturan, array $fakta): array {
        $aktif = [];
        foreach ($aturan as $kode => $a) {
            if (!array_diff(array_keys($a['gejala']), array_keys($fakta))) {
                $aktif[$kode] = $a;
            }
        }
        return $aktif;
    }
}
