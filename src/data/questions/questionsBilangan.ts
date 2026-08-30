import { Question } from '../../types';

export const QUESTIONS_BILANGAN: Question[] = [
  // 1. Bilangan Real (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 1
  {
    id: 1,
    code: 'MAT-D-BIL-01',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Operasi Bilangan Berpangkat)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 1: Prosedur Audit Logistik Bantuan Pangan',
    stimulusText: `Dalam rangka mendukung program ketahanan pangan daerah pascabencana, Badan Penanggulangan Bencana Daerah (BPBD) bersama Dinas Sosial mengelola gudang logistik terpadu untuk menyalurkan paket bantuan sembako kepada masyarakat. Setiap alokasi logistik disusun berdasarkan formulasi baku guna mempermudah inventarisasi cepat. Petugas pencatat menerapkan aturan operasi hitung campuran bilangan bulat dan bilangan berpangkat, di mana operasi perkalian dan pembagian dikerjakan terlebih dahulu dengan memperhatikan tanda positif atau negatif sebelum menyelesaikan operasi penjumlahan dan pengurangan.

Pada pencatatan bantuan tahap pertama di Kecamatan Sukamaju, formula penghitungan kuota beras dan minyak goreng yang dialokasikan per rukun warga dirumuskan sebagai 2³ × 3² - (-15) : 3 + 4⁰. Pengawas logistik harus memastikan hasil perhitungan nilai akhir ini tepat agar tidak terjadi selisih pencatatan antara kartu stok digital dan fisik di gudang penyimpanan sebelum didistribusikan langsung ke truk pengangkut.`,
    tableData: {
      headers: ['Komponen Logistik', 'Bentuk Operasi Hitung', 'Keterangan Matematis'],
      rows: [
        ['Paket Pokok Utama', '2³ × 3²', 'Perkalian dua bilangan berpangkat bulat positif'],
        ['Kompensasi Retur Stok', '(-15) : 3', 'Pembagian bilangan bulat negatif dengan positif'],
        ['Bonus Cadangan Khusus', '4⁰', 'Sifat bilangan real berpangkat nol (a⁰ = 1, a ≠ 0)']
      ]
    },
    questionPrompt: 'Berdasarkan stimulus di atas, hasil akhir dari operasi hitung logistik 2³ × 3² - (-15) : 3 + 4⁰ adalah...',
    options: [
      { key: 'A', text: '76' },
      { key: 'B', text: '78' },
      { key: 'C', text: '82' },
      { key: 'D', text: '84' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung nilai perpangkatan:
   - 2³ = 8
   - 3² = 9
   - 4⁰ = 1
2. Kerjakan operasi perkalian dan pembagian terlebih dahulu:
   - Perkalian: 8 × 9 = 72
   - Pembagian: (-15) : 3 = -5
3. Selesaikan operasi pengurangan dan penjumlahan:
   72 - (-5) + 1 = 72 + 5 + 1 = 78.
Jadi, hasil akhir yang tepat adalah 78 (Pilihan B).`
  },

  // 2. Bilangan Real (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 2
  {
    id: 2,
    code: 'MAT-D-BIL-02',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Operasi Bilangan Bulat & Suhu)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 2: Dinamika Suhu Ekstrem Dataran Tinggi Dieng',
    stimulusText: `Kawasan Dataran Tinggi Dieng yang terletak di wilayah Kabupaten Banjarnegara dan Wonosobo merupakan kawasan vulkanik aktif di Jawa Tengah dengan ketinggian rata-rata 2.093 meter di atas permukaan laut. Pada puncak musim kemarau antara bulan Juli hingga Agustus, kawasan ini secara berkala mengalami fenomena unik yang dikenal oleh warga lokal sebagai "embun upas" atau embun beku (frost). Fenomena ini terjadi akibat pelepasan radiasi panas bumi yang sangat cepat ke atmosfer pada malam hari saat langit cerah tanpa tutupan awan tebal.

Berdasarkan pengamatan stasiun meteorologi BMKG di kompleks Candi Arjuna, suhu udara pada dini hari pukul 03.00 WIB tercatat berada pada titik -4°C sehingga lapisan embun di dedaunan dan rumput membeku menjadi butiran es tipis. Seiring dengan terbitnya matahari, radiasi sinar surya mulai memanaskan permukaan tanah secara bertahap dengan rata-rata kenaikan suhu udara terukur sebesar 2,5°C setiap satu jam secara stabil hingga pukul 09.00 pagi. Petugas stasiun cuaca melakukan pencatatan berkala untuk menginformasikan kondisi iklim mikro ini kepada para petani kentang dan wisatawan.`,
    questionPrompt: 'Berapakah suhu udara di Dataran Tinggi Dieng yang tercatat oleh instrumen BMKG pada pukul 09.00 pagi?',
    options: [
      { key: 'A', text: '10°C' },
      { key: 'B', text: '11°C' },
      { key: 'C', text: '13,5°C' },
      { key: 'D', text: '15°C' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung durasi waktu dari pukul 03.00 ke 09.00:
   Selang waktu = 9 - 3 = 6 jam.
2. Hitung total pertambahan suhu udara selama 6 jam:
   Total kenaikan = 6 jam × 2,5°C/jam = 15°C.
3. Hitung suhu akhir pada pukul 09.00:
   Suhu akhir = Suhu awal + Total kenaikan
   Suhu akhir = -4°C + 15°C = 11°C.
Jadi, suhu udara pada pukul 09.00 pagi adalah 11°C (Pilihan B).`
  },

  // 3. Bilangan Real (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 3
  {
    id: 3,
    code: 'MAT-D-BIL-03',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Operasi Pecahan & Desimal)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 3: Formulasi Diracik Jamu Tradisional Warisan Nusantara',
    stimulusText: `Jamu tradisional merupakan warisan budaya takbenda bangsa Indonesia yang telah terbukti secara turun-temurun menjaga kebugaran tubuh serta meningkatkan imunitas alami. Seorang perajin jamu herbal di sentra jamu Nguter Sukoharjo meracik formula jamu temulawak kunyit asam premium yang sangat diminati masyarakat. Proses pembuatan jamu dilakukan dengan standar takaran cairan higienis menggunakan wadah ukur bertingkat presisi.

Dalam satu tahapan produksi di tabung ekstraksi utama, perajin mencampurkan 3/4 liter sari rimpang temulawak pekat, 1 1/2 liter cairan perasan kunyit asam segar, dan 0,85 liter madu hutan murni sebagai pemanis alami. Setelah seluruh bahan tercampur secara homogen, larutan herbal tersebut dialirkan melalui saringan kain kasa berlapis ganda dan proses pengendapan serat kasar alami. Akibat pemisahan ampas pati dan buih pada dinding tabung, volume campuran cairan menyusut sebanyak 0,35 liter sebelum dimasukkan ke dalam botol-botol kemasan kaca siap saji.`,
    questionPrompt: 'Berapakah volume akhir ramuan jamu murni yang siap dikemas ke dalam botol setelah melalui proses penyaringan?',
    options: [
      { key: 'A', text: '2,65 liter' },
      { key: 'B', text: '2,75 liter' },
      { key: 'C', text: '2,85 liter' },
      { key: 'D', text: '3,10 liter' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Konversikan seluruh takaran pecahan ke dalam bentuk desimal standar:
   - Sari temulawak: 3/4 liter = 0,75 liter
   - Sari kunyit asam: 1 1/2 liter = 1,50 liter
   - Madu murni: 0,85 liter
2. Hitung jumlah total volume ketiga bahan awal:
   Volume awal = 0,75 + 1,50 + 0,85 = 3,10 liter.
3. Kurangkan dengan volume ampas yang tersaring (penyusutan):
   Volume akhir = 3,10 liter - 0,35 liter = 2,75 liter.
Jadi, volume akhir jamu siap kemas adalah 2,75 liter (Pilihan B).`
  },

  // 4. Bilangan Real (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 4
  {
    id: 4,
    code: 'MAT-D-BIL-04',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Bentuk Akar & Notasi Ilmiah)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 4: Analisis Bentuk Akar Resistansi Rangkaian Semikonduktor',
    stimulusText: `Dalam pengujian karakteristik material semikonduktor di laboratorium mikroelektronika, para ilmuwan mengukur impedansi gabungan dari tiga kumparan induktor mikro yang dirangkai secara seri. Nilai resistansi ekuivalen teoritis dari rangkaian tersebut dinyatakan dalam bentuk operasi aljabar bilangan bentuk akar irasional √72 + √50 - √18 ohm (Ω). 

Untuk memprogram mikrokontroler pengukur arus digital, bentuk akar tidak sempurna tersebut harus disederhanakan terlebih dahulu ke dalam bentuk suku-suku akar sejenis paling sederhana a√b dengan memanfaatkan sifat perkalian bentuk akar √(m × n) = √m × √n di mana m adalah bilangan kuadrat terbesar yang membagi habis bilangan di bawah tanda akar. Peneliti memerlukan hasil bentuk sederhana ini agar perhitungan galat toleransi resistansi rangkaian dapat dilakukan secara presisi dan cepat.`,
    questionPrompt: 'Bentuk paling sederhana dari ekspresi bentuk akar √72 + √50 - √18 adalah...',
    options: [
      { key: 'A', text: '6√2' },
      { key: 'B', text: '8√2' },
      { key: 'C', text: '10√2' },
      { key: 'D', text: '14√2' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Sederhanakan masing-masing komponen bentuk akar dengan memfaktorkan bilangan kuadrat terbesar:
   - √72 = √(36 × 2) = √36 × √2 = 6√2
   - √50 = √(25 × 2) = √25 × √2 = 5√2
   - √18 = √(9 × 2) = √9 × √2 = 3√2
2. Gabungkan suku-suku sejenis yang memiliki radikan √2 yang sama:
   6√2 + 5√2 - 3√2 = (6 + 5 - 3)√2 = 8√2.
Jadi, bentuk paling sederhana dari ekspresi tersebut adalah 8√2 (Pilihan B).`
  },

  // 5. Bilangan Real Aplikasi & Penalaran (L2 Applying / Aplikasi - Kategori Benar/Salah) - Soal 5
  {
    id: 5,
    code: 'MAT-D-BIL-05',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Aplikasi & Penalaran)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 5: Tata Kelola Distribusi Panen Padi Kelompok Tani',
    stimulusText: `Kelompok Tani "Subur Makmur" di Kabupaten Klaten berhasil menyelesaikan musim panen raya padi varietas unggul dengan total perolehan gabah kering panen seberat 4.800 kg. Berdasarkan musyawarah mufakat kelompok, hasil panen tersebut dialokasikan secara bertahap untuk menjaga stabilitas ketahanan pangan keluarga petani dan memenuhi kewajiban pasokan komersial.

Tahapan distribusi hasil panen gabah dilakukan dengan rincian sebagai berikut:
1. Sebanyak 3/8 bagian dari total hasil panen langsung dijual ke gudang Perum Bulog terdekat untuk memenuhi target serapan gabah nasional.
2. Dari sisa gabah yang belum terjual, sebanyak 2/5 bagian disimpan di lumbung paceklik desa sebagai cadangan logistik darurat jika terjadi gagal panen di musim mendatang.
3. Seluruh sisa gabah terakhir setelah dikurangi penjualan dan lumbung desa kemudian dibagikan secara adil dan merata kepada 12 orang anggota tetap kelompok tani.`,
    questionPrompt: 'Berdasarkan tata kelola pembagian hasil panen di atas, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '5_1', statement: 'Total berat gabah yang dijual ke Bulog adalah 1.800 kg', correctValue: true },
      { id: '5_2', statement: 'Berat gabah yang disimpan di lumbung desa adalah 1.500 kg', correctValue: false },
      { id: '5_3', statement: 'Masing-masing dari 12 anggota kelompok tani menerima 150 kg gabah', correctValue: true }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Bagian yang dijual ke Bulog:
   3/8 × 4.800 kg = 1.800 kg (Pernyataan 1 BENAR).
2. Sisa gabah setelah penjualan:
   4.800 kg - 1.800 kg = 3.000 kg.
3. Bagian yang disimpan di lumbung desa:
   2/5 × 3.000 kg = 1.200 kg (Pernyataan 2 SALAH, karena tertulis 1.500 kg).
4. Sisa gabah untuk anggota kelompok tani:
   3.000 kg - 1.200 kg = 1.800 kg.
5. Pembagian untuk masing-masing 12 orang anggota:
   1.800 kg : 12 = 150 kg per orang (Pernyataan 3 BENAR).`
  },

  // 6. Bilangan Real Aplikasi & Penalaran (L2 Applying / Aplikasi - Kategori Benar/Salah) - Soal 6
  {
    id: 6,
    code: 'MAT-D-BIL-06',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Aplikasi Skala Peta & Kecepatan)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 6: Skala Jalur Evakuasi Cepat Bencana Erupsi Merapi',
    stimulusText: `Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG) bersama Badan Penanggulangan Bencana Daerah (BPBD) menyusun peta kontur operasional jalur evakuasi bencana erupsi Gunung Merapi dengan skala 1 : 75.000. Peta ini memuat rute jalan utama dan jalan alternatif dari pos pengamatan puncak terluar menuju lokasi barak pengungsian aman yang terletak di luar zona bahaya radius 5 kilometer.

Pada lembar peta cetak, jarak garis lurus rute evakuasi dari Pos Pengamatan Puncak menuju Barak Pengungsian Induk digambar sepanjang 8 cm. Dalam simulasi gladi tanggap bencana, sebuah unit mobil ambulans relawan bergerak mengangkut warga dari pos pengamatan menuju barak pengungsian dengan kecepatan berkendara rata-rata konstan 40 km/jam tanpa hambatan kemacetan lalu lintas. Tim evakuasi perlu mengetahui jarak sebenarnya di lapangan dan estimasi waktu tempuh secara akurat.`,
    questionPrompt: 'Berdasarkan informasi skala peta dan simulasi evakuasi di atas, tentukan status BENAR atau SALAH dari setiap pernyataan berikut!',
    trueFalseStatements: [
      { id: '6_1', statement: 'Jarak sebenarnya dari pos pengamatan ke barak pengungsian adalah 6 km', correctValue: true },
      { id: '6_2', statement: 'Waktu tempuh ambulans untuk tiba di barak pengungsian adalah 9 menit', correctValue: true },
      { id: '6_3', statement: 'Jika kecepatan ambulans ditingkatkan menjadi 60 km/jam, waktu tempuh menjadi 5 menit', correctValue: false }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Menghitung jarak sebenarnya:
   Jarak sebenarnya = Jarak pada peta × Nilai skala
   = 8 cm × 75.000 = 600.000 cm = 6.000 m = 6 km (Pernyataan 1 BENAR).
2. Menghitung waktu tempuh dengan kecepatan 40 km/jam:
   Waktu = Jarak : Kecepatan = 6 km : 40 km/jam = 0,15 jam.
   Konversi ke menit = 0,15 × 60 menit = 9 menit (Pernyataan 2 BENAR).
3. Jika kecepatan 60 km/jam:
   Waktu = 6 km : 60 km/jam = 0,1 jam = 6 menit (Bukan 5 menit, Pernyataan 3 SALAH).`
  },

  // 7. Bilangan Real Aplikasi & Penalaran (L2 Applying / Aplikasi - Kategori Benar/Salah) - Soal 7
  {
    id: 7,
    code: 'MAT-D-BIL-07',
    domain: 'Bilangan',
    subDomain: 'Bilangan Real (Aplikasi Aritmetika Sosial Diskon Ganda)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 7: Promo Diskon Ganda Bertingkat Sentra Kerajinan Kulit',
    stimulusText: `Dalam rangka memeriahkan Hari Belanja Usaha Mikro Kecil dan Menengah (UMKM) Nasional, galeri kerajinan kulit tatah di Manding Kabupaten Bantul memberlakukan skema promo menarik untuk meningkatkan volume penjualan produk lokal. Galeri tersebut menerapkan sistem promo diskon bertingkat (diskon ganda) khusus bagi pemegang kartu keanggotaan (member card).

Ketentuan promo diskon ganda yang berlaku adalah sebagai berikut:
- Diskon Utama: Setiap pembeli memperoleh potongan harga langsung sebesar 30% dari harga banderol label resmi.
- Diskon Tambahan Member: Pelanggan yang menunjukkan kartu member aktif berhak menerima potongan harga tambahan sebesar 10% yang dihitung secara proporsional dari harga barang setelah dipotong diskon utama (bukan penjumlahan langsung 30% + 10%).

Pak Rahmat yang telah terdaftar sebagai pemegang kartu member resmi berbelanja sebuah tas kerja pria berbahan kulit sapi asli dengan label harga tertera sebesar Rp500.000,00.`,
    questionPrompt: 'Berdasarkan skema perhitungan diskon bertingkat tersebut, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '7_1', statement: 'Besar potongan harga pada diskon utama (30%) adalah Rp150.000,00', correctValue: true },
      { id: '7_2', statement: 'Besar potongan harga tambahan member (10%) adalah Rp50.000,00', correctValue: false },
      { id: '7_3', statement: 'Total nominal uang yang harus dibayarkan Pak Rahmat di kasir adalah Rp315.000,00', correctValue: true }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Menghitung Diskon Utama (30%):
   Diskon 1 = 30% × Rp500.000,00 = Rp150.000,00 (Pernyataan 1 BENAR).
   Harga setelah diskon 1 = Rp500.000,00 - Rp150.000,00 = Rp350.000,00.
2. Menghitung Diskon Tambahan Member (10% dari harga setelah diskon 1):
   Diskon 2 = 10% × Rp350.000,00 = Rp35.000,00 (Bukan Rp50.000,00, Pernyataan 2 SALAH).
3. Menghitung Harga Akhir yang Dibayar:
   Harga akhir = Rp350.000,00 - Rp35.000,00 = Rp315.000,00 (Pernyataan 3 BENAR).`
  }
];
