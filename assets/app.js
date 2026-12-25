const gejala = [
  ["G01", "Komputer mati total, lampu indikator power dan kipas PSU tidak menyala sama sekali saat tombol power ditekan"],
  ["G02", "Kipas PSU tidak berputar meskipun sudah dilakukan tes jumper pin hijau (PS_ON) dan hitam (COM) pada konektor 24-pin ATX"],
  ["G03", "Komputer tiba-tiba mati mendadak atau restart sendiri saat beban kerja perangkat keras meningkat (load tinggi)"],
  ["G04", "Tercium bau hangus atau terdengar bunyi mendesis/percikan listrik dari dalam kotak Power Supply (PSU)"],
  ["G05", "Terdengar bunyi kode Beep panjang berulang (continuous beep / 1 long 2 short) dari speaker buzzer motherboard saat dinyalakan"],
  ["G06", "Kipas CPU dan lampu LED casing menyala, tetapi layar monitor blank hitam (No Signal) dan lampu indikator keyboard (NumLock/CapsLock) tidak merespons"],
  ["G07", "Kapasitas total RAM yang terbaca pada halaman BIOS lebih kecil dari jumlah fisik keping RAM yang terpasang di slot DIMM"],
  ["G08", "Komputer gagal melewati tahap Memory Testing pada layar POST BIOS atau membeku (freeze) seketika saat inisialisasi memori"],
  ["G09", "Komputer menyala hanya 1-3 detik (kipas berputar sebentar) lalu mati kembali dan berulang terus-menerus (power cycling loop)"],
  ["G10", "Ditemukan kapasitor elco yang menggembung/bocor atau komponen MOSFET gosong pada papan sirkuit Motherboard"],
  ["G11", "Pengaturan jam, tanggal, dan konfigurasi urutan boot di dalam BIOS selalu ter-reset ke pengaturan pabrik setiap listrik dimatikan"],
  ["G12", "Muncul pesan peringatan 'CMOS Checksum Error - Defaults Loaded' pada layar hitam awal saat komputer baru dinyalakan"],
  ["G13", "Terdengar bunyi mekanis klik-klik kasar (clicking/grinding noise) berulang kali dari dalam fisik piringan Harddisk"],
  ["G14", "Perangkat penyimpanan (HDD/SSD) tidak terdeteksi sama sekali pada daftar port SATA maupun slot M.2 NVMe di halaman BIOS"],
  ["G15", "Muncul peringatan perangkat keras 'S.M.A.R.T. Status BAD, Backup and Replace' pada layar POST BIOS saat komputer baru menyala"],
  ["G16", "Muncul pesan 'No Bootable Device Found / Disk Read Error Occurred' akibat sektor fisik awal (Track 0) media penyimpanan rusak"],
  ["G17", "Muncul garis-garis vertikal/horizontal warna-warni atau kotak-kotak pecah (artefak visual) sejak tampilan logo BIOS awal"],
  ["G18", "Kipas pendingin pada kartu grafis (VGA Card) mati/macet dan suhu fisik PCB kartu grafis sangat panas saat disentuh"],
  ["G19", "Layar monitor tiba-tiba kehilangan sinyal (blank hitam) disertai putaran kipas VGA Card yang menderu kencang 100% secara mendadak"],
  ["G20", "Terdengar kode Beep BIOS khusus kegagalan modul grafis (1 Beep Panjang diikuti 3 Beep Pendek) saat komputer dinyalakan"],
  ["G21", "Suhu fisik Processor (CPU Temperature) pada Hardware Monitor BIOS terbaca sangat tinggi (>90°C) hanya beberapa saat setelah menyala"],
  ["G22", "Kipas pendingin Processor (CPU Cooler Fan) tidak berputar atau muncul pesan 'CPU Fan Error!' pada layar POST BIOS"],
  ["G23", "Komputer mati mendadak (Thermal Shutdown) setelah menyala 2-5 menit dan tidak bisa langsung dinyalakan lagi sebelum suhu CPU dingin"],
  ["G24", "Lampu LED indikator Debug CPU pada motherboard menyala merah terus-menerus atau ditemukan pin fisik pada socket CPU yang bengkok"],
  ["G25", "Lampu indikator power pada unit Monitor tidak menyala sama sekali meskipun kabel daya listrik monitor sudah terpasang dengan baik"],
  ["G26", "Layar monitor tampak sangat redup/gelap (bayangan gambar hanya terlihat samar jika disorot senter) akibat lampu backlight panel mati"],
  ["G27", "Muncul peringatan hardware 'USB Device Over Current Status Detected !! System Will Shut Down After 15 Seconds' pada layar POST BIOS"],
  ["G28", "Seluruh port fisik USB / Jack Audio / Port LAN RJ45 di panel belakang motherboard tidak memberikan suplai arus maupun sinyal fisik"]
];

const kerusakan = {
  K01: {
    nama: "Kerusakan Power Supply Unit (PSU)",
    solusi: "Penggantian unit Power Supply (PSU) berstandar 80+ yang sesuai kebutuhan watt sistem, pemeriksaan kabel 24-pin ATX & 8-pin EPS."
  },
  K02: {
    nama: "Kerusakan Modul RAM (Random Access Memory) / Slot DIMM",
    solusi: "Pembersihan pin emas RAM menggunakan contact cleaner/penghapus, uji satu per satu keping RAM pada slot DIMM berbeda, atau penggantian modul RAM yang corrupt."
  },
  K03: {
    nama: "Kerusakan Motherboard (Mainboard / VRM / Chipset / CMOS)",
    solusi: "Penggantian baterai CMOS CR2032, perbaikan jalur VRM/kapasitor motherboard, re-flashing chip IC BIOS menggunakan programmer CH341A, atau penggantian unit motherboard."
  },
  K04: {
    nama: "Kerusakan Media Penyimpanan Fisik (Harddisk / SSD Hardware Fault)",
    solusi: "Pemeriksaan kabel data SATA/slot M.2 NVMe, backup segera data penting, dan penggantian unit penyimpanan fisik (SSD/HDD) yang mengalami kegagalan komponen."
  },
  K05: {
    nama: "Kerusakan Kartu Grafis / VGA Card (GPU & VRAM Hardware)",
    solusi: "Pembersihan heatsink & penggantian thermal pad/paste GPU, pengujian pada slot PCIe x16 lain, reballing chip GPU/VRAM, atau penggantian unit VGA Card."
  },
  K06: {
    nama: "Kerusakan Processor (CPU) & Sistem Pendingin Fisik (Cooling System)",
    solusi: "Pelurusan pin socket CPU dengan kaca pembesar, pembersihan dan aplikasi ulang thermal paste berkualitas tinggi, serta penggantian heatsink fan/cooler CPU."
  },
  K07: {
    nama: "Kerusakan Panel Monitor / Jalur Konektor Display Fisik",
    solusi: "Pengujian dengan kabel HDMI/DisplayPort/VGA cadangan, pemeriksaan port output display, atau perbaikan/penggantian panel layar dan rangkaian inverter monitor."
  },
  K08: {
    nama: "Kerusakan Controller Port I/O & Peripheral Internal",
    solusi: "Isolasi port USB/I/O yang mengalami short fisik, pelepasan konektor front-panel yang korslet, atau pemasangan kartu ekspansi PCIe USB/LAN/Sound Card."
  }
};

const aturan = [
  { kerusakan: "K01", gejala: { G01: 0.8, G02: 1.0 } },
  { kerusakan: "K01", gejala: { G03: 0.7, G04: 0.8 } },
  { kerusakan: "K02", gejala: { G05: 0.9, G06: 0.8 } },
  { kerusakan: "K02", gejala: { G07: 0.8, G08: 0.8 } },
  { kerusakan: "K03", gejala: { G09: 0.8, G10: 0.9 } },
  { kerusakan: "K03", gejala: { G11: 0.8, G12: 0.8 } },
  { kerusakan: "K04", gejala: { G13: 0.9, G14: 0.8 } },
  { kerusakan: "K04", gejala: { G15: 1.0, G16: 0.7 } },
  { kerusakan: "K05", gejala: { G17: 0.9, G18: 0.8 } },
  { kerusakan: "K05", gejala: { G19: 0.8, G20: 0.8 } },
  { kerusakan: "K06", gejala: { G21: 0.9, G22: 0.8 } },
  { kerusakan: "K06", gejala: { G23: 0.8, G24: 0.9 } },
  { kerusakan: "K07", gejala: { G25: 0.9, G26: 0.8 } },
  { kerusakan: "K08", gejala: { G27: 1.0, G28: 0.8 } }
];

const skalaKeyakinan = [
  ["0.0", "Tidak tahu"],
  ["0.2", "Tidak yakin"],
  ["0.4", "Sedikit yakin"],
  ["0.6", "Cukup yakin"],
  ["0.8", "Yakin"],
  ["1.0", "Sangat yakin"]
];

document.documentElement.classList.add("js");

const form = document.getElementById("diagnosisForm");
const daftarGejala = document.getElementById("daftarGejala");
const pesan = document.getElementById("pesan");
const formDiagnosa = document.getElementById("formDiagnosa");
const hasilDiagnosa = document.getElementById("hasilDiagnosa");
const daftarHasil = document.getElementById("daftarHasil");

for (const [kode, nama] of gejala) {
  const kartu = document.createElement("div");
  kartu.className = "gejala";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "pilih";
  checkbox.value = kode;
  checkbox.id = kode;

  const label = document.createElement("label");
  label.htmlFor = kode;
  const badge = document.createElement("span");
  badge.className = "kode";
  badge.textContent = kode;
  label.append(badge, document.createTextNode(nama));

  const select = document.createElement("select");
  select.name = "yakin";
  select.setAttribute("aria-label", `Keyakinan ${kode}`);
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Seberapa yakin?";
  select.append(placeholder);
  for (const [value, name] of skalaKeyakinan) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = name;
    select.append(option);
  }

  kartu.append(checkbox, label, select);
  daftarGejala.append(kartu);
}

const checkboxes = daftarGejala.querySelectorAll('input[type="checkbox"]');

function perbaruiForm() {
  let jumlah = 0;
  for (const checkbox of checkboxes) {
    const kartu = checkbox.closest(".gejala");
    kartu.classList.toggle("dipilih", checkbox.checked);
    kartu.querySelector("select").required = checkbox.checked;
    if (checkbox.checked) jumlah++;
  }
  document.getElementById("jumlah").textContent = `${jumlah} gejala dipilih`;
}

function tampilkanPesan(teks) {
  pesan.textContent = teks;
  pesan.hidden = !teks;
}

function prosesDiagnosa(fakta) {
  const aktif = aturan.filter(aturanAktif =>
    Object.keys(aturanAktif.gejala).every(kode => fakta.has(kode))
  );
  const perKerusakan = new Map();

  for (const aturanAktif of aktif) {
    if (!perKerusakan.has(aturanAktif.kerusakan)) {
      perKerusakan.set(aturanAktif.kerusakan, []);
    }
    const daftarCF = perKerusakan.get(aturanAktif.kerusakan);
    for (const [kode, cfPakar] of Object.entries(aturanAktif.gejala)) {
      daftarCF.push(cfPakar * fakta.get(kode));
    }
  }

  return Array.from(perKerusakan, ([kode, daftarCF]) => {
    const cf = daftarCF.reduce((gabungan, nilai) => gabungan + nilai * (1 - gabungan), 0);
    return {
      kode,
      cf,
      persentase: Math.round(cf * 10000) / 100,
      ...kerusakan[kode]
    };
  }).sort((a, b) => b.cf - a.cf || a.kode.localeCompare(b.kode));
}

function buatKartuHasil(hasil, indeks) {
  const kartu = document.createElement("section");
  kartu.className = `kartu${indeks === 0 ? " utama" : ""}`;

  const judul = document.createElement("div");
  judul.className = "judul";
  const nama = document.createElement("strong");
  nama.textContent = `${indeks + 1}. ${hasil.kode} ${hasil.nama}`;
  const persentase = document.createElement("span");
  persentase.textContent = `${hasil.persentase.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}%`;
  judul.append(nama, persentase);

  const batang = document.createElement("div");
  batang.className = "batang";
  const nilaiBatang = document.createElement("div");
  nilaiBatang.style.width = `${hasil.persentase}%`;
  batang.append(nilaiBatang);

  const solusi = document.createElement("p");
  const labelSolusi = document.createElement("b");
  labelSolusi.textContent = "Solusi: ";
  solusi.append(labelSolusi, document.createTextNode(hasil.solusi));

  kartu.append(judul, batang, solusi);
  return kartu;
}

checkboxes.forEach(checkbox => checkbox.addEventListener("change", perbaruiForm));
perbaruiForm();

document.getElementById("cari").addEventListener("input", event => {
  const query = event.target.value.toLocaleLowerCase("id-ID");
  for (const checkbox of checkboxes) {
    const kartu = checkbox.closest(".gejala");
    kartu.hidden = !checkbox.checked && !kartu.textContent.toLocaleLowerCase("id-ID").includes(query);
  }
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const fakta = new Map();

  for (const checkbox of checkboxes) {
    if (!checkbox.checked) continue;
    const value = checkbox.closest(".gejala").querySelector("select").value;
    if (value !== "") fakta.set(checkbox.value, Number(value));
  }

  if (fakta.size === 0) {
    tampilkanPesan("Anda belum memilih gejala.");
    return;
  }

  const hasil = prosesDiagnosa(fakta);
  daftarHasil.replaceChildren();
  if (hasil.length === 0) {
    const tidakDitemukan = document.createElement("p");
    tidakDitemukan.className = "kartu";
    tidakDitemukan.textContent = "Diagnosa tidak ditemukan. Gejala yang Anda pilih belum memenuhi satu aturan pun.";
    daftarHasil.append(tidakDitemukan);
  } else {
    hasil.forEach((item, indeks) => daftarHasil.append(buatKartuHasil(item, indeks)));
  }

  tampilkanPesan("");
  formDiagnosa.hidden = true;
  hasilDiagnosa.hidden = false;
  hasilDiagnosa.querySelector("h2").focus();
});

document.getElementById("diagnosaLagi").addEventListener("click", () => {
  form.reset();
  daftarGejala.querySelectorAll(".gejala").forEach(kartu => {
    kartu.hidden = false;
  });
  perbaruiForm();
  formDiagnosa.hidden = false;
  hasilDiagnosa.hidden = true;
  document.getElementById("cari").value = "";
  document.getElementById("cari").focus();
});
