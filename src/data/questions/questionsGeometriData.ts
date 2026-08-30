import { Question } from '../../types';

export const QUESTIONS_GEOMETRI_DATA: Question[] = [
  // 22. Objek Geometri (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 22
  {
    id: 22,
    code: 'MAT-D-GEO-22',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Objek Geometri (Teorema Pythagoras Konstruksi Tiang)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 22: Penguatan Struktur Kawat Baja Menara Telekomunikasi',
    stimulusText: `Dalam rangka memperluas jangkauan jaringan internet di wilayah perbukitan, sebuah menara pemancar pemancar telekomunikasi (Base Transceiver Station/BTS) setinggi 24 meter didirikan tegak lurus di atas permukaan tanah horizontal datar. Untuk menahan tiupan angin kencang dan menjaga stabilitas vertikal menara, tim teknisi memasang dua utas kawat baja pancang penahan (guy wire) dari puncak tiang menara menuju dua pasak tambatan di tanah.

Kondisi penambatan kawat baja di lapangan adalah sebagai berikut:
- Kawat penahan pertama (Kawat A) memiliki panjang 25 meter dan ditambatkan ke Pasak A di sebelah barat tiang.
- Kawat penahan kedua (Kawat B) memiliki panjang 26 meter dan ditambatkan ke Pasak B di sebelah timur tiang.
- Pasak A, kaki tiang menara pemancar, dan Pasak B berada tepat pada satu garis lurus mendatar di permukaan tanah.

Teknisi menerapkan Teorema Pythagoras c² = a² + b² pada masing-masing segitiga siku-siku yang terbentuk untuk menghitung jarak masing-masing pasak ke kaki tiang serta jarak antarpasak di tanah.`,
    stimulusSvgType: 'geometry_pythagoras',
    questionPrompt: 'Berdasarkan konfigurasi penambatan kawat baja menara di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Jarak dari kaki tiang menara ke Pasak A adalah 7 meter' },
      { key: 'B', text: 'Jarak dari kaki tiang menara ke Pasak B adalah 10 meter' },
      { key: 'C', text: 'Jarak total antara Pasak A dan Pasak B di tanah adalah 17 meter' },
      { key: 'D', text: 'Selisih jarak Pasak B dan Pasak A dari kaki tiang adalah 5 meter' }
    ],
    correctAnswerMultiple: ['A', 'C'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung jarak kaki tiang ke Pasak A (x_A) pada △ siku-siku barat:
   x_A = √(25² - 24²) = √(625 - 576) = √49 = 7 meter (Pilihan A BENAR).
2. Hitung jarak kaki tiang ke Pasak B (x_B) pada △ siku-siku timur:
   x_B = √(26² - 24²) = √(676 - 576) = √100 = 10 meter (Pilihan B BENAR).
3. Hitung jarak total antara Pasak A dan Pasak B:
   Karena Pasak A di barat dan Pasak B di timur pada satu garis lurus:
   Jarak total = x_A + x_B = 7 m + 10 m = 17 meter (Pilihan C BENAR).
4. Selisih jarak Pasak B dan Pasak A:
   10 m - 7 m = 3 meter (Bukan 5 m, Pilihan D SALAH).
Pasangan kunci jawaban benar utama adalah A dan C.`
  },

  // 23. Objek Geometri (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 23
  {
    id: 23,
    code: 'MAT-D-GEO-23',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Objek Geometri (Hubungan Antar-Sudut Garis Sejajar)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 23: Analisis Sudut Rangka Baja Jembatan Kereta Api',
    stimulusText: `Dalam inspeksi berkala keselamatan infrastruktur jembatan kereta api lintang ganda, insinyur teknik sipil menganalisis kestabilan struktur rangka baja truss. Dua batang gelagar utama bagian atas dan bawah jembatan diposisikan sejajar satu sama lain (garis k sejajar garis l, ditulis k // l). Rangka pengaku diagonal (garis transversal m) dipasang memotong kedua gelagar sejajar tersebut.

Hasil pengukuran sudut defleksi instrumen theodolite mencatat:
- Besar sudut luar berseberangan ∠1 di gelagar atas dinyatakan oleh bentuk aljabar (3x + 15)°.
- Besar sudut luar berseberangan ∠7 di gelagar bawah dinyatakan oleh bentuk aljabar (5x - 25)°.

Berdasarkan teorema geometri analitis tentang dua garis sejajar yang dipotong oleh sebuah garis transversal, pasangan sudut luar berseberangan memiliki ukuran sudut yang sama besar (∠1 = ∠7). Insinyur menggunakan sifat kesamaan sudut ini untuk menentukan nilai variabel x dan menghitung sudut pelurus di sekitarnya.`,
    stimulusSvgType: 'geometry_parallel_angles',
    questionPrompt: 'Berdasarkan hubungan sudut-sudut pada jembatan di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Nilai x pada persamaan sudut tersebut adalah 20' },
      { key: 'B', text: 'Besar sudut ∠1 adalah 75°' },
      { key: 'C', text: 'Besar sudut sepihak luar ∠2 (pelurus dari ∠1) adalah 105°' },
      { key: 'D', text: 'Besar sudut ∠7 adalah 85°' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Karena ∠1 dan ∠7 adalah pasangan sudut luar berseberangan pada dua garis sejajar:
   ∠1 = ∠7
   3x + 15 = 5x - 25
   5x - 3x = 15 + 25
   2x = 40 => x = 20 (Pilihan A BENAR).

2. Menghitung besar sudut ∠1 dan ∠7:
   ∠1 = 3(20) + 15 = 60 + 15 = 75° (Pilihan B BENAR).
   ∠7 = 5(20) - 25 = 100 - 25 = 75° (Bukan 85°, Pilihan D SALAH).

3. Menghitung sudut pelurus ∠2:
   ∠2 = 180° - 75° = 105° (Pilihan C BENAR).
Kombinasi kunci MCMA utama adalah A dan B.`
  },

  // 24. Objek Geometri (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 24
  {
    id: 24,
    code: 'MAT-D-GEO-24',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Objek Geometri (Kesebangunan Segitiga Penaksiran Tinggi)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 24: Estimasi Tinggi Pohon Menggunakan Metode Bayangan',
    stimulusText: `Dalam kegiatan perkemahan sabtu-minggu (Persami), anggota pramuka penggalang mempraktikkan materi keterampilan menaksir tinggi pohon beringin di lapangan perkemahan tanpa memanjat secara langsung. Mereka menggunakan metode perbandingan kesebangunan segitiga berdasarkan panjang bayangan yang terbentuk oleh sinar matahari pagi.

Data hasil pengukuran menggunakan meteran gulung mencatat:
- Seorang anggota pramuka memiliki tinggi badan tepat 160 cm (1,6 meter) dan saat itu menghasilkan panjang bayangan di tanah sepanjang 200 cm (2,0 meter).
- Pada saat dan lokasi yang sama, sebatang pohon beringin besar menghasilkan bayangan di tanah sepanjang 15 meter (1.500 cm).

Karena berkas sinar matahari yang jatuh ke permukaan bumi di tempat yang sama memiliki sudut elevasi kemiringan sinar yang sama, maka segitiga yang dibentuk oleh tinggi anak dan bayangannya sebangun dengan segitiga yang dibentuk oleh tinggi pohon dan bayangannya (△ABC ~ △A'B'C').`,
    stimulusSvgType: 'geometry_shadow_tree',
    questionPrompt: 'Berdasarkan prinsip kesebangunan bayangan di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Perbandingan tinggi anak dengan panjang bayangannya adalah 4 : 5' },
      { key: 'B', text: 'Tinggi pohon beringin sebenarnya adalah 12 meter' },
      { key: 'C', text: 'Tinggi pohon beringin sebenarnya adalah 18,75 meter' },
      { key: 'D', text: 'Jika panjang bayangan pohon adalah 20 meter, maka tinggi pohon adalah 16 meter' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Perbandingan kesebangunan:
   (Tinggi Siswa) / (Bayangan Siswa) = 1,6 m / 2,0 m = 4 / 5 (Pilihan A BENAR).
2. Menghitung tinggi pohon (t):
   (Tinggi Pohon) / (Bayangan Pohon) = (Tinggi Siswa) / (Bayangan Siswa)
   t / 15 = 1,6 / 2,0
   t = (1,6 × 15) / 2,0 = 24 / 2 = 12 meter (Pilihan B BENAR).
3. Evaluasi jika bayangan pohon 20 m:
   t = (1,6 × 20) / 2,0 = 16 meter (Pilihan D BENAR).
Kombinasi kunci MCMA utama adalah A dan B.`
  },

  // 25. Objek Geometri (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 25
  {
    id: 25,
    code: 'MAT-D-GEO-25',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Objek Geometri (Bangun Ruang Sisi Datar Prisma)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 25: Desain Kemasan Souvenir Prisma Cokelat Karamel',
    stimulusText: `Sebuah industri kreatif kuliner memproduksi kotak kemasan karton kado premium untuk produk cokelat batangan karamel. Kotak kemasan tersebut didesain membentuk bangun ruang prisma tegak dengan alas berbentuk segitiga siku-siku guna memberikan tampilan estetik yang unik dan memudahkan penataan di etalase toko.

Spesifikasi teknis ukuran kotak prisma adalah sebagai berikut:
- Panjang sisi-sisi penyiku pada bidang alas segitiga siku-siku adalah a = 6 cm dan b = 8 cm.
- Sisi miring (hipotenusa) pada alas segitiga siku-siku adalah c = 10 cm (memenuhi tripel Pythagoras 6, 8, 10).
- Tinggi prisma kotak kemasan adalah t = 20 cm.

Bagian perencanaan produksi perlu menghitung luas karton pembungkus (luas permukaan prisma) dan daya tampung cokelat (volume prisma) untuk memastikan biaya bahan baku tetap efisien dan higienis.`,
    stimulusSvgType: 'geometry_prisma',
    questionPrompt: 'Berdasarkan dimensi kotak kemasan prisma di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Luas bidang alas prisma adalah 24 cm²' },
      { key: 'B', text: 'Volume total kotak kemasan prisma adalah 480 cm³' },
      { key: 'C', text: 'Luas permukaan total karton kemasan adalah 528 cm²' },
      { key: 'D', text: 'Keliling bidang alas segitiga siku-siku adalah 28 cm' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Luas alas segitiga siku-siku:
   L_alas = (1/2) × a × b = (1/2) × 6 cm × 8 cm = 24 cm² (Pilihan A BENAR).
2. Volume prisma:
   V = L_alas × tinggi prisma = 24 cm² × 20 cm = 480 cm³ (Pilihan B BENAR).
3. Keliling alas segitiga:
   K_alas = 6 + 8 + 10 = 24 cm (Bukan 28 cm, Pilihan D SALAH).
4. Luas permukaan total prisma:
   L_permukaan = (2 × L_alas) + (K_alas × t)
   = (2 × 24) + (24 × 20) = 48 + 480 = 528 cm² (Pilihan C BENAR).
Kombinasi kunci MCMA utama adalah A dan B.`
  },

  // 26. Objek Geometri (L3 Reasoning / Penalaran - Pilihan Ganda Kompleks MCMA) - Soal 26
  {
    id: 26,
    code: 'MAT-D-GEO-26',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Objek Geometri (Kekongruenan Bangun Datar Segitiga)',
    cognitiveLevel: 'Level 3 (Penalaran)',
    type: 'multiple',
    stimulusTitle: 'Stimulus 26: Uji Simetri dan Kekongruenan Sayap Pesawat Layang',
    stimulusText: `Dalam pembuatan prototipe pesawat layang tanpa mesin (glider) pada ekstrakurikuler aeromodelling, siswa merakit dua modul panel rangka sayap berbentuk segitiga, yaitu segitiga △ABC pada sayap kiri dan segitiga △PQR pada sayap kanan. Agar pesawat memiliki keseimbangan aerodinamis yang stabil saat melayang di udara, kedua panel segitiga harus dibuat kongruen (sama bentuk dan ukuran persis, ditulis △ABC ≅ △PQR).

Hasil pengukuran sudut dan panjang sisi rangka sayap mencatat:
- Panjang sisi AB = PQ = 30 cm.
- Besar sudut ∠A = ∠P = 65°.
- Panjang sisi AC = PR = 40 cm.

Berdasarkan kaidah kekongruenan segitiga, kedua segitiga tersebut memenuhi postulat kekongruenan "Sisi - Sudut - Sisi" (S-Sd-S) karena dua sisi yang bersesuaian sama panjang dan sudut apit di antara kedua sisi tersebut sama besar.`,
    stimulusSvgType: 'geometry_congruent_triangles',
    questionPrompt: 'Berdasarkan kondisi kekongruenan sayap pesawat di atas, pilihlah DUA pernyataan yang BENAR!',
    options: [
      { key: 'A', text: 'Kedua segitiga terbukti kongruen berdasarkan kriteria Sisi - Sudut - Sisi (S - Sd - S)' },
      { key: 'B', text: 'Panjang sisi BC pasti sama dengan panjang sisi QR' },
      { key: 'C', text: 'Besar sudut ∠B pasti sama dengan besar sudut ∠R' },
      { key: 'D', text: 'Luas bidang segitiga △ABC berbeda dengan luas bidang segitiga △PQR' }
    ],
    correctAnswerMultiple: ['A', 'B'],
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Kriteria kekongruenan:
   Diketahui AB = PQ (Sisi), ∠A = ∠P (Sudut yang diapit), AC = PR (Sisi).
   Maka △ABC ≅ △PQR berdasarkan kriteria Sisi - Sudut - Sisi (Pilihan A BENAR).
2. Akibat kekongruenan:
   - Sisi ketiga yang bersesuaian sama panjang: BC = QR (Pilihan B BENAR).
   - Sudut-sudut yang bersesuaian sama besar: ∠B = ∠Q dan ∠C = ∠R (Pilihan C SALAH karena menyatakan ∠B = ∠R).
   - Luas kedua segitiga identik sama besar (Pilihan D SALAH).`
  },

  // 27. Transformasi Geometri (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 27
  {
    id: 27,
    code: 'MAT-D-GEO-27',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Transformasi Geometri (Refleksi / Pencerminan)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 27: Pelacakan Radar Navigasi Pelabuhan Maritim',
    stimulusText: `Sistem pengawasan lalu lintas kapal di stasiun radar pelabuhan Tanjung Perak menampilkan posisi koordinat kapal kargo pada layar monitor berbasis sistem koordinat Kartesius. Sebuah kapal feri penyeberangan terdeteksi berada pada posisi titik koordinat P(-3, 7). 

Untuk menguji kalibrasi perangkat lunak navigasi otomatis, operator radar mengaktifkan algoritma pencerminan optik (refleksi) terhadap garis diagonal simetri y = x. Dalam kaidah transformasi geometri pencerminan terhadap garis y = x, setiap titik koordinat (x, y) akan dipetakan menjadi titik bayangan (y, x). Operator radar harus memverifikasi posisi koordinat baru dari bayangan titik P' pada layar monitor.`,
    stimulusSvgType: 'coordinate_grid',
    questionPrompt: 'Koordinat bayangan titik P(-3, 7) setelah dicerminkan terhadap garis y = x adalah...',
    options: [
      { key: 'A', text: 'P\'(3, -7)' },
      { key: 'B', text: 'P\'(7, -3)' },
      { key: 'C', text: 'P\'(-7, 3)' },
      { key: 'D', text: 'P\'(-3, -7)' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Rumus refleksi terhadap garis y = x:
Jika titik P(x, y) dicerminkan terhadap garis y = x, maka bayangannya adalah P'(y, x).
Diberikan titik P(-3, 7):
- Nilai x = -3
- Nilai y = 7
Maka koordinat bayangan P' adalah P'(7, -3).
Jadi, koordinat bayangan yang benar adalah P'(7, -3) (Pilihan B).`
  },

  // 28. Transformasi Geometri (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 28
  {
    id: 28,
    code: 'MAT-D-GEO-28',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Transformasi Geometri (Translasi / Pergeseran)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 28: Pergerakan Pion Strategi Papan Catur Digital',
    stimulusText: `Dalam pengembangan algoritma kecerdasan buatan untuk permainan catur digital interaktif, posisi setiap buah catur di atas petak papan dinyatakan dalam bentuk koordinat Kartesius 2 dimensi. Sebuah bidak benteng berada pada posisi petak awal dengan koordinat A(4, -2).

Pemain melakukan langkah strategis dengan menggeser bidak benteng tersebut sejauh vektor translasi T = (-5, 6), yang berarti bidak digeser 5 petak ke arah kiri (sumbu-x negatif) dan 6 petak ke arah atas (sumbu-y positif). Sesuai dengan rumus transformasi translasi T(a, b), koordinat titik baru A'(x', y') dihitung melalui operasi penjumlahan langsung komponen absis dan ordinat: x' = x + a dan y' = y + b.`,
    questionPrompt: 'Koordinat bayangan titik A(4, -2) oleh translasi T = (-5, 6) adalah...',
    options: [
      { key: 'A', text: 'A\'(-1, 4)' },
      { key: 'B', text: 'A\'(-1, -8)' },
      { key: 'C', text: 'A\'(9, -8)' },
      { key: 'D', text: 'A\'(9, 4)' }
    ],
    correctAnswerSingle: 'A',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Rumus translasi T(a, b):
A'(x', y') = (x + a, y + b)
Diberikan titik A(4, -2) dan translasi T(-5, 6):
- x' = 4 + (-5) = -1
- y' = -2 + 6 = 4
Maka koordinat bayangan titik A' adalah A'(-1, 4).
Jadi, jawaban yang tepat adalah A'(-1, 4) (Pilihan A).`
  },

  // 29. Transformasi Geometri (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 29
  {
    id: 29,
    code: 'MAT-D-GEO-29',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Transformasi Geometri (Rotasi / Perputaran)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 29: Manuver Rotasi Kamera Pengawas Drone Keamanan',
    stimulusText: `Sebuah wahana drone pengawas keamanan perbatasan dilengkapi dengan gimbal kamera optik berpresisi tinggi. Posisi sasaran objek pantauan pada monitor kendali berada pada koordinat titik K(5, 3) terhadap titik pusat koordinat stasiun bumi O(0, 0).

Operator melakukan manuver pemindaian dengan merotasikan arah kamera sebesar 90° berlawanan arah putaran jarum jam (+90°) dengan pusat perputaran di titik O(0, 0). Berdasarkan kaidah rotasi pada geometri transformasi R[O, +90°], matriks rotasi memetakan koordinat titik asal (x, y) menjadi titik bayangan K'(-y, x). Operator perlu memastikan koordinat bayangan objek sasaran pada sistem radar navigasi.`,
    questionPrompt: 'Koordinat bayangan titik K(5, 3) oleh rotasi R[O, +90°] berlawanan arah jarum jam adalah...',
    options: [
      { key: 'A', text: 'K\'(-3, 5)' },
      { key: 'B', text: 'K\'(3, -5)' },
      { key: 'C', text: 'K\'(-5, -3)' },
      { key: 'D', text: 'K\'(-3, -5)' }
    ],
    correctAnswerSingle: 'A',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Rumus rotasi R[O, +90°] berlawanan jarum jam:
Titik K(x, y) dipetakan menjadi K'(-y, x).
Diberikan titik K(5, 3):
- x = 5
- y = 3
Maka koordinat bayangan K' adalah K'(-3, 5).
Jadi, koordinat bayangan yang benar adalah K'(-3, 5) (Pilihan A).`
  },

  // 30. Transformasi Geometri (L1 Knowing / Pemahaman - Pilihan Ganda Tunggal) - Soal 30
  {
    id: 30,
    code: 'MAT-D-GEO-30',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Transformasi Geometri (Dilatasi / Penskalaan)',
    cognitiveLevel: 'Level 1 (Pemahaman)',
    type: 'single',
    stimulusTitle: 'Stimulus 30: Pembesaran Citra Satelit Penginderaan Jauh',
    stimulusText: `Dalam pengolahan data geospasial citra satelit Badan Informasi Geospasial (BIG), analis pemetaan melakukan pembesaran (zoom in) digital pada suatu sektor kawasan tutupan hutan lindung. Pada peta dasar digital, sebuah patok batas wilayah kehutanan tercatat berada pada titik koordinat M(-4, 6) dengan acuan titik pusat kontrol O(0, 0).

Analis melakukan proses transformasi dilatasi skala dengan faktor perbesaran k = -2 terhadap titik pusat O(0, 0), ditulis [O, -2]. Sesuai aturan matematis dilatasi dengan pusat O(0, 0) dan faktor skala k, titik M(x, y) akan dipetakan menjadi titik bayangan M'(k × x, k × y). Nilai absis dan ordinat hasil perkalian faktor skala ini harus dihitung secara akurat sebelum dicetak ke dalam peta resolusi tinggi.`,
    questionPrompt: 'Koordinat bayangan titik M(-4, 6) setelah didilatasikan oleh [O, -2] adalah...',
    options: [
      { key: 'A', text: 'M\'(8, -12)' },
      { key: 'B', text: 'M\'(-8, 12)' },
      { key: 'C', text: 'M\'(2, -3)' },
      { key: 'D', text: 'M\'(-2, 3)' }
    ],
    correctAnswerSingle: 'A',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
Rumus dilatasi dengan pusat O(0, 0) dan faktor skala k:
M'(x', y') = (k × x, k × y)
Diberikan titik M(-4, 6) dan faktor skala k = -2:
- x' = -2 × (-4) = 8
- y' = -2 × 6 = -12
Maka koordinat bayangan titik M' adalah M'(8, -12).
Jadi, jawaban yang benar adalah M'(8, -12) (Pilihan A).`
  },

  // 31. Pengukuran (L2 Applying / Aplikasi - Pilihan Ganda Tunggal) - Soal 31
  {
    id: 31,
    code: 'MAT-D-GEO-31',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Pengukuran (Luas Bangun Datar Gabungan)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'single',
    stimulusTitle: 'Stimulus 31: Penataan Lansekap Taman Bunga Terpadu',
    stimulusText: `Dinas Lingkungan Hidup dan Pertamanan kota merancang penataan taman rekreasi keluarga yang menggabungkan keindahan tanaman bunga hias dan jalur pedestrian santai. Denah area rumput hijau di taman tersebut memiliki bentuk geometri gabungan yang terdiri dari sebidang tanah persegi panjang dan bidang setengah lingkaran yang menempel rapat di salah satu sisi lebarnya.

Berdasarkan gambar kerja rencana lansekap:
- Bagian persegi panjang memiliki ukuran panjang 28 meter dan ukuran lebar 14 meter.
- Bagian setengah lingkaran memiliki diameter yang berimpit persis dengan lebar persegi panjang (diameter d = 14 meter, sehingga jari-jari r = 7 meter).
- Nilai konstanta pendekatan pi yang digunakan adalah π = 22/7.

Seluruh permukaan tanah pada area gabungan tersebut akan ditanami rumput hias gajah mini. Kontraktor lansekap harus menghitung luas total area yang akan ditanami rumput untuk memesan bibit rumput dalam satuan meter persegi.`,
    stimulusSvgType: 'geometry_combined_garden',
    questionPrompt: 'Berdasarkan denah taman di atas, luas total area taman yang akan ditanami rumput adalah...',
    options: [
      { key: 'A', text: '434 m²' },
      { key: 'B', text: '469 m²' },
      { key: 'C', text: '546 m²' },
      { key: 'D', text: '616 m²' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung Luas Persegi Panjang:
   L₁ = panjang × lebar = 28 m × 14 m = 392 m².
2. Hitung Luas Setengah Lingkaran (r = 7 m):
   L₂ = (1/2) × π × r²
   = (1/2) × (22/7) × 7 × 7
   = (1/2) × 22 × 7 = 11 × 7 = 77 m².
3. Hitung Luas Total Gabungan:
   L_total = L₁ + L₂ = 392 m² + 77 m² = 469 m².
Jadi, luas total area taman adalah 469 m² (Pilihan B).`
  },

  // 32. Pengukuran (L2 Applying / Aplikasi - Pilihan Ganda Tunggal) - Soal 32
  {
    id: 32,
    code: 'MAT-D-GEO-32',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Pengukuran (Volume Bangun Ruang Balok & Debit)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'single',
    stimulusTitle: 'Stimulus 32: Optimalisasi Kapasitas Bak Penampungan Air Panti Asuhan',
    stimulusText: `Dalam program pengadaan sarana air bersih sanitasi, sebuah yayasan sosial membangun bak penampungan air cadangan berbentuk balok permanen untuk kebutuhan harian anak-anak panti asuhan. Bak penampungan tersebut dibuat dengan dinding beton kedap air dengan ukuran dimensi bagian dalam: panjang 2 meter, lebar 1,5 meter, dan tinggi 1,2 meter.

Bak penampungan air tersebut awalnya dalam keadaan kosong total. Petugas menyalakan mesin pompa air listrik bertenaga stabil yang mampu mengalirkan air dengan debit konstan sebesar 30 liter per menit. Pengelola panti asuhan perlu mengetahui durasi waktu total (dalam jam) yang diperlukan pompa untuk mengisi bak air tersebut hingga terisi penuh tanpa meluap (Catatan: 1 m³ = 1.000 liter).`,
    stimulusSvgType: 'geometry_pool_tank',
    questionPrompt: 'Waktu yang dibutuhkan untuk mengisi bak penampungan air tersebut hingga penuh adalah...',
    options: [
      { key: 'A', text: '1,5 jam' },
      { key: 'B', text: '2,0 jam' },
      { key: 'C', text: '2,5 jam' },
      { key: 'D', text: '3,0 jam' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung Volume Bak Air (Balok):
   V = panjang × lebar × tinggi
   V = 2 m × 1,5 m × 1,2 m = 3,6 m³.
2. Konversikan volume ke satuan liter:
   V = 3,6 × 1.000 liter = 3.600 liter.
3. Hitung waktu pengisian dalam menit:
   Waktu = Volume : Debit = 3.600 liter : 30 liter/menit = 120 menit.
4. Konversikan waktu ke satuan jam:
   120 menit = 120 / 60 = 2 jam.
Jadi, waktu yang dibutuhkan untuk mengisi bak air hingga penuh adalah 2,0 jam (Pilihan B).`
  },

  // 33. Pengukuran (L2 Applying / Aplikasi - Pilihan Ganda Tunggal) - Soal 33
  {
    id: 33,
    code: 'MAT-D-GEO-33',
    domain: 'Geometri & Pengukuran',
    subDomain: 'Pengukuran (Luas Permukaan Kubah Setengah Bola)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'single',
    stimulusTitle: 'Stimulus 33: Renovasi Lapisan Kubah Observatorium Astronomi',
    stimulusText: `Gedung observatorium astronomi daerah memiliki atap kubah teropong bintang yang berbentuk setengah bola berongga (hemisphere terbuka pada bagian bawah). Setelah bertahun-tahun terpapar cuaca ekstrem panas dan hujan, lapisan pelindung cat eksterior kubah mulai mengalami pemudaran sehingga perlu dilakukan pengecatan ulang menyeluruh.

Data arsitektur kubah mencatat bahwa diameter kubah observatorium adalah 6 meter, sehingga panjang jari-jarinya adalah r = 3 meter. Pengecatan dilakukan pada seluruh permukaan lengkung luar kubah setengah bola (rumus luas selimut setengah bola terbuka L = 2 × π × r² dengan pendekatan nilai π = 3,14). Setiap kaleng cat khusus pelindung cuaca memiliki daya sebar untuk menutup area seluas 9,42 m². Panitia renovasi harus menghitung jumlah kaleng cat yang harus dibeli agar proses pengecatan dapat selesai tuntas.`,
    stimulusSvgType: 'geometry_hemisphere',
    questionPrompt: 'Banyak kaleng cat yang dibutuhkan untuk mengecat seluruh permukaan luar kubah observatorium tersebut adalah...',
    options: [
      { key: 'A', text: '4 kaleng' },
      { key: 'B', text: '6 kaleng' },
      { key: 'C', text: '8 kaleng' },
      { key: 'D', text: '12 kaleng' }
    ],
    correctAnswerSingle: 'B',
    points: 2.85,
    explanation: `Langkah Penyelesaian Matematis:
1. Hitung Luas Permukaan Luar Kubah Setengah Bola Terbuka:
   L = 2 × π × r²
   L = 2 × 3,14 × (3 m)²
   L = 2 × 3,14 × 9 = 56,52 m².
2. Hitung Kebutuhan Kaleng Cat:
   Banyak kaleng = Luas total : Daya sebar per kaleng
   = 56,52 m² : 9,42 m²/kaleng = 6 kaleng.
Jadi, banyak kaleng cat yang dibutuhkan adalah 6 kaleng (Pilihan B).`
  },

  // 34. Data dan Peluang (L2 Applying / Aplikasi - Kategori Benar/Salah) - Soal 34
  {
    id: 34,
    code: 'MAT-D-DAT-34',
    domain: 'Data & Peluang',
    subDomain: 'Data dan Peluang (Statistika Ukuran Pemusatan Data)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 34: Evaluasi Statistik Hasil Asesmen Numerasi Kelas IX',
    stimulusText: `Guru mata pelajaran matematika melakukan analisis deskriptif terhadap hasil capaian asesmen formatif numerasi pada kelas IX-A yang beranggotakan 30 orang peserta didik. Nilai hasil asesmen dikelompokkan ke dalam tabel distribusi frekuensi dan ditampilkan dalam bentuk diagram batang untuk memudahkan evaluasi ketuntasan belajar.

Data perolehan nilai siswa tercatat sebagai berikut:
- Nilai 60 diperoleh oleh 4 orang siswa.
- Nilai 70 diperoleh oleh 8 orang siswa.
- Nilai 80 diperoleh oleh 10 orang siswa.
- Nilai 90 diperoleh oleh 6 orang siswa.
- Nilai 100 diperoleh oleh 2 orang siswa.

Guru menghitung parameter statistik berupa nilai rata-rata (mean), nilai tengah (median), nilai yang paling sering muncul (modus), serta jangkauan data (range) untuk menentukan program tindak lanjut bimbingan belajar.`,
    stimulusSvgType: 'stat_bar_chart',
    tableData: {
      headers: ['Nilai Asesmen (x)', 'Banyak Siswa (f)', 'Hasil Kali (f × x)'],
      rows: [
        ['60', '4', '240'],
        ['70', '8', '560'],
        ['80', '10', '800'],
        ['90', '6', '540'],
        ['100', '2', '200'],
        ['Total', '30 siswa', '2.340']
      ]
    },
    questionPrompt: 'Berdasarkan data distribusi nilai asesmen di atas, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '34_1', statement: 'Nilai rata-rata (mean) hasil asesmen numerasi kelas tersebut adalah 78,0', correctValue: true },
      { id: '34_2', statement: 'Modus dari data nilai asesmen siswa adalah nilai 80', correctValue: true },
      { id: '34_3', statement: 'Median (nilai tengah) dari data nilai siswa adalah nilai 75', correctValue: false }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Menghitung Rata-rata (Mean):
   Total nilai = (60×4) + (70×8) + (80×10) + (90×6) + (100×2)
   = 240 + 560 + 800 + 540 + 200 = 2.340.
   Mean = 2.340 / 30 = 78,0 (Pernyataan 1 BENAR).
2. Menghitung Modus:
   Frekuensi tertinggi adalah 10 siswa pada nilai 80.
   Maka Modus = 80 (Pernyataan 2 BENAR).
3. Menghitung Median (N = 30):
   Median berada pada rata-rata data ke-15 dan ke-16.
   - Frekuensi kumulatif: nilai 60 (1-4), nilai 70 (5-12), nilai 80 (13-22).
   - Data ke-15 = 80 dan Data ke-16 = 80.
   - Median = (80 + 80) / 2 = 80 (Bukan 75, Pernyataan 3 SALAH).`
  },

  // 35. Data dan Peluang (L2 Applying / Aplikasi - Kategori Benar/Salah) - Soal 35
  {
    id: 35,
    code: 'MAT-D-DAT-35',
    domain: 'Data & Peluang',
    subDomain: 'Data dan Peluang (Peluang Teoretis Dua Buah Dadu)',
    cognitiveLevel: 'Level 2 (Aplikasi)',
    type: 'true_false',
    stimulusTitle: 'Stimulus 35: Eksperimen Peluang Dua Buah Dadu Festival Sains',
    stimulusText: `Pada stan pameran festival sains dan matematika madrasah, siswa menyelenggarakan permainan edukasi peluang berbasis probabilitas dengan melemparkan dua buah dadu bermata enam seimbang (dadu merah dan dadu putih) secara bersamaan sebanyak satu kali. Setiap mata dadu memiliki angka 1 sampai 6 dengan peluang kemunculan yang sama (fair dice).

Ruang sampel pelemparan dua buah dadu berwajah enam memiliki total titik sampel n(S) = 6 × 6 = 36 pasangan mata dadu yang mungkin muncul. Pengunjung festival diajak menebak peluang munculnya kombinasi jumlah kedua mata dadu tertentu, seperti kejadian munculnya jumlah mata dadu sama dengan 8 atau kejadian munculnya pasangan mata dadu kembar (dobel). Panitia menggunakan rumus peluang teoretis P(A) = n(A) / n(S) untuk memvalidasi ketepatan tebakan pengunjung stan.`,
    questionPrompt: 'Berdasarkan eksperimen pelemparan dua buah dadu tersebut, tentukan kebenaran setiap pernyataan berikut (BENAR / SALAH)!',
    trueFalseStatements: [
      { id: '35_1', statement: 'Banyak titik sampel ruang pelemparan dua dadu n(S) adalah 36', correctValue: true },
      { id: '35_2', statement: 'Peluang munculnya jumlah kedua mata dadu sama dengan 8 adalah 5/36', correctValue: true },
      { id: '35_3', statement: 'Peluang munculnya mata dadu kembar (sama) adalah 1/4', correctValue: false }
    ],
    points: 2.85,
    explanation: `Analisis Langkah Penyelesaian:
1. Total ruang sampel n(S) = 6 × 6 = 36 (Pernyataan 1 BENAR).
2. Kejadian muncul jumlah kedua mata dadu = 8:
   Pasangan yang memenuhi: (2,6), (3,5), (4,4), (5,3), (6,2) => Ada 5 titik sampel.
   Peluang = 5/36 (Pernyataan 2 BENAR).
3. Kejadian muncul mata dadu kembar (sama):
   Pasangan yang memenuhi: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) => Ada 6 titik sampel.
   Peluang = 6/36 = 1/6 (Bukan 1/4, Pernyataan 3 SALAH).`
  }
];
