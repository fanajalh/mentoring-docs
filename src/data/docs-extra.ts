import { DocPage, NavCategory } from "@/types/docs";

export const EXTRA_NAV_CATEGORIES: NavCategory[] = [
  // WORDPRESS (COMING SOON)
  {
    id: "wp-panduan",
    track: "wordpress",
    title: "WordPress",
    defaultOpen: true,
    items: [{ slug: "wp-instalasi", title: "Coming Soon" }],
  },

  // FIGMA (COMING SOON)
  {
    id: "figma-panduan",
    track: "figma",
    title: "Figma",
    defaultOpen: true,
    items: [{ slug: "figma-dasar", title: "Coming Soon" }],
  },

  // WEB ABSEN GRIYASOFT
  {
    id: "absen-panduan",
    track: "web-absen",
    title: "Panduan Web Absen",
    defaultOpen: true,
    items: [
      { slug: "absen-daftar-login", title: "1. Daftar & Login Akun" },
      { slug: "absen-chrome-flags", title: "2. Setting Kamera Chrome" },
      { slug: "absen-masuk-pulang", title: "3. Absensi Masuk & Pulang" },
      { slug: "absen-jurnal-harian", title: "4. Isi Jurnal Harian" },
      { slug: "absen-izin-sakit", title: "5. Pengajuan Izin & Sakit" },
      { slug: "absen-menu-dashboard", title: "6. Menu Sidebar Dashboard" },
    ],
  },
];

export const EXTRA_DOC_PAGES: DocPage[] = [
  // =========================================================================
  // TRACK: WORDPRESS (COMING SOON)
  // =========================================================================
  {
    slug: "wp-instalasi",
    track: "wordpress",
    title: "WordPress (Coming Soon)",
    section: "WordPress",
    summary:
      "Materi pemaparan WordPress sedang dalam tahap penyusunan dan akan segera tersedia di sini.",
    blocks: [],
  },

  // =========================================================================
  // TRACK: FIGMA (COMING SOON)
  // =========================================================================
  {
    slug: "figma-dasar",
    track: "figma",
    title: "Figma (Coming Soon)",
    section: "Figma",
    summary:
      "Materi pemaparan Figma UI/UX Design sedang dalam tahap penyusunan dan akan segera tersedia di sini.",
    blocks: [],
  },

  // =========================================================================
  // TRACK: WEB ABSEN GRIYASOFT (PANDUAN PENGGUNAAN)
  // =========================================================================
  {
    slug: "absen-daftar-login",
    track: "web-absen",
    title: "1. Pendaftaran & Login Akun",
    section: "Panduan Web Absen",
    summary:
      "Langkah awal mengakses Web Absensi PKL Griyasoft, mendaftar akun baru, menunggu persetujuan pembimbing, lalu masuk ke Dashboard.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "alamat-web-absen",
        text: "Alamat Web Absensi",
      },
      {
        type: "paragraph",
        text: "Buka **Google Chrome**, lalu akses alamat server Web Absensi PKL Griyasoft berikut (bisa langsung salin atau klik tautan di bawah):",
      },
      {
        type: "code",
        language: "text",
        filename: "URL Google Chrome",
        code: `http://103.255.241.107:8005`,
      },
      {
        type: "links",
        items: [
          {
            title: "Buka Web Absensi Griyasoft",
            url: "http://103.255.241.107:8005",
            description: "Buka langsung di Google Chrome untuk mendaftar atau login akun PKL.",
            tag: "Griyasoft",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "langkah-daftar-login",
        text: "Langkah Pendaftaran & Login",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka **Google Chrome**, akses `http://103.255.241.107:8005`.",
          "**Daftar akun baru** (bagi peserta PKL yang belum memiliki akun).",
          "**Tunggu akun di-ACC oleh pembimbing** sebelum bisa digunakan login.",
          "Setelah di-ACC, **Login** menggunakan akun yang sudah didaftarkan.",
        ],
      },
      {
        type: "callout",
        variant: "note",
        title: "Wajib Pakai Google Chrome",
        text: "Disarankan menggunakan **Google Chrome** agar langkah pengaturan izin kamera melalui `chrome://flags` di Step 2 berjalan lancar tanpa kendala.",
      },
    ],
  },
  {
    slug: "absen-chrome-flags",
    track: "web-absen",
    title: "2. Setting Kamera via Chrome Flags",
    section: "Panduan Web Absen",
    summary:
      "Pengaturan izin kamera satu kali di awal agar Google Chrome mengizinkan akses kamera pada alamat HTTP Web Absensi Griyasoft.",
    blocks: [
      {
        type: "callout",
        variant: "tip",
        title: "Cukup Dilakukan Sekali di Awal",
        text: "Pengaturan ini hanya perlu dilakukan **satu kali saja** di browser Chrome perangkat Anda. Setelah diaktifkan dan di-Relaunch, kamera akan otomatis siap dipakai setiap hari.",
      },
      {
        type: "heading",
        level: 2,
        id: "alamat-chrome-flags",
        text: "Alamat & Nilai yang Perlu Disalin",
      },
      {
        type: "paragraph",
        text: "Salin alamat berikut ke tab baru Chrome:",
      },
      {
        type: "code",
        language: "text",
        filename: "Ketik di Address Bar Chrome",
        code: `chrome://flags`,
      },
      {
        type: "paragraph",
        text: "Alamat server yang dimasukkan ke kolom **Insecure origins treated as secure**:",
      },
      {
        type: "code",
        language: "text",
        filename: "Tempel di Kolom Insecure origins treated as secure",
        code: `http://103.255.241.107:8005`,
      },
      {
        type: "heading",
        level: 2,
        id: "langkah-setting-kamera",
        text: "Urutan Langkah Setting Kamera",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka tab baru di Google Chrome, ketik `chrome://flags` lalu tekan **Enter**.",
          "Ketik `insecure` di kolom pencarian (*Search flags*).",
          "Cari pengaturan bernama **Insecure origins treated as secure**.",
          "Masukkan alamat `http://103.255.241.107:8005` ke dalam kolom teks yang tersedia.",
          "Ubah status dropdown di sebelah kanan dari **Disabled** menjadi **Enabled**.",
          "Klik tombol **Relaunch** yang muncul di pojok kanan bawah untuk memulai ulang Chrome.",
          "Buka kembali web absensi, lalu klik **Allow / Izinkan** saat browser meminta akses kamera.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "contoh-tampilan-chrome-flags",
        text: "Contoh Tampilan Pengaturan di Chrome Flags",
      },
      {
        type: "image",
        src: "/images/chrome-flags-guide.jpg",
        alt: "Pengaturan Insecure origins treated as secure di chrome://flags dengan URL http://103.255.241.107:8005, status Enabled, dan tombol Relaunch",
        caption:
          "Pastikan URL http://103.255.241.107:8005 sudah diisi, status diubah ke Enabled, lalu klik Relaunch di pojok kanan bawah.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Jangan Salah Ketik URL",
        text: "Pastikan menulis `http://103.255.241.107:8005` lengkap dengan `http://` dan port `:8005` (tanpa garis miring tambahan di belakang) agar Chrome mengenalinya dengan benar.",
      },
    ],
  },
  {
    slug: "absen-masuk-pulang",
    track: "web-absen",
    title: "3. Alur Absensi (Masuk & Pulang)",
    section: "Panduan Web Absen",
    summary:
      "Cara melakukan presensi masuk saat datang, presensi pulang saat selesai PKL, serta mengecek catatan kehadiran harian.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "langkah-absensi",
        text: "Langkah Presensi Harian",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Masuk ke halaman **Dashboard**, kamera akan **otomatis menyala**.",
          "Pergi ke bagian **Presensi Hari Ini** di halaman Dashboard.",
          "Klik tombol presensi agar **absen masuk** langsung tercatat ke sistem.",
          "Saat jam pulang tiba, buka kembali **Dashboard** → bagian **Presensi Hari Ini** → klik tombol untuk **absen pulang**.",
          "Pastikan kehadiran sudah tercatat dengan mengecek menu **Riwayat Presensi**.",
        ],
      },
      {
        type: "callout",
        variant: "note",
        title: "Kamera Tidak Muncul?",
        text: "Jika pratinjau kamera belum tampil di Dashboard, periksa kembali apakah langkah **Setting Kamera via Chrome Flags** di Step 2 sudah diubah ke **Enabled**, Chrome sudah di-**Relaunch**, dan izin kamera sudah di-**Allow**.",
      },
    ],
  },
  {
    slug: "absen-jurnal-harian",
    track: "web-absen",
    title: "4. Alur Isi Jurnal Harian",
    section: "Panduan Web Absen",
    summary:
      "Cara mencatat laporan kegiatan, kendala, dan progres harian selama pelaksanaan PKL melalui menu Isi Jurnal PKL.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "langkah-jurnal",
        text: "Langkah Mengisi Jurnal PKL",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka menu **Isi Jurnal PKL** di sidebar Dashboard.",
          "Isi kolom **Laporan Kegiatan Hari Ini** *(wajib diisi)*.",
          "Isi kolom **Kendala** dan **Progress** *(opsional, isi bila ada kendala atau pembaruan progres)*.",
          "Klik tombol **Simpan & Kirim Jurnal**.",
        ],
      },
      {
        type: "table",
        headers: ["Kolom Form", "Sifat", "Keterangan"],
        rows: [
          ["**Laporan Kegiatan Hari Ini**", "`Wajib`", "Ringkasan pekerjaan atau materi yang dikerjakan hari ini"],
          ["**Kendala**", "`Opsional`", "Hambatan teknis atau error yang ditemui selama pengerjaan"],
          ["**Progress**", "`Opsional`", "Persentase atau capaian terbaru dari tugas/proyek PKL"],
        ],
      },
    ],
  },
  {
    slug: "absen-izin-sakit",
    track: "web-absen",
    title: "5. Alur Pengajuan Izin / Sakit",
    section: "Panduan Web Absen",
    summary:
      "Prosedur resmi mengajukan ketidakhadiran (Izin atau Sakit) beserta unggah dokumen bukti pendukung langsung dari sistem.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "langkah-izin-sakit",
        text: "Langkah Mengajukan Izin atau Sakit",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka menu **Izin & Sakit** di sidebar Dashboard.",
          "Pilih **Jenis Pengajuan** (`Izin` atau `Sakit`).",
          "Isi **Tanggal Mulai** dan **Tanggal Selesai**.",
          "Isi **Alasan** pengajuan secara jelas.",
          "Upload **Bukti** pendukung seperti surat dokter atau surat izin *(opsional, ukuran maksimal **2 MB**)*.",
          "Klik tombol **Kirim Pengajuan**.",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "Batas Ukuran File Bukti",
        text: "File bukti pendukung maksimal berukuran **2 MB**. Jika foto dari kamera HP ukurannya terlalu besar, kompres terlebih dahulu sebelum diunggah.",
      },
    ],
  },
  {
    slug: "absen-menu-dashboard",
    track: "web-absen",
    title: "6. Pengenalan Menu Sidebar Dashboard",
    section: "Panduan Web Absen",
    summary:
      "Ringkasan fungsi seluruh menu yang tersedia pada sidebar Dashboard Web Absensi PKL Griyasoft.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "daftar-menu-sidebar",
        text: "Daftar Menu di Sidebar Dashboard",
      },
      {
        type: "table",
        headers: ["Menu Sidebar", "Fungsi"],
        rows: [
          [
            "**Dashboard**",
            "Ringkasan periode PKL, mentor pendamping, progress PKL, notifikasi, & presensi hari ini",
          ],
          ["**Riwayat Presensi**", "Rekap kehadiran harian (absen masuk & pulang)"],
          ["**Logbook Harian**", "Catatan logbook / jurnal kegiatan harian"],
          ["**Proyek PKL**", "Daftar dan progres proyek yang sedang dikerjakan"],
          ["**Profil Saya**", "Informasi data diri & pengaturan akun"],
          ["**Kirim Testimoni**", "Form kesan & pesan selama mengikuti PKL"],
          ["**Keuangan & Tagihan**", "Mengecek status tagihan bulanan"],
          ["**Keluar Sistem**", "Logout / keluar dari akun dengan aman"],
        ],
      },
    ],
  },
];
