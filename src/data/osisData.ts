export type ProkerStatus = "Terlaksana" | "Berjalan" | "Direncanakan";

export interface PengurusInti {
  id: string;
  nama: string;
  jabatan: string;
  kelas: string;
  motto: string;
  imageUrl?: string;
}

export interface Sekbid {
  nomor: number;
  nama: string;
  singkatan: string;
  koordinator: string;
  kelas: string;
  deskripsi: string;
  fokus: string[];
  imageUrl?: string;
}

export interface ProgramKerja {
  id: string;
  judul: string;
  sekbidNomor: number;
  sekbidNama: string;
  status: ProkerStatus;
  jadwal: string;
  deskripsi: string;
  targetPeserta: string;
  imageUrl?: string;
}

export interface BeritaItem {
  slug: string;
  judul: string;
  kategori: "Kegiatan" | "Pengumuman" | "Prestasi" | "Edukasi";
  tanggal: string;
  penulis: string;
  ringkasan: string;
  konten: string[];
  accentColor: string;
  imageUrl?: string;
}

export interface GaleriItem {
  id: string;
  judul: string;
  kategori: "MPLS" | "LDKS" | "Classmeeting" | "Adiwiyata" | "Peringatan Hari Besar";
  tanggal: string;
  deskripsi: string;
  gradient: string;
  imageUrl?: string;
}

export const osisInfo = {
  sekolah: "SMP Negeri 1 Sampang",
  npsn: "20300581",
  kabinet: "Kabinet Spensa Keren",
  periode: "2026/2027",
  tagline: "Kreatif, Berkarakter, Berprestasi untuk Spensa Keren",
  alamat: "Jl. Tugu Timur No. 34 Sampang, Kec. Sampang, Kab. Cilacap, Jawa Tengah 53273",
  email: "osis@smpn1sampang.sch.id",
  instagram: "@osis.smpn1sampang",
  tiktok: "@osissmpn1sampang",
  youtube: "OSIS SMPN 1 Sampang Official",
  jamSekretariat: "Senin – Jumat, 14.00 – 16.00 WIB (Ruang OSIS)",
  heroImageUrl: "",
  heroImagePosition: "center",
  visi: "Mewujudkan siswa-siswi SMP Negeri 1 Sampang yang berakhlak mulia, berdaya saing, kreatif, peduli lingkungan, serta aktif dalam kegiatan akademik maupun non-akademik.",
  misi: [
    "Menumbuhkan keimanan, ketakwaan, dan karakter pelajar Pancasila dalam kehidupan sehari-hari di sekolah.",
    "Mengoptimalkan program kerja OSIS yang inovatif, inklusif, dan berdampak langsung bagi seluruh siswa.",
    "Menjadi wadah aspirasi dan penyalur bakat minat siswa di bidang olahraga, seni, literasi, serta teknologi.",
    "Memperkuat budaya disiplin, kepedulian lingkungan (Adiwiyata), dan solidaritas antarwarga sekolah.",
  ],
  sambutanKetua: {
    nama: "Rafi Ahmad Maulana",
    jabatan: "Ketua OSIS Periode 2026/2027",
    kelas: "IX-A",
    pesan:
      "Website ini hadir sebagai jembatan informasi dan kolaborasi antara pengurus OSIS dengan seluruh siswa SMP Negeri 1 Sampang. Mari bersama-sama menyukseskan setiap program kerja dan jangan ragu menyampaikan ide melalui Kotak Aspirasi.",
  },
};

export const pengurusInti: PengurusInti[] = [
  {
    id: "ketua",
    nama: "Rafi Ahmad Maulana",
    jabatan: "Ketua OSIS",
    kelas: "IX-A",
    motto: "Bergerak bersama, berkarya nyata.",
  },
  {
    id: "wakil",
    nama: "Nayla Putri Azzahra",
    jabatan: "Wakil Ketua OSIS",
    kelas: "IX-C",
    motto: "Disiplin adalah kunci setiap pencapaian.",
  },
  {
    id: "sekretaris-1",
    nama: "Dinda Kirana Sari",
    jabatan: "Sekretaris Umum",
    kelas: "IX-B",
    motto: "Tertib administrasi, lancar organisasi.",
  },
  {
    id: "bendahara-1",
    nama: "Bagas Pratama Putra",
    jabatan: "Bendahara Umum",
    kelas: "VIII-A",
    motto: "Amanah dan transparan dalam setiap langkah.",
  },
];

export const daftarSekbid: Sekbid[] = [
  {
    nomor: 1,
    nama: "Keimanan dan Ketakwaan terhadap Tuhan Yang Maha Esa",
    singkatan: "Sekbid 1 • Imtaq",
    koordinator: "Ahmad Fauzan",
    kelas: "IX-D",
    deskripsi: "Menggerakkan kegiatan keagamaan rutin, peringatan hari besar keagamaan, dan pembinaan akhlak siswa.",
    fokus: ["Jumat Berkah & Tausiyah", "Peringatan Maulid Nabi & Isra Mi'raj", "Bakti Sosial Ramadhan"],
  },
  {
    nomor: 2,
    nama: "Budi Pekerti Luhur atau Akhlak Mulia",
    singkatan: "Sekbid 2 • Budi Pekerti",
    koordinator: "Siti Nurhaliza",
    kelas: "IX-E",
    deskripsi: "Menanamkan budaya 5S (Senyum, Sapa, Salam, Sopan, Santun) dan gerakan anti-perundungan.",
    fokus: ["Kampanye Anti-Bullying", "Duta Tata Tertib Sekolah", "Gerakan Peduli Sesama"],
  },
  {
    nomor: 3,
    nama: "Kepribadian Unggul, Wawasan Kebangsaan, dan Bela Negara",
    singkatan: "Sekbid 3 • Kebangsaan",
    koordinator: "Dimas Arya Saputra",
    kelas: "IX-B",
    deskripsi: "Mengkoordinasikan upacara bendera, lomba peringatan hari nasional, dan kedisiplinan siswa.",
    fokus: ["Petugas Upacara Senin", "Peringatan HUT RI & Sumpah Pemuda", "PBB & Tata Upacara"],
  },
  {
    nomor: 4,
    nama: "Prestasi Akademik, Seni, dan Olahraga",
    singkatan: "Sekbid 4 • Prestasi & Olahraga",
    koordinator: "Fajar Ramadhan",
    kelas: "IX-A",
    deskripsi: "Menyalurkan minat bakat siswa melalui turnamen olahraga, lomba seni, dan ajang classmeeting.",
    fokus: ["Classmeeting Akhir Semester", "Liga Futsal & Voli Antarkelas", "Festival Seni Siswa"],
  },
  {
    nomor: 5,
    nama: "Demokrasi, HAM, Pendidikan Politik, Lingkungan Hidup & Toleransi",
    singkatan: "Sekbid 5 • Demokrasi & Adiwiyata",
    koordinator: "Aulia Rahmawati",
    kelas: "VIII-B",
    deskripsi: "Mengelola pemilihan ketua OSIS (Pemilos), kotak aspirasi siswa, serta program sekolah Adiwiyata.",
    fokus: ["Pemilihan Ketua OSIS (Pemilos)", "Jumat Bersih & Bank Sampah", "Forum Aspirasi Siswa"],
  },
  {
    nomor: 6,
    nama: "Kreativitas, Keterampilan, dan Kewirausahaan",
    singkatan: "Sekbid 6 • Kewirausahaan",
    koordinator: "Rizky Dwi Cahyo",
    kelas: "VIII-D",
    deskripsi: "Melatih jiwa wirausaha siswa lewat bazar sekolah dan pengelolaan koperasi/merchandise OSIS.",
    fokus: ["Bazar Market Day Siswa", "Karya Daur Ulang Kreatif", "Unit Usaha OSIS"],
  },
  {
    nomor: 7,
    nama: "Kualitas Jasmani, Kesehatan, dan Gizi",
    singkatan: "Sekbid 7 • Kesehatan & UKS",
    koordinator: "Intan Permata",
    kelas: "IX-F",
    deskripsi: "Mendukung program UKS, senam pagi bersama, dan edukasi pola hidup bersih serta sehat.",
    fokus: ["Senam Pagi Bersama", "Piket Kesehatan UKS", "Sosialisasi Gizi Seimbang"],
  },
  {
    nomor: 8,
    nama: "Sastra dan Budaya",
    singkatan: "Sekbid 8 • Sastra & Budaya",
    koordinator: "Cinta Larasati",
    kelas: "VIII-C",
    deskripsi: "Mengembangkan budaya literasi sekolah, mading kreatif, serta pelestarian seni budaya daerah.",
    fokus: ["Mading Sekolah Bulanan", "Lomba Baca Puisi & Cerpen", "Bulan Bahasa"],
  },
  {
    nomor: 9,
    nama: "Teknologi Informasi dan Komunikasi (TIK)",
    singkatan: "Sekbid 9 • TIK & Publikasi",
    koordinator: "Kevin Alfarizi",
    kelas: "IX-C",
    deskripsi: "Mengelola website resmi OSIS, media sosial, dokumentasi foto/video, dan desain publikasi event.",
    fokus: ["Pengelolaan Web & Medsos OSIS", "Dokumentasi Event Sekolah", "Pelatihan Desain Canva"],
  },
  {
    nomor: 10,
    nama: "Komunikasi dalam Bahasa Inggris",
    singkatan: "Sekbid 10 • Bahasa Inggris",
    koordinator: "Zahra Meilani",
    kelas: "VIII-A",
    deskripsi: "Membiasakan komunikasi bahasa Inggris melalui English Day, lomba speech, dan storytelling.",
    fokus: ["English Day Mingguan", "Speech & Storytelling Contest", "Pojok Kosakata Bahasa"],
  },
];

export const daftarProker: ProgramKerja[] = [
  {
    id: "proker-1",
    judul: "Masa Pengenalan Lingkungan Sekolah (MPLS) 2026",
    sekbidNomor: 3,
    sekbidNama: "Sekbid 3 • Kebangsaan",
    status: "Terlaksana",
    jadwal: "Juli 2026",
    deskripsi: "Penyambutan peserta didik baru kelas VII dengan pengenalan tata tertib, ekstrakurikuler, dan tur lingkungan sekolah.",
    targetPeserta: "Seluruh Siswa Baru Kelas VII",
  },
  {
    id: "proker-2",
    judul: "Latihan Dasar Kepemimpinan Siswa (LDKS)",
    sekbidNomor: 3,
    sekbidNama: "Sekbid 3 • Kebangsaan",
    status: "Terlaksana",
    jadwal: "September 2026",
    deskripsi: "Pembekalan kepemimpinan, manajemen organisasi, dan public speaking bagi pengurus OSIS dan MPK baru.",
    targetPeserta: "Pengurus OSIS & Perwakilan Kelas",
  },
  {
    id: "proker-3",
    judul: "Classmeeting Semarak Akhir Semester Ganjil",
    sekbidNomor: 4,
    sekbidNama: "Sekbid 4 • Prestasi & Olahraga",
    status: "Berjalan",
    jadwal: "Desember 2026",
    deskripsi: "Kompetisi antarkelas meliputi futsal, voli, e-sport edukatif, dan lomba kebersihan kelas setelah UAS.",
    targetPeserta: "Seluruh Kelas VII, VIII, dan IX",
  },
  {
    id: "proker-4",
    judul: "Gerakan Jumat Bersih & Bank Sampah Spensa",
    sekbidNomor: 5,
    sekbidNama: "Sekbid 5 • Demokrasi & Adiwiyata",
    status: "Berjalan",
    jadwal: "Setiap Jumat",
    deskripsi: "Pemilahan sampah plastik dan kertas per kelas untuk mendukung sekolah Adiwiyata Mandiri.",
    targetPeserta: "Seluruh Warga Sekolah",
  },
  {
    id: "proker-5",
    judul: "Peluncuran Portal Aspirasi & Mading Digital",
    sekbidNomor: 9,
    sekbidNama: "Sekbid 9 • TIK & Publikasi",
    status: "Berjalan",
    jadwal: "Desember 2026",
    deskripsi: "Digitalisasi informasi kegiatan OSIS dan penyediaan kanal aspirasi online bagi seluruh siswa.",
    targetPeserta: "Seluruh Siswa SMPN 1 Sampang",
  },
  {
    id: "proker-6",
    judul: "Spensa Market Day & Bazar Kreatif",
    sekbidNomor: 6,
    sekbidNama: "Sekbid 6 • Kewirausahaan",
    status: "Direncanakan",
    jadwal: "Februari 2027",
    deskripsi: "Ajang praktik kewirausahaan siswa menampilkan produk makanan sehat dan kerajinan tangan.",
    targetPeserta: "Perwakilan Kelas VII–IX",
  },
  {
    id: "proker-7",
    judul: "Pesantren Kilat & Bakti Sosial Ramadhan",
    sekbidNomor: 1,
    sekbidNama: "Sekbid 1 • Imtaq",
    status: "Direncanakan",
    jadwal: "Maret 2027",
    deskripsi: "Kajian keislaman siswa, lomba islami, serta penyaluran santunan kepada masyarakat sekitar sekolah.",
    targetPeserta: "Siswa Muslim & Warga Sekitar",
  },
  {
    id: "proker-8",
    judul: "Spensa English & Literacy Fest",
    sekbidNomor: 10,
    sekbidNama: "Sekbid 10 • Bahasa Inggris",
    status: "Direncanakan",
    jadwal: "April 2027",
    deskripsi: "Kolaborasi Sekbid 8 dan 10 dalam menggelar lomba storytelling, baca puisi, dan spelling bee.",
    targetPeserta: "Siswa Kelas VII & VIII",
  },
];

export const daftarBerita: BeritaItem[] = [
  {
    slug: "classmeeting-semester-ganjil-2026-resmi-dibuka",
    judul: "Classmeeting Semester Ganjil 2026 Resmi Dibuka dengan Meriah",
    kategori: "Kegiatan",
    tanggal: "10 Desember 2026",
    penulis: "Sekbid 9 • Tim Publikasi OSIS",
    ringkasan:
      "Setelah menyelesaikan Penilaian Akhir Semester, ratusan siswa SMP Negeri 1 Sampang antusias mengikuti pembukaan Classmeeting di lapangan utama.",
    accentColor: "from-blue-600 to-indigo-700",
    konten: [
      "Suasana meriah menyelimuti lapangan utama SMP Negeri 1 Sampang pada pembukaan Classmeeting Semester Ganjil Tahun Ajaran 2026/2027. Kegiatan ini dibuka secara resmi oleh Kepala Sekolah bersama Ketua OSIS periode 2026/2027.",
      "Mengusung tema 'Sportivitas Tinggi, Prestasi Sejati', ajang tahunan ini mempertandingkan berbagai cabang menarik seperti futsal antar kelas, bola voli, lomba kebersihan dan menghias kelas, hingga turnamen cerdas cermat.",
      "Ketua Panitia sekaligus Koordinator Sekbid 4, Fajar Ramadhan, menyampaikan bahwa kegiatan ini bukan sekadar mencari juara, tetapi mempererat kekompakan antarsiswa kelas VII, VIII, dan IX setelah masa ujian.",
      "Seluruh siswa diimbau untuk menjaga ketertiban, kebersihan area lapangan, serta menjunjung tinggi sportivitas selama pertandingan berlangsung hingga babak final.",
    ],
  },
  {
    slug: "jadwal-pengumpulan-aspirasi-siswa-triwulan-2",
    judul: "Pengumuman: Dibuka Kanal Kotak Aspirasi Online untuk Siswa",
    kategori: "Pengumuman",
    tanggal: "5 Desember 2026",
    penulis: "Sekbid 5 • Demokrasi & HAM",
    ringkasan:
      "Siswa kini dapat menyampaikan saran fasilitas sekolah, ide acara, maupun masukan program OSIS secara langsung atau anonim melalui website.",
    accentColor: "from-amber-500 to-orange-600",
    konten: [
      "Dalam upaya meningkatkan transparansi dan keterlibatan seluruh siswa, OSIS SMP Negeri 1 Sampang resmi meluncurkan fitur Kotak Aspirasi Online yang dapat diakses melalui menu Aspirasi di website ini.",
      "Setiap masukan yang masuk akan direkap oleh Sekbid 5 setiap hari Jumat dan dibahas dalam rapat koordinasi pengurus bersama Pembina OSIS.",
      "Siswa diperbolehkan memilih mode Anonim apabila ingin menjaga privasi, atau mencantumkan nama dan kelas agar tim OSIS dapat memberikan tindak lanjut secara langsung.",
      "Mari gunakan kanal ini dengan bahasa yang santun, konstruktif, dan bertanggung jawab demi kemajuan SMP Negeri 1 Sampang.",
    ],
  },
  {
    slug: "gerakan-bank-sampah-adiwiyata-spensasamp",
    judul: "Bank Sampah Sekolah Kumpulkan 120 Kg Botol Plastik di Bulan November",
    kategori: "Prestasi",
    tanggal: "28 November 2026",
    penulis: "Sekbid 5 • Lingkungan Hidup",
    ringkasan:
      "Kolaborasi pengurus OSIS dan kader Adiwiyata berhasil mengajak seluruh kelas aktif memilah sampah anorganik setiap hari Jumat.",
    accentColor: "from-emerald-600 to-teal-700",
    konten: [
      "Program Jumat Bersih dan Bank Sampah Sekolah menunjukkan hasil menggembirakan. Sepanjang bulan November, terkumpul lebih dari 120 kilogram botol plastik dan kardus bekas yang telah dipilah langsung oleh siswa dari masing-masing kelas.",
      "Hasil pengelolaan bank sampah tersebut dialokasikan kembali untuk pengadaan tanaman hias kelas dan tempat sampah terpilah di koridor sekolah.",
      "Koordinator Sekbid 5 mengapresiasi kelas VIII-B, IX-A, dan VII-D yang tercatat sebagai kelas paling aktif dalam penyetoran sampah terpilah bulan ini.",
    ],
  },
  {
    slug: "tips-manajemen-waktu-aktif-organisasi-dan-belajar",
    judul: "Tips Membagi Waktu antara Kegiatan OSIS dan Belajar di Kelas",
    kategori: "Edukasi",
    tanggal: "18 November 2026",
    penulis: "Pengurus Inti OSIS",
    ringkasan:
      "Aktif di organisasi bukan halangan untuk tetap berprestasi di kelas. Berikut 4 kebiasaan sederhana dari pengurus OSIS SMPN 1 Sampang.",
    accentColor: "from-sky-600 to-blue-700",
    konten: [
      "Banyak siswa kelas VII dan VIII yang tertarik bergabung dengan OSIS namun khawatir nilai akademiknya akan menurun. Padahal, pengalaman berorganisasi justru melatih kedisiplinan dan manajemen waktu.",
      "Pertama, buat catatan prioritas mingguan untuk membedakan tugas sekolah yang mendesak dan agenda rapat OSIS. Kedua, manfaatkan waktu istirahat atau jam kosong untuk menyelesaikan tugas ringan.",
      "Ketiga, biasakan berkomunikasi dengan tim sekbid agar pekerjaan kepanitiaan dibagi secara adil. Keempat, jaga waktu istirahat malam agar fokus belajar di kelas tetap optimal.",
    ],
  },
];

export const daftarGaleri: GaleriItem[] = [
  {
    id: "gal-1",
    judul: "Upacara Pembukaan MPLS 2026",
    kategori: "MPLS",
    tanggal: "15 Juli 2026",
    deskripsi: "Penyematan tanda peserta MPLS kepada perwakilan siswa baru kelas VII di halaman SMPN 1 Sampang.",
    gradient: "from-blue-700 via-blue-800 to-slate-900",
  },
  {
    id: "gal-2",
    judul: "Materi Kepemimpinan LDKS",
    kategori: "LDKS",
    tanggal: "19 September 2026",
    deskripsi: "Sesi diskusi kelompok dan simulasi manajemen rapat pada kegiatan Latihan Dasar Kepemimpinan Siswa.",
    gradient: "from-indigo-600 via-blue-700 to-slate-800",
  },
  {
    id: "gal-3",
    judul: "Final Futsal Classmeeting",
    kategori: "Classmeeting",
    tanggal: "10 Desember 2026",
    deskripsi: "Pertandingan persahabatan antarkelas yang disaksikan langsung oleh suporter masing-masing kelas.",
    gradient: "from-amber-500 via-orange-600 to-rose-700",
  },
  {
    id: "gal-4",
    judul: "Penanaman Pohon Taman Sekolah",
    kategori: "Adiwiyata",
    tanggal: "14 November 2026",
    deskripsi: "Aksi penanaman bibit tanaman hias bersama kader Adiwiyata dan pengurus Sekbid 5.",
    gradient: "from-emerald-600 via-teal-700 to-slate-800",
  },
  {
    id: "gal-5",
    judul: "Peringatan Hari Sumpah Pemuda",
    kategori: "Peringatan Hari Besar",
    tanggal: "28 Oktober 2026",
    deskripsi: "Upacara peringatan Sumpah Pemuda disertai parade pakaian adat nusantara oleh siswa.",
    gradient: "from-red-600 via-rose-700 to-slate-900",
  },
  {
    id: "gal-6",
    judul: "Outbound Kebersamaan Pengurus OSIS",
    kategori: "LDKS",
    tanggal: "20 September 2026",
    deskripsi: "Permainan kerja sama tim untuk memperkuat kekompakan Kabinet Spensa Keren.",
    gradient: "from-sky-500 via-cyan-600 to-blue-800",
  },
];

