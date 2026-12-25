CREATE DATABASE IF NOT EXISTS sistem_pakar CHARACTER SET utf8mb4;
USE sistem_pakar;
DROP TABLE IF EXISTS hasil_diagnosa, detail_diagnosa, diagnosa, aturan, gejala, kerusakan;
CREATE TABLE gejala (kode_gejala CHAR(3) PRIMARY KEY, nama_gejala TEXT NOT NULL);
CREATE TABLE kerusakan (kode_kerusakan CHAR(3) PRIMARY KEY, nama_kerusakan VARCHAR(100) NOT NULL, solusi TEXT NOT NULL);
CREATE TABLE aturan (kode_aturan CHAR(3), kode_gejala CHAR(3), kode_kerusakan CHAR(3) NOT NULL, mb DECIMAL(2,1) NOT NULL, md DECIMAL(2,1) NOT NULL, cf_pakar DECIMAL(2,1) NOT NULL,
 PRIMARY KEY (kode_aturan, kode_gejala), FOREIGN KEY (kode_gejala) REFERENCES gejala(kode_gejala), FOREIGN KEY (kode_kerusakan) REFERENCES kerusakan(kode_kerusakan));
CREATE TABLE diagnosa (id_diagnosa INT AUTO_INCREMENT PRIMARY KEY, tanggal DATETIME NOT NULL);
CREATE TABLE detail_diagnosa (id_diagnosa INT, kode_gejala CHAR(3), keyakinan DECIMAL(2,1) NOT NULL, cf_pengguna DECIMAL(2,1) NOT NULL, PRIMARY KEY (id_diagnosa, kode_gejala),
 FOREIGN KEY (id_diagnosa) REFERENCES diagnosa(id_diagnosa), FOREIGN KEY (kode_gejala) REFERENCES gejala(kode_gejala));
CREATE TABLE hasil_diagnosa (id_diagnosa INT, kode_kerusakan CHAR(3), cf_gabungan DECIMAL(8,7) NOT NULL, persentase DECIMAL(5,2) NOT NULL, peringkat INT NOT NULL, PRIMARY KEY (id_diagnosa, kode_kerusakan),
 FOREIGN KEY (id_diagnosa) REFERENCES diagnosa(id_diagnosa), FOREIGN KEY (kode_kerusakan) REFERENCES kerusakan(kode_kerusakan));
INSERT INTO kerusakan VALUES
('K01','Kerusakan Power Supply Unit (PSU)','Penggantian unit Power Supply (PSU) berstandar 80+ yang sesuai kebutuhan watt sistem, pemeriksaan kabel 24-pin ATX & 8-pin EPS.'),
('K02','Kerusakan Modul RAM (Random Access Memory) / Slot DIMM','Pembersihan pin emas RAM menggunakan contact cleaner/penghapus, uji satu per satu keping RAM pada slot DIMM berbeda, atau penggantian modul RAM yang corrupt.'),
('K03','Kerusakan Motherboard (Mainboard / VRM / Chipset / CMOS)','Penggantian baterai CMOS CR2032, perbaikan jalur VRM/kapasitor motherboard, re-flashing chip IC BIOS menggunakan programmer CH341A, atau penggantian unit motherboard.'),
('K04','Kerusakan Media Penyimpanan Fisik (Harddisk / SSD Hardware Fault)','Pemeriksaan kabel data SATA/slot M.2 NVMe, backup segera data penting, dan penggantian unit penyimpanan fisik (SSD/HDD) yang mengalami kegagalan komponen.'),
('K05','Kerusakan Kartu Grafis / VGA Card (GPU & VRAM Hardware)','Pembersihan heatsink & penggantian thermal pad/paste GPU, pengujian pada slot PCIe x16 lain, reballing chip GPU/VRAM, atau penggantian unit VGA Card.'),
('K06','Kerusakan Processor (CPU) & Sistem Pendingin Fisik (Cooling System)','Pelurusan pin socket CPU dengan kaca pembesar, pembersihan dan aplikasi ulang thermal paste berkualitas tinggi, serta penggantian heatsink fan/cooler CPU.'),
('K07','Kerusakan Panel Monitor / Jalur Konektor Display Fisik','Pengujian dengan kabel HDMI/DisplayPort/VGA cadangan, pemeriksaan port output display, atau perbaikan/penggantian panel layar dan rangkaian inverter monitor.'),
('K08','Kerusakan Controller Port I/O & Peripheral Internal','Isolasi port USB/I/O yang mengalami short fisik, pelepasan konektor front-panel yang korslet, atau pemasangan kartu ekspansi PCIe USB/LAN/Sound Card.');
INSERT INTO gejala VALUES
('G01','Komputer mati total, lampu indikator power dan kipas PSU tidak menyala sama sekali saat tombol power ditekan'),
('G02','Kipas PSU tidak berputar meskipun sudah dilakukan tes jumper pin hijau (PS_ON) dan hitam (COM) pada konektor 24-pin ATX'),
('G03','Komputer tiba-tiba mati mendadak atau restart sendiri saat beban kerja perangkat keras meningkat (load tinggi)'),
('G04','Tercium bau hangus atau terdengar bunyi mendesis/percikan listrik dari dalam kotak Power Supply (PSU)'),
('G05','Terdengar bunyi kode Beep panjang berulang (continuous beep / 1 long 2 short) dari speaker buzzer motherboard saat dinyalakan'),
('G06','Kipas CPU dan lampu LED casing menyala, tetapi layar monitor blank hitam (No Signal) dan lampu indikator keyboard (NumLock/CapsLock) tidak merespons'),
('G07','Kapasitas total RAM yang terbaca pada halaman BIOS lebih kecil dari jumlah fisik keping RAM yang terpasang di slot DIMM'),
('G08','Komputer gagal melewati tahap Memory Testing pada layar POST BIOS atau membeku (freeze) seketika saat inisialisasi memori'),
('G09','Komputer menyala hanya 1-3 detik (kipas berputar sebentar) lalu mati kembali dan berulang terus-menerus (power cycling loop)'),
('G10','Ditemukan kapasitor elco yang menggembung/bocor atau komponen MOSFET gosong pada papan sirkuit Motherboard'),
('G11','Pengaturan jam, tanggal, dan konfigurasi urutan boot di dalam BIOS selalu ter-reset ke pengaturan pabrik setiap listrik dimatikan'),
('G12','Muncul pesan peringatan ''CMOS Checksum Error - Defaults Loaded'' pada layar hitam awal saat komputer baru dinyalakan'),
('G13','Terdengar bunyi mekanis klik-klik kasar (clicking/grinding noise) berulang kali dari dalam fisik piringan Harddisk'),
('G14','Perangkat penyimpanan (HDD/SSD) tidak terdeteksi sama sekali pada daftar port SATA maupun slot M.2 NVMe di halaman BIOS'),
('G15','Muncul peringatan perangkat keras ''S.M.A.R.T. Status BAD, Backup and Replace'' pada layar POST BIOS saat komputer baru menyala'),
('G16','Muncul pesan ''No Bootable Device Found / Disk Read Error Occurred'' akibat sektor fisik awal (Track 0) media penyimpanan rusak'),
('G17','Muncul garis-garis vertikal/horizontal warna-warni atau kotak-kotak pecah (artefak visual) sejak tampilan logo BIOS awal'),
('G18','Kipas pendingin pada kartu grafis (VGA Card) mati/macet dan suhu fisik PCB kartu grafis sangat panas saat disentuh'),
('G19','Layar monitor tiba-tiba kehilangan sinyal (blank hitam) disertai putaran kipas VGA Card yang menderu kencang 100% secara mendadak'),
('G20','Terdengar kode Beep BIOS khusus kegagalan modul grafis (1 Beep Panjang diikuti 3 Beep Pendek) saat komputer dinyalakan'),
('G21','Suhu fisik Processor (CPU Temperature) pada Hardware Monitor BIOS terbaca sangat tinggi (>90°C) hanya beberapa saat setelah menyala'),
('G22','Kipas pendingin Processor (CPU Cooler Fan) tidak berputar atau muncul pesan ''CPU Fan Error!'' pada layar POST BIOS'),
('G23','Komputer mati mendadak (Thermal Shutdown) setelah menyala 2-5 menit dan tidak bisa langsung dinyalakan lagi sebelum suhu CPU dingin'),
('G24','Lampu LED indikator Debug CPU pada motherboard menyala merah terus-menerus atau ditemukan pin fisik pada socket CPU yang bengkok'),
('G25','Lampu indikator power pada unit Monitor tidak menyala sama sekali meskipun kabel daya listrik monitor sudah terpasang dengan baik'),
('G26','Layar monitor tampak sangat redup/gelap (bayangan gambar hanya terlihat samar jika disorot senter) akibat lampu backlight panel mati'),
('G27','Muncul peringatan hardware ''USB Device Over Current Status Detected !! System Will Shut Down After 15 Seconds'' pada layar POST BIOS'),
('G28','Seluruh port fisik USB / Jack Audio / Port LAN RJ45 di panel belakang motherboard tidak memberikan suplai arus maupun sinyal fisik');
INSERT INTO aturan VALUES
('R01','G01','K01',0.9,0.1,0.8),
('R01','G02','K01',1.0,0.0,1.0),
('R02','G03','K01',0.8,0.1,0.7),
('R02','G04','K01',0.9,0.1,0.8),
('R03','G05','K02',0.9,0.0,0.9),
('R03','G06','K02',0.9,0.1,0.8),
('R04','G07','K02',0.9,0.1,0.8),
('R04','G08','K02',0.9,0.1,0.8),
('R05','G09','K03',0.9,0.1,0.8),
('R05','G10','K03',1.0,0.1,0.9),
('R06','G11','K03',0.9,0.1,0.8),
('R06','G12','K03',0.9,0.1,0.8),
('R07','G13','K04',1.0,0.1,0.9),
('R07','G14','K04',0.9,0.1,0.8),
('R08','G15','K04',1.0,0.0,1.0),
('R08','G16','K04',0.8,0.1,0.7),
('R09','G17','K05',1.0,0.1,0.9),
('R09','G18','K05',0.9,0.1,0.8),
('R10','G19','K05',0.9,0.1,0.8),
('R10','G20','K05',0.9,0.1,0.8),
('R11','G21','K06',0.9,0.0,0.9),
('R11','G22','K06',0.9,0.1,0.8),
('R12','G23','K06',0.9,0.1,0.8),
('R12','G24','K06',1.0,0.1,0.9),
('R13','G25','K07',0.9,0.0,0.9),
('R13','G26','K07',0.9,0.1,0.8),
('R14','G27','K08',1.0,0.0,1.0),
('R14','G28','K08',0.9,0.1,0.8);
