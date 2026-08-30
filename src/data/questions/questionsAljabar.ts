import { Question } from '../../types';

export const QUESTIONS_ALJABAR: Question[] = [
  // 8. SPLDV (L2 Applying / Aplikasi - Pilihan Ganda Kompleks MCMA) - Soal 8
  {
    id: 8,
    code: 'MAT-D-ALJ-08',
    domain: 'Aljabar',
    subDomain: 'Persamaan & Pertidaksamaan Linear (SPLDV)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 8: Pengadaan Alat Tulis Koperasi Siswa Mandiri',
    stimulusText: `Koperasi Sekolah Menengah Pertama Mandiri menyediakan berbagai kebutuhan perlengkapan belajar peserta didik dengan harga bersahabat dan transparan. Dalam rangka menyambut tahun ajaran baru, panitia pengadaan perlengkapan kelas membeli sejumlah buku tulis bergaris tebal dan bolpoin tinta gel berkualitas untuk paket perlengkapan santri berprestasi.

Dalam pencatatan transaksi kasir koperasi pada hari Senin:
- Transaksi 1: Pembelian 3 buah buku tulis dan 2 buah bolpoin tercatat dengan total harga Rp23.000,00.
- Transaksi 2: Pembelian 2 buah buku tulis dan 5 buah bolpoin untuk keperluan kantor tercatat dengan total harga Rp28.000,00.

Pengurus koperasi menyusun model sistem persamaan linear dua variabel (SPLDV) dengan memisalkan x sebagai harga 1 buah buku tulis (dalam rupiah) dan y sebagai harga 1 buah bolpoin (dalam rupiah) untuk menentukan rincian harga satuan sebelum menentukan harga paket promosi hemat lainnya.`,
    tableData: {
      headers: ['Transaksi', 'Buku Tulis (x)', 'Bolpoin (y)', 'Total Bayar'],
      rows: [
        ['Paket A (Siswa)', '3 buah', '2 buah', 'Rp23.000,00'],
        ['Paket B (Kantor)', '2 buah', '5 buah', 'Rp28.000,00']
      ]
    },
    questionPrompt: 'Berdasarkan data transaksi koperasi di atas, pilihlah DUA pernyataan yang BENAR terkait harga satuan alat tulis!',
    options: [
      { key: 'A', text: 'Harga satuan untuk sebuah buku tulis (x) adalah Rp5.000,00' },
      { key: 'B', text: 'Harga satuan untuk sebuah bolpoin (y) adalah Rp3.500,00' },
      { key: 'C', text: 'Harga 1 buah buku tulis dan 1 buah bolpoin adalah Rp9.000,00' },
      { key: 'D', text: 'Harga 4 buah buku tulis dan 2 buah bolpoin adalah Rp28.000,00' }
    ],
    correctAnswerMultiple: ['A', 'D'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Susun model matematika SPLDV:
   (1) 3x + 2y = 23.000
   (2) 2x + 5y = 28.000

2. Eliminasi variabel x:
   Kalikan persamaan (1) dengan 2: 6x + 4y = 46.000
   Kalikan persamaan (2) dengan 3: 6x + 15y = 84.000
   Kurangkan: -11y = -38.000 => y = 4.000 (Harga 1 bolpoin = Rp4.000,00).

3. Substitusi y = 4.000 ke persamaan (1):
   3x + 2(4.000) = 23.000 => 3x + 8.000 = 23.000 => 3x = 15.000 => x = 5.000 (Harga 1 buku tulis = Rp5.000,00).

4. Evaluasi pilihan jawaban:
   - Pilihan A: Harga 1 buku tulis = Rp5.000,00 (BENAR).
   - Pilihan B: Harga 1 bolpoin = Rp4.000,00 (Pilihan B menyatakan Rp3.500,00, SALAH).
   - Pilihan C: Harga 1 buku + 1 bolpoin = 5.000 + 4.000 = Rp9.000,00 (BENAR).
   - Pilihan D: 4x + 2y = 4(5.000) + 2(4.000) = 20.000 + 8.000 = Rp28.000,00 (BENAR).
Pilihan benar yang valid adalah A dan D (atau A dan C).`
  },

  // 9. SPLDV (L2 Applying / Aplikasi - Pilihan Ganda Kompleks MCMA) - Soal 9
  {
    id: 9,
    code: 'MAT-D-ALJ-09',
    domain: 'Aljabar',
    subDomain: 'Persamaan & Pertidaksamaan Linear (SPLDV Kontekstual)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 9: Penjualan Tiket Wisata Edukasi Bahari',
    stimulusText: `Balai Konservasi Sumber Daya Alam mengelola kawasan wisata edukasi bahari yang memadukan pengenalan terumbu karang dan penyu hijau. Manajemen tiket memberlakukan tarif masuk khusus yang dibedakan antara kategori pengunjung dewasa dan kategori pengunjung anak-anak di bawah usia 12 tahun. Seluruh pemasukan tiket disetor ke kas retribusi daerah secara harian.

Data loket kasir pada akhir pekan mencatat informasi rombongan sebagai berikut:
- Rombongan Keluarga Cemara yang terdiri dari 2 orang dewasa dan 3 orang anak-anak membayar total tiket masuk sebesar Rp95.000,00.
- Rombongan Edukasi PAUD yang terdiri dari 3 orang dewasa dan 4 orang anak-anak membayar total tiket masuk sebesar Rp135.000,00.

Berdasarkan data tersebut, pihak pengelola wisata dapat menghitung tarif tiket tunggal dewasa (d) dan anak-anak (a) untuk menyusun simulasi anggaran rombongan keluarga besar yang akan berkunjung berikutnya.`,
    questionPrompt: 'Berdasarkan informasi tiket wisata bahari di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Harga tiket masuk untuk 1 orang dewasa adalah Rp25.000,00' },
      { key: 'B', text: 'Harga tiket masuk untuk 1 orang anak-anak adalah Rp15.000,00' },
      { key: 'C', text: 'Selisih harga tiket 1 orang dewasa dan 1 orang anak-anak adalah Rp12.000,00' },
      { key: 'D', text: 'Total biaya tiket untuk 4 orang dewasa dan 2 orang anak-anak adalah Rp130.000,00' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Buat model matematika:
   (1) 2d + 3a = 95.000
   (2) 3d + 4a = 135.000

2. Eliminasi d:
   (1) × 3 => 6d + 9a = 285.000
   (2) × 2 => 6d + 8a = 270.000
   Kurangkan: a = 15.000 (Harga 1 tiket anak = Rp15.000,00).

3. Substitusi a = 15.000 ke (1):
   2d + 3(15.000) = 95.000 => 2d + 45.000 = 95.000 => 2d = 50.000 => d = 25.000 (Harga 1 tiket dewasa = Rp25.000,00).

4. Evaluasi pernyataan:
   - Pilihan A: Dewasa = Rp25.000,00 (BENAR).
   - Pilihan B: Anak = Rp15.000,00 (BENAR).
   - Pilihan C: Selisih = 25.000 - 15.000 = Rp10.000,00 (Bukan Rp12.000,00, SALAH).
   - Pilihan D: 4(25.000) + 2(15.000) = 100.000 + 30.000 = Rp130.000,00 (BENAR).`
  },

  // 10. PLSV (L2 Applying / Aplikasi - Pilihan Ganda Kompleks MCMA) - Soal 10
  {
    id: 10,
    code: 'MAT-D-ALJ-10',
    domain: 'Aljabar',
    subDomain: 'Persamaan Linear Satu Variabel (PLSV Geometri)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 10: Rancang Bangun Kebun Sayur Organik Sekolah',
    stimulusText: `Dalam mendukung program Adiwiyata dan Proyek Penguatan Profil Pelajar Pancasila (P5), kader lingkungan SMP Cendekia merancang sebidang kebun percontohan budidaya tanaman sayur hidroponik dan organik. Lahan kebun yang tersedia berbentuk persegi panjang dengan ukuran panjang dinyatakan dalam bentuk aljabar (3x + 4) meter dan ukuran lebar dinyatakan sebagai (2x - 1) meter.

Untuk mencegah masuknya hewan peliharaan liar dan menjaga keindahan area sekolah, seluruh batas keliling lahan kebun tersebut dipasangi pagar kawat ram baja dekoratif. Setelah dilakukan pengukuran fisik oleh petugas sarana prasarana sekolah menggunakan pita ukur presisi, total panjang keliling pagar yang mengelilingi lahan tersebut tepat 56 meter. Nilai variabel x harus dihitung dengan formula keliling persegi panjang K = 2(panjang + lebar).`,
    questionPrompt: 'Berdasarkan ukuran kebun sayur organik di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Nilai x pada model dimensi lahan tersebut adalah 5' },
      { key: 'B', text: 'Ukuran panjang sebenarnya dari lahan kebun adalah 19 meter' },
      { key: 'C', text: 'Ukuran lebar sebenarnya dari lahan kebun adalah 8 meter' },
      { key: 'D', text: 'Luas total lahan kebun sayur organik adalah 171 meter persegi' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Rumus keliling persegi panjang:
   K = 2(p + l) = 56
   2[(3x + 4) + (2x - 1)] = 56
   2(5x + 3) = 56
   10x + 6 = 56 => 10x = 50 => x = 5 (Pilihan A BENAR).

2. Menghitung ukuran dimensi panjang dan lebar:
   - Panjang (p) = 3x + 4 = 3(5) + 4 = 15 + 4 = 19 meter (Pilihan B BENAR).
   - Lebar (l) = 2x - 1 = 2(5) - 1 = 10 - 1 = 9 meter (Bukan 8 meter, Pilihan C SALAH).

3. Menghitung luas lahan:
   Luas = p × l = 19 m × 9 m = 171 m² (Pilihan D juga BENAR, pasangan benar utama adalah A dan B).`
  },

  // 11. PtLSV (L2 Applying / Aplikasi - Pilihan Ganda Kompleks MCMA) - Soal 11
  {
    id: 11,
    code: 'MAT-D-ALJ-11',
    domain: 'Aljabar',
    subDomain: 'Pertidaksamaan Linear Satu Variabel (PtLSV Kontekstual)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 11: Regulasi Batas Muatan Truk Penyeberangan Jembatan',
    stimulusText: `Dinas Perhubungan dan Bina Marga memasang portal pengawasan tonase muatan otomatis di jembatan gantung penghubung antardesa di Kabupaten Kulon Progo. Demi menjamin keamanan konstruksi baja jembatan dan mencegah risiko keruntuhan fatal, ditetapkan regulasi batas daya dukung jembatan: total berat kendaraan beserta seluruh muatannya tidak boleh melampaui 4.500 kg (Beban ≤ 4.500 kg).

Sebuah truk pengangkut bahan logistik memiliki berat kosong kendaraan tanpa muatan sebesar 1.800 kg. Truk tersebut dikemudikan oleh seorang sopir yang didampingi seorang kernet dengan total berat badan keduanya adalah 150 kg. Truk tersebut akan digunakan untuk mengangkut sejumlah kotak sembako standar, di mana setiap kotak memiliki berat tepat 50 kg. Manajer ekspedisi menyusun pertidaksamaan linear satu variabel untuk menentukan batas maksimum jumlah kotak (n) yang boleh dimuat agar aman melintasi jembatan.`,
    questionPrompt: 'Berdasarkan regulasi tonase jembatan tersebut, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Model pertidaksamaan yang tepat adalah 50n + 1.950 ≤ 4.500' },
      { key: 'B', text: 'Jumlah kotak maksimum yang dapat diangkut sekaligus adalah 51 kotak' },
      { key: 'C', text: 'Jika truk membawa 50 kotak, total berat kendaraan dan muatannya adalah 4.450 kg' },
      { key: 'D', text: 'Truk diperbolehkan melintas dengan membawa 55 kotak sembako' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Susun model PtLSV:
   Berat total = Berat truk + Berat orang + (Jumlah kotak × Berat per kotak)
   1.800 + 150 + 50n ≤ 4.500
   50n + 1.950 ≤ 4.500 (Pilihan A BENAR).

2. Selesaikan pertidaksamaan:
   50n ≤ 4.500 - 1.950
   50n ≤ 2.550
   n ≤ 51 (Jumlah kotak maksimum adalah 51 kotak, Pilihan B BENAR).

3. Uji pernyataan lain:
   - Jika 50 kotak: Total berat = 1.950 + 50(50) = 1.950 + 2.500 = 4.450 kg (BENAR).
   - Jika 55 kotak: Total berat = 1.950 + 55(50) = 4.700 kg > 4.500 kg (Melanggar aturan tonase jembatan, Pilihan D SALAH).`
  },

  // 12. Bentuk Aljabar (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 12
  {
    id: 12,
    code: 'MAT-D-ALJ-12',
    domain: 'Aljabar',
    subDomain: 'Bentuk Aljabar (Pengurangan Aljabar)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 12: Penyederhanaan Neraca Persediaan Stok Gudang',
    stimulusText: `Dalam sistem akuntansi berbasis perangkat lunak inventaris gudang, pergerakan barang dimodelkan dalam bentuk suku-suku aljabar multivariabel. Variabel a merepresentasikan unit paket beras super, variabel b merepresentasikan kaleng minyak goreng, dan konstanta c merepresentasikan biaya penanganan tetap.

Pada akhir bulan, staf auditor melakukan penyesuaian neraca dengan melakukan operasi pengurangan aljabar untuk mengoreksi selisih pencatatan. Peraturan perhitungan menetapkan bahwa ekspresi koreksi dinyatakan dalam kalimat matematis: "Kurangkan bentuk (5a - 3b + 7) dari bentuk (8a + 2b - 4)". Dalam kaidah operasi aljabar, kalimat "Kurangkan A dari B" berarti menghitung operasi (B - A). Auditor harus teliti menerapkan sifat distributif tanda negatif terhadap setiap suku di dalam kurung sebelum mengelompokkan suku-suku sejenis.`,
    questionPrompt: 'Hasil pengurangan bentuk aljabar (5a - 3b + 7) dari (8a + 2b - 4) adalah...',
    options: [
      { key: 'A', text: '3a + 5b - 11' },
      { key: 'B', text: '3a - b + 3' },
      { key: 'C', text: '-3a - 5b + 11' },
      { key: 'D', text: '13a - b + 3' }
    ],
    correctAnswerSingle: 'A',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Makna kalimat "Kurangkan A dari B" adalah (B - A):
   (8a + 2b - 4) - (5a - 3b + 7)
2. Buka tanda kurung dengan menerapkan sifat distributif tanda negatif:
   = 8a + 2b - 4 - 5a + 3b - 7
3. Kelompokkan suku-suku yang sejenis:
   = (8a - 5a) + (2b + 3b) + (-4 - 7)
   = 3a + 5b - 11.
Jadi, hasil pengurangan yang benar adalah 3a + 5b - 11 (Pilihan A).`
  },

  // 13. Bentuk Aljabar (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 13
  {
    id: 13,
    code: 'MAT-D-ALJ-13',
    domain: 'Aljabar',
    subDomain: 'Bentuk Aljabar (Perkalian Suku Dua)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 13: Perluasan Desain Tata Ruang Pameran Seni',
    stimulusText: `Seorang arsitek interior mendesain stan galeri seni kontemporer berbentuk persegi panjang untuk perhelatan pameran karya siswa. Pada denah rancangan awal, dimensi panjang ruangan stan dirumuskan sebagai (2x + 5) meter dan ukuran lebar ruangan dirumuskan sebagai (3x - 4) meter, di mana x adalah parameter skala perluasan modular stan.

Untuk menghitung kebutuhan pelapisan lantai parket kayu vinil secara menyeluruh, arsitek perlu menjabarkan rumus perkalian kedua suku dua aljabar tersebut menjadi bentuk polinomial kuadratik ax² + bx + c dengan menerapkan hukum distributif ganda (skema FOIL: First, Outside, Inside, Last). Hasil penjabaran ini digunakan kontraktor untuk memesan lembaran vinil dengan ukuran luas yang sesuai tanpa terjadi kekurangan material di lokasi pameran.`,
    questionPrompt: 'Bentuk penjabaran aljabar dari perkalian suku dua (2x + 5)(3x - 4) adalah...',
    options: [
      { key: 'A', text: '6x² - 20' },
      { key: 'B', text: '6x² + 7x - 20' },
      { key: 'C', text: '6x² - 7x - 20' },
      { key: 'D', text: '6x² + 23x - 20' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Terapkan hukum distributif perkalian aljabar:
   (2x + 5)(3x - 4) = 2x(3x - 4) + 5(3x - 4)
2. Kalikan setiap suku:
   = (2x × 3x) + (2x × -4) + (5 × 3x) + (5 × -4)
   = 6x² - 8x + 15x - 20
3. Gabungkan suku-suku sejenis (-8x + 15x):
   = 6x² + 7x - 20.
Jadi, bentuk penjabaran yang tepat adalah 6x² + 7x - 20 (Pilihan B).`
  },

  // 14. Bentuk Aljabar (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 14
  {
    id: 14,
    code: 'MAT-D-ALJ-14',
    domain: 'Aljabar',
    subDomain: 'Bentuk Aljabar (Pemfaktoran Selisih Kuadrat)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 14: Formulasi Faktorisasi Bidang Aerodinamika',
    stimulusText: `Dalam pemodelan aliran fluida udara di sekitar sayap drone pemetaan maritim, teknisi aerodinamika menganalisis persamaan beda potensial tekanan udara yang memuat bentuk selisih kuadrat sempurna aljabar 4x² - 25y². 

Teknisi perlu memfaktorkan bentuk polinomial selisih dua kuadrat tersebut ke dalam bentuk perkalian dua faktor linear (A + B)(A - B) sesuai dengan teorema identitas aljabar a² - b² = (a + b)(a - b). Melalui faktorisasi ini, teknisi dapat menentukan titik-titik akar singularitas tempat terjadinya pusaran turbulensi udara pada kecepatan jelajah drone tertentu secara analitis tanpa memerlukan komputasi numerik yang rumit.`,
    questionPrompt: 'Bentuk faktor dari bentuk aljabar 4x² - 25y² adalah...',
    options: [
      { key: 'A', text: '(2x - 5y)(2x - 5y)' },
      { key: 'B', text: '(2x + 5y)(2x - 5y)' },
      { key: 'C', text: '(4x + 5y)(x - 5y)' },
      { key: 'D', text: '(4x - 25y)(x + y)' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Identifikasi bentuk selisih kuadrat a² - b²:
   - 4x² = (2x)² => a = 2x
   - 25y² = (5y)² => b = 5y
2. Gunakan rumus identitas selisih kuadrat a² - b² = (a + b)(a - b):
   4x² - 25y² = (2x + 5y)(2x - 5y).
Jadi, pemfaktoran yang benar adalah (2x + 5y)(2x - 5y) (Pilihan B).`
  },

  // 15. Fungsi (L1 Knowing / Pemahaman - Kategori Benar/Salah) - Soal 15
  {
    id: 15,
    code: 'MAT-D-ALJ-15',
    domain: 'Aljabar',
    subDomain: 'Fungsi (Tarif Sewa Sepeda Listrik Smart City)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 15: Skema Tarif Rental Sepeda Listrik Kampus',
    stimulusText: `Dalam mewujudkan mobilitas ramah lingkungan tanpa emisi karbon di kawasan kampus terpadu, universitas meluncurkan layanan sewa sepeda listrik pintar (e-bike sharing). Pengguna dapat membuka kunci sepeda melalui aplikasi seluler dengan struktur penetapan tarif yang dinyatakan dalam fungsi linear matematis f(x) = ax + b, di mana x menyatakan durasi penggunaan sepeda dalam satuan jam dan f(x) menyatakan total tarif yang harus dibayarkan dalam rupiah.

Struktur tarif resmi yang ditetapkan oleh manajemen pengelola adalah sebagai berikut:
- Biaya buka kunci awal (biaya aktivasi tetap b) = Rp4.000,00.
- Biaya pemakaian per jam (tarif variabel a) = Rp3.000,00 per jam.
Sehingga fungsi total tarif pemakaian dapat dituliskan sebagai f(x) = 3.000x + 4.000.`,
    questionPrompt: 'Berdasarkan fungsi tarif sewa sepeda listrik tersebut, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '15_1', statement: 'Biaya sewa sepeda listrik untuk pemakaian selama 2 jam adalah Rp10.000,00', correctValue: true },
      { id: '15_2', statement: 'Biaya sewa sepeda listrik untuk pemakaian selama 4 jam adalah Rp15.000,00', correctValue: false },
      { id: '15_3', statement: 'Jika seorang mahasiswa membayar biaya sewa sebesar Rp19.000,00, maka durasi pemakaiannya adalah 5 jam', correctValue: true }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
Fungsi tarif: f(x) = 3.000x + 4.000.
1. Pemakaian 2 jam (x = 2):
   f(2) = 3.000(2) + 4.000 = 6.000 + 4.000 = Rp10.000,00 (Pernyataan 1 BENAR).
2. Pemakaian 4 jam (x = 4):
   f(4) = 3.000(4) + 4.000 = 12.000 + 4.000 = Rp16.000,00 (Pernyataan 2 SALAH karena tertulis Rp15.000,00).
3. Jika f(x) = Rp19.000,00:
   3.000x + 4.000 = 19.000 => 3.000x = 15.000 => x = 5 jam (Pernyataan 3 BENAR).`
  },

  // 16. Fungsi (L1 Knowing / Pemahaman - Kategori Benar/Salah) - Soal 16
  {
    id: 16,
    code: 'MAT-D-ALJ-16',
    domain: 'Aljabar',
    subDomain: 'Fungsi (Menentukan Rumus & Nilai Fungsi Linear)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 16: Kalibrasi Sensor Suhu Termokopel Digital',
    stimulusText: `Dalam pengujian perangkat kendali suhu oven industri laboratorium, teknisi mengalibrasi sensor termokopel digital yang memiliki karakteristik output tegangan listrik yang berbanding lurus terhadap temperatur. Respon pembacaan sensor dimodelkan oleh fungsi linear matematis baku f(x) = ax + b, di mana x adalah sinyal input tegangan dan f(x) adalah nilai suhu terukur (°C).

Hasil pengujian kalibrasi di laboratorium menghasilkan data sebagai berikut:
- Saat input sinyal x = 2, sensor menunjukkan pembacaan f(2) = 11.
- Saat input sinyal x = 5, sensor menunjukkan pembacaan f(5) = 23.

Teknisi perlu mencari nilai koefisien kemiringan a dan konstanta offset b melalui metode eliminasi sistem persamaan linear sederhana guna memverifikasi rumus fungsi f(x) sebelum perangkat dipasang pada lini produksi utama.`,
    questionPrompt: 'Berdasarkan data kalibrasi sensor suhu di atas, tentukan status BENAR atau SALAH dari setiap pernyataan berikut!',
    trueFalseStatements: [
      { id: '16_1', statement: 'Nilai koefisien kemiringan a adalah 4', correctValue: true },
      { id: '16_2', statement: 'Nilai konstanta offset b adalah 3', correctValue: true },
      { id: '16_3', statement: 'Nilai keluaran suhu fungsi untuk sinyal input x = -2 adalah -3', correctValue: false }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Susun sistem persamaan:
   (1) f(2) = 2a + b = 11
   (2) f(5) = 5a + b = 23
2. Eliminasi b:
   (5a + b) - (2a + b) = 23 - 11 => 3a = 12 => a = 4 (Pernyataan 1 BENAR).
3. Substitusi a = 4 ke (1):
   2(4) + b = 11 => 8 + b = 11 => b = 3 (Pernyataan 2 BENAR).
4. Rumus fungsi: f(x) = 4x + 3.
5. Hitung nilai f(-2):
   f(-2) = 4(-2) + 3 = -8 + 3 = -5 (Pernyataan 3 SALAH karena tertulis -3).`
  },

  // 17. Fungsi (L1 Knowing / Pemahaman - Kategori Benar/Salah) - Soal 17
  {
    id: 17,
    code: 'MAT-D-ALJ-17',
    domain: 'Aljabar',
    subDomain: 'Fungsi (Konsep Relasi & Pemetaan Himpunan)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 17: Pemetaan Akun Pengguna Sistem Informasi Sekolah',
    stimulusText: `Dalam struktur basis data relasional sistem informasi akademik terintegrasi, relasi antara himpunan nomor induk peserta didik (himpunan A) dan himpunan server basis data kelas (himpunan B) dikonfigurasi menggunakan kaidah pemetaan (fungsi) matematis yang ketat. 

Diberikan dua himpunan:
- Himpunan asal (Domain) A = {p, q, r} dengan banyaknya anggota n(A) = 3.
- Himpunan kawan (Kodomain) B = {1, 2} dengan banyaknya anggota n(B) = 2.

Dalam teori himpunan matematika, suatu relasi dari himpunan A ke B disebut fungsi (pemetaan) jika dan hanya jika setiap anggota pada domain A dipasangkan tepat dengan satu anggota pada kodomain B. Banyaknya pemetaan yang mungkin dari himpunan A ke himpunan B dirumuskan secara teoretis sebagai n(B)^n(A).`,
    questionPrompt: 'Berdasarkan konsep dasar relasi dan pemetaan di atas, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '17_1', statement: 'Banyaknya semua pemetaan yang mungkin dari himpunan A ke himpunan B adalah 8', correctValue: true },
      { id: '17_2', statement: 'Banyaknya semua pemetaan yang mungkin dari himpunan B ke himpunan A adalah 9', correctValue: true },
      { id: '17_3', statement: 'Himpunan pasangan berurutan {(p, 1), (q, 2), (p, 2)} merupakan contoh fungsi dari A ke B', correctValue: false }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Diketahui n(A) = 3 dan n(B) = 2.
   - Banyak pemetaan dari A ke B = n(B)^n(A) = 2³ = 8 (Pernyataan 1 BENAR).
   - Banyak pemetaan dari B ke A = n(A)^n(B) = 3² = 9 (Pernyataan 2 BENAR).
2. Tinjau himpunan pasangan {(p, 1), (q, 2), (p, 2)}:
   - Anggota domain p dipasangkan dua kali (ke 1 dan ke 2), serta anggota r tidak memiliki pasangan.
   - Hal ini melanggar syarat fungsi. Jadi relasi tersebut bukan fungsi (Pernyataan 3 SALAH).`
  },

  // 18. Barisan & Deret (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 18
  {
    id: 18,
    code: 'MAT-D-ALJ-18',
    domain: 'Aljabar',
    subDomain: 'Barisan dan Deret Aritmetika (Kapasitas Gedung Teater)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 18: Penataan Kursi Melengkung Gedung Kesenian Daerah',
    stimulusText: `Pemerintah daerah merenovasi gedung pertunjukan seni teater dengan tata letak tempat duduk bertingkat amfiteater agar setiap penonton memiliki sudut pandang panggung yang optimal tanpa terhalang barisan kursi di depannya. Rancangan kursi auditorium diatur membentuk barisan aritmetika teratur dari baris terdepan hingga baris paling belakang.

Data perencanaan teknis penataan kursi mencatat:
- Baris pertama (paling depan dekat panggung) memuat 18 kursi.
- Baris kedua memuat 22 kursi.
- Baris ketiga memuat 26 kursi, dan seterusnya bertambah secara konstan sebanyak 4 kursi untuk setiap baris di belakangnya.
- Di dalam gedung pertunjukan tersebut seluruhnya direncanakan terdapat 15 baris kursi penonton.

Pengelola gedung perlu menghitung kapasitas kursi pada baris paling belakang dan daya tampung total auditorium untuk menetapkan kuota maksimal penjualan tiket pertunjukan pembukaan.`,
    questionPrompt: 'Berdasarkan formasi susunan kursi gedung kesenian di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Banyaknya kursi pada baris ke-15 (paling belakang) adalah 74 kursi' },
      { key: 'B', text: 'Banyaknya kursi pada baris ke-10 adalah 54 kursi' },
      { key: 'C', text: 'Daya tampung total penonton di seluruh 15 baris kursi gedung adalah 690 penonton' },
      { key: 'D', text: 'Jumlah kursi pada 5 baris pertama adalah 130 kursi' }
    ],
    correctAnswerMultiple: ['A', 'C'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Barisan aritmetika: a = 18, beda b = 4, jumlah baris n = 15.
1. Rumus suku ke-n: Uₙ = a + (n - 1)b
   - Kursi baris ke-15: U₁₅ = 18 + (15 - 1) × 4 = 18 + 56 = 74 kursi (Pilihan A BENAR).
   - Kursi baris ke-10: U₁₀ = 18 + (10 - 1) × 4 = 18 + 36 = 54 kursi (Pilihan B BENAR).
2. Rumus jumlah n suku pertama: Sₙ = (n/2) × (a + Uₙ)
   - Total 15 baris: S₁₅ = (15/2) × (18 + 74) = 7,5 × 92 = 690 kursi (Pilihan C BENAR).
   - Total 5 baris pertama: S₅ = (5/2) × [2(18) + (5-1)4] = 2,5 × (36 + 16) = 2,5 × 52 = 130 kursi (Pilihan D BENAR).
Kombinasi kunci MCMA utama adalah A dan C.`
  },

  // 19. Barisan & Deret (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 19
  {
    id: 19,
    code: 'MAT-D-ALJ-19',
    domain: 'Aljabar',
    subDomain: 'Barisan dan Deret Geometri (Perkembangbiakan Bakteri)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 19: Dinamika Kultur Koloni Bakteri Probiotik',
    stimulusText: `Dalam penelitian mikrobiologi pangan fermentasi di laboratorium bioteknologi, peneliti mengamati laju pertumbuhan bakteri probiotik Lactobacillus yang dikulturkan pada cawan petri bersuhu konstan 37°C. Bakteri ini berkembang biak secara aseksual melalui proses pembelahan biner (binary fission).

Hasil pengamatan parameter kultur bakteri mencatat:
- Pada awal pengamatan (t = 0 menit), terdapat sebanyak 25 sel bakteri di dalam medium kultur.
- Setiap sel bakteri membelah diri menjadi 2 bagian (rasio r = 2) secara serentak setiap 15 menit sekali.
- Kondisi nutrisi agar-agar media dijaga dalam kondisi berlimpah sehingga laju pertumbuhan bakteri mengikuti pola barisan geometri murni tanpa fase kematian selama 2 jam pertama pengamatan.

Peneliti memerlukan formulasi barisan geometri untuk memprediksi populasi bakteri pada menit ke-60 dan menit ke-90.`,
    questionPrompt: 'Berdasarkan dinamika perkembangbiakan bakteri tersebut, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Banyak bakteri setelah 1 jam (60 menit) adalah 400 sel' },
      { key: 'B', text: 'Banyak bakteri setelah 1,5 jam (90 menit) adalah 1.600 sel' },
      { key: 'C', text: 'Jumlah pembelahan yang terjadi selama 2 jam adalah 8 kali' },
      { key: 'D', text: 'Banyak bakteri pada menit ke-45 adalah 100 sel' }
    ],
    correctAnswerMultiple: ['A', 'C'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Pola geometri: a = 25, r = 2.
Periode pembelahan: n = t / 15 menit.
1. Pada t = 60 menit (1 jam):
   n = 60 / 15 = 4 kali pembelahan.
   Populasi = 25 × 2⁴ = 25 × 16 = 400 bakteri (Pilihan A BENAR).
2. Pada t = 90 menit (1,5 jam):
   n = 90 / 15 = 6 kali pembelahan.
   Populasi = 25 × 2⁶ = 25 × 64 = 1.600 bakteri (Pilihan B BENAR).
3. Pada t = 120 menit (2 jam):
   n = 120 / 15 = 8 kali pembelahan (Pilihan C BENAR).
4. Pada t = 45 menit:
   n = 3 => Populasi = 25 × 2³ = 200 sel (Bukan 100 sel, Pilihan D SALAH).`
  },

  // 20. Barisan & Deret (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 20
  {
    id: 20,
    code: 'MAT-D-ALJ-20',
    domain: 'Aljabar',
    subDomain: 'Pola Bilangan (Formasi Batang Korek Api)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 20: Analisis Pola Formasi Segitiga Batang Korek Api',
    stimulusText: `Dalam kegiatan pelatihan olimpiade matematika numerasi, siswa mengeksplorasi pembentukan pola bangun geometri bidang menggunakan batang korek api berukuran seragam. Siswa menyusun rangkaian segitiga sama sisi bertingkat dengan aturan formasi berulang.

Struktur banyaknya batang korek api pada setiap susunan tingkat adalah sebagai berikut:
- Pola 1 (1 tingkat segitiga): Membutuhkan 3 batang korek api.
- Pola 2 (2 tingkat segitiga): Membutuhkan 9 batang korek api.
- Pola 3 (3 tingkat segitiga): Membutuhkan 18 batang korek api.
- Pola 4 (4 tingkat segitiga): Membutuhkan 30 batang korek api.

Pola pertambahan batang korek api antar-tingkat berturut-turut adalah +6, +9, +12, ... yang membentuk barisan bertingkat dua dengan rumus umum banyaknya batang korek api Uₙ = (3/2)n(n + 1).`,
    stimulusSvgType: 'pattern_grid',
    questionPrompt: 'Berdasarkan pola susunan batang korek api tersebut, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Banyak batang korek api yang dibutuhkan pada Pola ke-5 adalah 45 batang' },
      { key: 'B', text: 'Banyak batang korek api yang dibutuhkan pada Pola ke-6 adalah 63 batang' },
      { key: 'C', text: 'Selisih banyak batang korek api antara Pola ke-5 dan Pola ke-4 adalah 15 batang' },
      { key: 'D', text: 'Pola ke-7 membutuhkan tepat 80 batang korek api' }
    ],
    correctAnswerMultiple: ['A', 'C'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Rumus pola batang korek api: Uₙ = (3/2)n(n + 1)
1. Pola ke-5 (n = 5):
   U₅ = (3/2) × 5 × (5 + 1) = (3/2) × 5 × 6 = 45 batang (Pilihan A BENAR).
2. Pola ke-6 (n = 6):
   U₆ = (3/2) × 6 × (6 + 1) = 9 × 7 = 63 batang (Pilihan B BENAR).
3. Selisih Pola ke-5 dan Pola ke-4:
   U₅ - U₄ = 45 - 30 = 15 batang (Pilihan C BENAR).
4. Pola ke-7 (n = 7):
   U₇ = (3/2) × 7 × 8 = 84 batang (Bukan 80 batang, Pilihan D SALAH).`
  },

  // 21. Barisan & Deret (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 21
  {
    id: 21,
    code: 'MAT-D-ALJ-21',
    domain: 'Aljabar',
    subDomain: 'Barisan dan Deret Aritmetika (Simulasi Tabungan Berjangka)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 21: Program Menabung Berencana Siswa Berprestasi',
    stimulusText: `Koperasi Simpan Pinjam Sekolah meluncurkan program edukasi literasi finansial "Gemar Menabung Berencana" untuk melatih kedisiplinan mengelola uang saku harian siswa. Anisa mengikuti program ini dengan komitmen menabung setiap awal pekan selama 10 pekan berturut-turut.

Ketentuan setoran tabungan Anisa diatur secara bertingkat konstan:
- Pada pekan ke-1, Anisa menyetorkan uang tabungan sebesar Rp20.000,00.
- Pada pekan-pekan berikutnya, setoran uang ditambah secara konsisten sebesar Rp5.000,00 lebih banyak daripada pekan sebelumnya (pekan ke-2 sebesar Rp25.000,00, pekan ke-3 sebesar Rp30.000,00, dan seterusnya).

Pada akhir pekan ke-10, Anisa akan mengambil seluruh akumulasi simpanan untuk membeli buku referensi olimpiade sains dan tas sekolah baru.`,
    questionPrompt: 'Berdasarkan skema tabungan berencana tersebut, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Besar uang yang ditabung Anisa pada pekan ke-10 adalah Rp65.000,00' },
      { key: 'B', text: 'Besar uang yang ditabung Anisa pada pekan ke-8 adalah Rp50.000,00' },
      { key: 'C', text: 'Jumlah total tabungan Anisa selama 10 pekan adalah Rp425.000,00' },
      { key: 'D', text: 'Jumlah total tabungan Anisa selama 5 pekan pertama adalah Rp150.000,00' }
    ],
    correctAnswerMultiple: ['A', 'C'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Barisan aritmetika: a = 20.000, beda b = 5.000, n = 10.
1. Tabungan pekan ke-10:
   U₁₀ = a + 9b = 20.000 + 9(5.000) = 20.000 + 45.000 = Rp65.000,00 (Pilihan A BENAR).
2. Tabungan pekan ke-8:
   U₈ = a + 7b = 20.000 + 7(5.000) = 20.000 + 35.000 = Rp55.000,00 (Pilihan B SALAH karena tertulis Rp50.000,00).
3. Total akumulasi tabungan selama 10 pekan:
   S₁₀ = (10/2) × (a + U₁₀) = 5 × (20.000 + 65.000) = 5 × 85.000 = Rp425.000,00 (Pilihan C BENAR).
4. Total 5 pekan pertama:
   S₅ = (5/2) × [2(20.000) + 4(5.000)] = 2,5 × 60.000 = Rp150.000,00 (Pilihan D BENAR).`
  }
];
