import { DocPage, NavCategory } from "@/types/docs";

export const WORDPRESS_NAV_CATEGORIES: NavCategory[] = [
  {
    id: "wp-persiapan",
    track: "wordpress",
    title: "Persiapan & Instalasi",
    defaultOpen: true,
    items: [
      { slug: "wp-instalasi", title: "1. Install Laragon & Setup Awal" },
      { slug: "wp-install-wordpress", title: "2. Install WordPress di Laragon" },
      { slug: "wp-kenal-dashboard", title: "3. Mengenal Dashboard WordPress" },
    ],
  },
  {
    id: "wp-konten",
    track: "wordpress",
    title: "Konten & Tampilan",
    defaultOpen: true,
    items: [
      { slug: "wp-post-page", title: "4. Kelola Post, Page & Media" },
      { slug: "wp-tema-plugin", title: "5. Pasang Tema & Plugin" },
    ],
  },
  {
    id: "wp-rakit-web",
    track: "wordpress",
    title: "Merakit Website Jadi",
    defaultOpen: true,
    items: [
      { slug: "wp-halaman-menu", title: "6. Buat Halaman & Menu Navigasi" },
      { slug: "wp-publish-checklist", title: "7. Uji Coba & Troubleshooting" },
    ],
  },
];

export const WORDPRESS_DOC_PAGES: DocPage[] = [
  // =========================================================================
  // STEP 1: INSTALL LARAGON & SETUP AWAL
  // =========================================================================
  {
    slug: "wp-instalasi",
    track: "wordpress",
    title: "1. Install Laragon & Setup Awal",
    section: "Persiapan & Instalasi",
    summary:
      "Menyiapkan server lokal di laptop menggunakan Laragon WAMP v6.0 (Apache + MySQL + PHP) sebagai rumah tempat WordPress berjalan.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "kenalan-wordpress",
        text: "Kenalan Dulu dengan WordPress (CMS)",
      },
      {
        type: "paragraph",
        text: "Sebelum mulai install, kenalan dulu sebentar. **WordPress** adalah sebuah **CMS (Content Management System)** — yaitu sistem siap pakai untuk membuat dan mengelola website lewat dashboard, tanpa perlu menulis semua kode dari nol. WordPress ini berjalan pakai **PHP** dan **MySQL**, dan sering dipakai untuk bikin blog, company profile, sampai toko online.",
      },
      {
        type: "paragraph",
        text: "Lalu apa bedanya bikin website pakai koding (seperti HTML/CSS atau Laravel) dibanding pakai CMS?",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "**Pakai koding**: kita bangun semuanya dari nol. Waktu bikinnya lebih lama, tapi bebas penuh mengatur desain dan fitur khusus — cocok untuk aplikasi custom seperti sistem absensi atau kasir.",
          "**Pakai CMS (WordPress)**: kerangka, dashboard admin, tema, dan plugin-nya sudah siap pakai. Jadi prosesnya jauh lebih cepat dan gampang di-edit orang awam — cocok untuk company profile, blog, atau website informasi.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Analogi Singkat: Bangun Rumah vs Beli Rumah Jadi",
        text: "Biar gampang kebayang: bikin web pakai koding itu ibarat bangun rumah dari nol — dari bata sampai atap bikin sendiri, lebih lama tapi bebas banget. Sedangkan pakai **WordPress (CMS)** itu ibarat beli rumah yang bangunannya sudah jadi — kita tinggal ganti cat dan dekorasinya pakai **Tema**, tambah perabot pakai **Plugin**, lalu langsung isi kontennya. Jadi jauh lebih cepat siap pakai!",
      },
      {
        type: "paragraph",
        text: "Intinya disesuaikan dengan kebutuhan. Karena hari ini target kita bikin **Company Profile & Blog** yang cepat jadi, kita pakai WordPress. Nah, supaya WordPress-nya bisa jalan di laptop, yuk kita mulai install Laragon!",
      },
      {
        type: "heading",
        level: 2,
        id: "kenapa-laragon",
        text: "Kenapa Pakai Laragon?",
      },
      {
        type: "paragraph",
        text: "**WordPress** membutuhkan **Web Server (Apache/Nginx)**, **PHP**, dan **Database (MySQL/MariaDB)** agar bisa berjalan di komputer lokal sebelum di-online-kan ke hosting. **Laragon** membungkus semuanya dalam satu aplikasi ringan, cepat, dan punya fitur **Quick App** untuk install WordPress hanya dalam beberapa klik.",
      },
      {
        type: "heading",
        level: 2,
        id: "download-laragon",
        text: "Download Laragon WAMP",
      },
      {
        type: "paragraph",
        text: "Jika di laptop Anda belum terpasang Laragon, unduh installer resmi **Laragon WAMP v6.0** berikut (sudah termasuk Apache, MySQL, PHP, dan HeidiSQL):",
      },
      {
        type: "downloads",
        items: [
          {
            title: "Laragon WAMP (Full Installer)",
            filename: "laragon-wamp.exe",
            version: "v6.0.0",
            size: "173 MB",
            source: "GitHub Official Release",
            url: "https://github.com/leokhoa/laragon/releases/download/6.0.0/laragon-wamp.exe",
            note: "Gratis, stabil, dan sudah cukup untuk menjalankan WordPress versi terbaru.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "langkah-install-laragon",
        text: "Langkah Instalasi Laragon",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Jalankan file `laragon-wamp.exe` yang sudah diunduh.",
          "Pilih bahasa instalasi (English), lalu klik **Next**.",
          "Pastikan lokasi instalasi di `C:\\laragon` *(default)* agar mudah dicari, klik **Next**.",
          "Centang opsi **Auto virtual hosts** *(agar nanti website bisa diakses pakai domain lokal seperti `webku.test`)*, lalu klik **Next → Install**.",
          "Setelah selesai, klik **Finish** dan buka aplikasi **Laragon**.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "jalankan-server-laragon",
        text: "Menyalakan Apache & MySQL",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Di jendela utama Laragon, klik tombol **Start All**.",
          "Tunggu beberapa detik hingga status **Apache** dan **MySQL** muncul dengan port aktif (biasanya `Apache: 80` dan `MySQL: 3306`).",
          "Jika muncul popup **Windows Defender Firewall** atau **User Account Control (UAC)**, klik **Allow access / Yes**.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Folder Utama Project",
        text: "Semua folder website di Laragon tersimpan di `C:\\laragon\\www`. Nantinya setiap folder baru di dalam `www` otomatis dibuatkan URL cantik berakhiran `.test` (misalnya folder `webku` bisa dibuka lewat `http://webku.test`).",
      },
    ],
  },

  // =========================================================================
  // STEP 2: INSTALL WORDPRESS DI LARAGON
  // =========================================================================
  {
    slug: "wp-install-wordpress",
    track: "wordpress",
    title: "2. Install WordPress di Laragon",
    section: "Persiapan & Instalasi",
    summary:
      "Membuat project WordPress baru di Laragon menggunakan fitur Quick App (otomatis) maupun cara manual, lalu menyelesaikan wizard instalasi 5 menit.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "cara-cepat-quick-app",
        text: "Cara 1: Quick App Laragon (Direkomendasikan)",
      },
      {
        type: "paragraph",
        text: "Laragon menyediakan fitur **Quick app** yang otomatis mengunduh WordPress terbaru, membuat folder di `C:\\laragon\\www`, dan membuatkan database MySQL-nya sekaligus:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pastikan **Apache** dan **MySQL** di Laragon sudah menyala (**Start All**).",
          "Klik tombol **Menu** (ikon gerigi / klik kanan di area kosong Laragon) → pilih **Quick app** → **WordPress**.",
          "Masukkan nama proyek (huruf kecil tanpa spasi), misalnya `company-profile`, lalu klik **OK**.",
          "Tunggu proses download & ekstraksi selesai. Jika muncul prompt *UAC* untuk mendaftarkan domain `company-profile.test`, klik **Yes**.",
          "Klik tombol **Visit** yang muncul atau buka browser ke `http://company-profile.test`.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-laragon-quick-app.png",
        alt: "Menu Quick app WordPress di Laragon",
        caption: "Pilih Menu → Quick app → WordPress di jendela Laragon.",
      },
      {
        type: "image",
        src: "/images/wp-laragon-project-name.png",
        alt: "Mengisi nama project company-profile di Quick app Laragon",
        caption: "Masukkan nama project (misal: company-profile) lalu klik OK.",
      },
      {
        type: "image",
        src: "/images/wp-laragon-extracting.png",
        alt: "Proses pembuatan database dan ekstraksi WordPress di Laragon",
        caption: "Laragon otomatis membuat database, mengekstrak WordPress, dan menyiapkan URL http://company-profile.test.",
      },
      {
        type: "callout",
        variant: "note",
        title: "Quick App Gagal Download?",
        text: "Jika koneksi internet lambat atau Quick App gagal mengunduh, gunakan **Cara 2 (Manual)** di bawah ini. Hasilnya sama persis.",
      },
      {
        type: "heading",
        level: 2,
        id: "cara-manual-wordpress",
        text: "Cara 2: Install Manual (Jika Quick App Gagal)",
      },
      {
        type: "downloads",
        items: [
          {
            title: "WordPress Core (Latest)",
            filename: "wordpress-latest.zip",
            version: "6.x",
            size: "~25 MB",
            source: "wordpress.org",
            url: "https://wordpress.org/latest.zip",
            note: "Download resmi WordPress versi terbaru.",
          },
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Ekstrak `wordpress-latest.zip` ke `C:\\laragon\\www\\`, lalu ubah nama folder `wordpress` menjadi `company-profile` (pastikan di dalamnya langsung ada file `wp-config-sample.php` dan folder `wp-content`).",
          "Buka **Database** di Laragon (klik tombol **Database** → buka **HeidiSQL** atau `http://localhost/phpmyadmin`).",
          "Buat database baru bernama `company_profile` *(tidak wajib sama dengan nama folder, tapi disarankan mirip agar mudah diingat)*.",
          "Di Laragon, klik **Stop** lalu **Start All** agar virtual host `company-profile.test` aktif.",
          "Buka browser ke `http://company-profile.test` dan masukkan nama database `company_profile`, username `root`, dan password dikosongkan.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-manual-extract.png",
        alt: "Proses ekstrak wordpress-latest.zip ke folder C:\\laragon\\www",
        caption: "Ekstrak wordpress-latest.zip ke C:\\laragon\\www, lalu ubah nama folder hasil ekstrak menjadi company-profile.",
      },
      {
        type: "image",
        src: "/images/wp-manual-phpmyadmin.jpg",
        alt: "Contoh membuat database baru di phpMyAdmin",
        caption: "Contoh membuat database baru di phpMyAdmin (sumber: dokumentasi resmi WordPress.org). Isi nama database (misal: company_profile) lalu klik Create.",
      },
      {
        type: "image",
        src: "/images/wp-manual-db-setup.png",
        alt: "Form konfigurasi koneksi database saat instalasi manual WordPress",
        caption: "Masukkan Database Name sesuai yang baru dibuat, Username: root, Password: (kosongkan), Host: localhost (sumber: dokumentasi resmi WordPress.org).",
      },
      {
        type: "heading",
        level: 2,
        id: "wizard-instalasi-wordpress",
        text: "Menyelesaikan Wizard Instalasi WordPress",
      },
      {
        type: "paragraph",
        text: "Saat pertama kali membuka `http://company-profile.test`, Anda akan disambut halaman setup WordPress:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pilih bahasa (misalnya **Bahasa Indonesia** atau **English**), lalu klik **Lanjutkan / Continue**.",
          "Isi **Judul Situs (Site Title)**, misalnya `PT Karya Mandiri`.",
          "Isi **Nama Pengguna (Username)** dan **Kata Sandi (Password)** untuk login admin — **catat baik-baik** agar tidak lupa.",
          "Isi **Email Anda** (boleh email aktif atau email lokal untuk latihan).",
          "Klik **Install WordPress**, lalu klik **Log Masuk (Log In)**.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-install-language.png",
        alt: "Halaman pemilihan bahasa saat instalasi WordPress",
        caption: "Langkah 1 Wizard: pilih bahasa instalasi lalu klik Continue.",
      },
      {
        type: "image",
        src: "/images/wp-install-info.png",
        alt: "Form informasi situs, username, password, dan email WordPress",
        caption: "Langkah 2 Wizard: isi Site Title, Username, Password, dan Email Anda.",
      },
      {
        type: "image",
        src: "/images/wp-login.png",
        alt: "Halaman login WordPress wp-login.php",
        caption: "Halaman login WordPress di /wp-login.php menggunakan Username dan Password yang baru dibuat.",
      },
      {
        type: "code",
        language: "text",
        filename: "Alamat Penting Website Anda",
        code: `Halaman Pengunjung (Frontend) : http://company-profile.test
Halaman Admin (Backend)       : http://company-profile.test/wp-admin`,
      },
    ],
  },

  // =========================================================================
  // STEP 3: MENGENAL DASHBOARD WORDPRESS
  // =========================================================================
  {
    slug: "wp-kenal-dashboard",
    track: "wordpress",
    title: "3. Mengenal Dashboard WordPress",
    section: "Persiapan & Instalasi",
    summary:
      "Memahami fungsi menu-menu utama di Dashboard Admin (/wp-admin) serta melakukan pengaturan awal wajib seperti Permalink.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "frontend-vs-backend",
        text: "Frontend vs Backend (/wp-admin)",
      },
      {
        type: "paragraph",
        text: "Setiap website WordPress punya dua sisi: **Frontend** adalah tampilan yang dilihat pengunjung (`http://company-profile.test`), sedangkan **Backend / Dashboard** adalah ruang kendali admin untuk mengedit konten dan desain (`http://company-profile.test/wp-admin`).",
      },
      {
        type: "image",
        src: "/images/wp-dashboard.jpg",
        alt: "Tampilan Dashboard Admin WordPress di /wp-admin",
        caption: "Tampilan Dashboard Admin WordPress (/wp-admin) beserta menu navigasi di sidebar kiri.",
      },
      {
        type: "heading",
        level: 2,
        id: "fungsi-menu-sidebar",
        text: "Fungsi Menu Sidebar Dashboard",
      },
      {
        type: "table",
        headers: ["Menu Sidebar", "Fungsi Utama"],
        rows: [
          ["**Pos (Posts)**", "Membuat artikel blog, berita, atau update berkala (memiliki Kategori & Tag)"],
          ["**Media**", "Perpustakaan gambar, foto, PDF, dan video yang diunggah ke website"],
          ["**Laman (Pages)**", "Membuat halaman statis seperti Beranda, Tentang Kami, Layanan, dan Kontak"],
          ["**Komentar (Comments)**", "Mengelola dan menyetujui komentar pengunjung pada artikel"],
          ["**Tampilan (Appearance)**", "Mengganti Tema (Theme), mengatur Menu Navigasi, Widget, dan Customizer"],
          ["**Plugin (Plugins)**", "Menambah fitur baru seperti Page Builder, Form Kontak, SEO, atau Backup"],
          ["**Pengguna (Users)**", "Mengelola akun Admin, Editor, atau Author dan mengganti password"],
          ["**Pengaturan (Settings)**", "Mengatur Judul Situs, Zona Waktu, Halaman Depan, dan struktur URL (Permalink)"],
        ],
      },
      {
        type: "image",
        src: "/images/wp-comments.png",
        alt: "Halaman pengelolaan Comments di WordPress",
        caption: "Menu Comments: tempat menyetujui, membalas, atau menghapus komentar pengunjung.",
      },
      {
        type: "image",
        src: "/images/wp-users.png",
        alt: "Halaman daftar Users di WordPress",
        caption: "Menu Users: mengelola akun admin/penulis, role, dan profil pengguna.",
      },
      {
        type: "heading",
        level: 2,
        id: "pengaturan-awal-wajib",
        text: "3 Pengaturan Awal Wajib Setelah Install",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Atur Permalink (Penting!)**: Masuk ke **Settings → Permalinks**, pilih **Post name** (`/%postname%/`), lalu klik **Save Changes**. Ini membuat URL artikel rapi seperti `/tentang-kami`, bukan `/?p=123`.",
          "**Atur Zona Waktu & Judul**: Masuk ke **Settings → General**, sesuaikan **Site Title**, **Tagline**, dan **Timezone** ke `UTC+7` / `Asia/Jakarta`.",
          "**Bersihkan Konten Bawaan**: Masuk ke **Posts** dan hapus artikel contoh *Hello World!*, lalu masuk ke **Pages** dan hapus *Sample Page* jika tidak dipakai.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-permalinks.png",
        alt: "Pengaturan Permalinks WordPress di Settings → Permalinks",
        caption: "Contoh halaman Settings → Permalinks (sumber: dokumentasi resmi WordPress.org). Pilih Post name lalu klik Save Changes.",
      },
    ],
  },

  // =========================================================================
  // STEP 4: KELOLA POST, PAGE & MEDIA
  // =========================================================================
  {
    slug: "wp-post-page",
    track: "wordpress",
    title: "4. Kelola Post, Page & Media",
    section: "Konten & Tampilan",
    summary:
      "Membedakan kapan harus memakai Post dan Page, menguasai Block Editor (Gutenberg), serta mengelola Media Library dengan rapi.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "perbedaan-post-vs-page",
        text: "Kapan Pakai Post vs Page?",
      },
      {
        type: "table",
        headers: ["Aspek", "Post (Pos)", "Page (Laman)"],
        rows: [
          ["**Kegunaan**", "Artikel blog, berita, tutorial, pengumuman", "Halaman profil: Home, About, Layanan, Kontak"],
          ["**Sifat Konten**", "Berurutan berdasarkan tanggal terbit", "Statis (jarang berubah, bukan berdasarkan tanggal)"],
          ["**Pengelompokan**", "Memiliki **Category** dan **Tag**", "Bisa punya halaman induk/anak (*Parent Page*)"],
          ["**Tampil di RSS/Blog**", "Ya, otomatis masuk daftar artikel terbaru", "Tidak, harus ditautkan lewat Menu Navigasi"],
        ],
      },
      {
        type: "image",
        src: "/images/wp-posts-list.png",
        alt: "Daftar semua artikel pada menu Posts di WordPress",
        caption: "Menu Posts → All Posts: menampilkan daftar artikel beserta kategori, tag, dan tanggal terbit.",
      },
      {
        type: "heading",
        level: 2,
        id: "menggunakan-block-editor",
        text: "Menggunakan Block Editor (Gutenberg)",
      },
      {
        type: "paragraph",
        text: "WordPress modern menggunakan **Block Editor** di mana setiap paragraf, judul, gambar, atau tombol adalah sebuah **blok** yang bisa disusun dan digeser dengan mudah:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka **Pages → Add New** (atau **Posts → Add New**).",
          "Tulis **Judul** di bagian paling atas.",
          "Klik ikon **`+` (Add Block)** atau ketik `/judul-blok` (misal `/heading`, `/image`, `/columns`, `/buttons`) untuk menyisipkan elemen.",
          "Gunakan panel pengaturan di sebelah kanan untuk mengubah warna teks, ukuran font, atau latar belakang blok.",
          "Klik **Save draft** untuk menyimpan sementara, **Preview** untuk melihat hasil, atau **Publish** agar langsung tayang.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-add-post.png",
        alt: "Tampilan Block Editor Gutenberg saat membuat Post baru",
        caption: "Tampilan Add Post (Block Editor): tulis judul, tambahkan blok konten, serta atur Featured Image, Categories, dan Tags di panel kanan.",
      },
      {
        type: "image",
        src: "/images/wp-posts-categories.jpg",
        alt: "Halaman pengelolaan Categories pada menu Posts",
        caption: "Menu Posts → Categories: mengelompokkan artikel berdasarkan topik utama.",
      },
      {
        type: "image",
        src: "/images/wp-posts-tags.png",
        alt: "Halaman pengelolaan Tags pada menu Posts",
        caption: "Menu Posts → Tags: menambahkan kata kunci spesifik untuk memudahkan pencarian artikel.",
      },
      {
        type: "heading",
        level: 2,
        id: "kelola-media-library",
        text: "Tips Mengelola Media Library",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Gunakan format gambar modern seperti `.webp` atau `.jpg` yang sudah dikompres (usahakan ukuran di bawah **300 KB** per gambar agar website ringan).",
          "Selalu isi kolom **Alt Text** saat mengunggah gambar untuk membantu aksesibilitas dan SEO.",
          "Manfaatkan **Featured Image (Gambar Unggulan)** di panel kanan editor saat membuat artikel agar muncul thumbnail menarik di daftar blog.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-media-library.png",
        alt: "Tampilan Media Library di WordPress",
        caption: "Menu Media → Library: tempat mengunggah dan mengelola semua gambar serta file website.",
      },
    ],
  },

  // =========================================================================
  // STEP 5: PASANG TEMA & PLUGIN
  // =========================================================================
  {
    slug: "wp-tema-plugin",
    track: "wordpress",
    title: "5. Pasang Tema & Plugin",
    section: "Konten & Tampilan",
    summary:
      "Mengubah tampilan website secara instan dengan Tema (Theme) profesional dan menambah fungsionalitas menggunakan Plugin.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "pasang-tema-wordpress",
        text: "Cara Memasang Tema (Theme)",
      },
      {
        type: "paragraph",
        text: "Tema mengatur tata letak, tipografi, header, dan footer seluruh website. Untuk pemula hingga proyek profesional, pilih tema yang ringan dan fleksibel:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Masuk ke **Appearance → Themes → Add New Theme**.",
          "Cari tema populer yang ringan dan gratis, misalnya **Astra**, **Kadence**, atau **GeneratePress**.",
          "Klik **Install**, tunggu selesai, lalu klik **Activate**.",
          "Masuk ke **Appearance → Customize** untuk mengatur **Logo**, **Site Icon (Favicon)**, **Warna Utama**, dan **Footer**.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-themes.jpg",
        alt: "Halaman Appearance Themes di WordPress",
        caption: "Menu Appearance → Themes: pilih, pasang, dan aktifkan tema website atau klik Add Theme untuk mencari tema baru.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Starter Templates (Opsional)",
        text: "Jika memakai tema **Astra** atau **Kadence**, Anda bisa memasang plugin pendampingnya (**Starter Templates**) untuk mengimpor desain website company profile siap pakai hanya dalam beberapa klik, lalu tinggal mengganti teks dan gambarnya.",
      },
      {
        type: "heading",
        level: 2,
        id: "plugin-wajib-pemula",
        text: "Plugin Penting untuk Membangun Website",
      },
      {
        type: "paragraph",
        text: "Masuk ke **Plugins → Add New Plugin** untuk mencari dan memasang plugin sesuai kebutuhan:",
      },
      {
        type: "table",
        headers: ["Kategori", "Rekomendasi Plugin", "Kegunaan"],
        rows: [
          ["**Page Builder**", "`Elementor` atau `Spectra`", "Mendesain layout halaman secara visual (drag-and-drop)"],
          ["**Form Kontak**", "`WPForms` atau `Contact Form 7`", "Membuat formulir Hubungi Kami dengan notifikasi"],
          ["**SEO**", "`Yoast SEO` atau `Rank Math`", "Mengatur judul & deskripsi Google Search agar mudah ditemukan"],
          ["**Backup & Migrasi**", "`All-in-One WP Migration`", "Export seluruh web lokal untuk dipindahkan ke hosting online"],
        ],
      },
      {
        type: "image",
        src: "/images/wp-plugins.jpg",
        alt: "Halaman Installed Plugins di WordPress",
        caption: "Menu Plugins → Installed Plugins: melihat daftar plugin terpasang, mengaktifkan, atau klik Add Plugin untuk menambah fitur.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Jangan Asal Install Banyak Plugin",
        text: "Terlalu banyak plugin membuat website berat dan rawan konflik. Pasang plugin yang **benar-benar dipakai**, serta cek **rating**, **jumlah instalasi aktif**, dan **Last Updated** sebelum menekan Install.",
      },
    ],
  },

  // =========================================================================
  // STEP 6: BUAT HALAMAN & MENU NAVIGASI
  // =========================================================================
  {
    slug: "wp-halaman-menu",
    track: "wordpress",
    title: "6. Buat Halaman & Menu Navigasi",
    section: "Merakit Website Jadi",
    summary:
      "Studi kasus merakit website Company Profile lengkap: membuat 4 halaman utama, mengatur Beranda Statis, dan menyusun Menu Navigasi.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "buat-halaman-utama",
        text: "1. Buat 4 Halaman Utama Website",
      },
      {
        type: "paragraph",
        text: "Masuk ke **Pages → Add New** dan buat keempat halaman berikut (lalu **Publish** masing-masing):",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Beranda (Home)**: Berisi Hero Banner (judul besar + tombol ajakan), ringkasan keunggulan, dan daftar layanan utama.",
          "**Tentang Kami (About)**: Berisi profil singkat usaha/tim, visi misi, dan foto tim/kantor.",
          "**Layanan / Blog**: Berisi daftar jasa yang ditawarkan atau kumpulan artikel.",
          "**Kontak (Contact)**: Berisi alamat lengkap, jam operasional, peta, dan form kontak dari plugin (misalnya shortcode WPForms).",
        ],
      },
      {
        type: "image",
        src: "/images/wp-pages-list.png",
        alt: "Daftar halaman pada menu Pages di WordPress",
        caption: "Menu Pages → All Pages: tempat mengelola semua halaman statis website (Beranda, Tentang Kami, Layanan, Kontak).",
      },
      {
        type: "heading",
        level: 2,
        id: "atur-beranda-statis",
        text: "2. Jadikan Halaman Home sebagai Halaman Depan",
      },
      {
        type: "paragraph",
        text: "Secara bawaan, WordPress menampilkan daftar artikel blog di halaman depan. Untuk mengubahnya menjadi halaman landing page **Home**:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Masuk ke **Settings → Reading**.",
          "Pada bagian **Your homepage displays**, pilih **A static page**.",
          "Pada dropdown **Homepage**, pilih halaman **Beranda (Home)**.",
          "(Opsional) Pada dropdown **Posts page**, pilih halaman **Blog** jika Anda membuat halaman khusus artikel.",
          "Klik **Save Changes**.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-reading-settings.png",
        alt: "Pengaturan Reading Settings WordPress untuk memilih Static Page",
        caption: "Halaman Settings → Reading (sumber: dokumentasi resmi WordPress.org): pilih A static page lalu tentukan halaman Homepage.",
      },
      {
        type: "heading",
        level: 2,
        id: "susun-menu-navigasi",
        text: "3. Susun Menu Navigasi Header",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Masuk ke **Appearance → Menus**.",
          "Buat menu baru dengan nama `Menu Utama`, lalu klik **Create Menu**.",
          "Di panel kiri (**Pages**), centang **Beranda**, **Tentang Kami**, **Layanan**, dan **Kontak**, lalu klik **Add to Menu**.",
          "Seret urutan menu dari atas ke bawah sesuai keinginan (geser sedikit ke kanan untuk membuat **Sub-menu / Dropdown**).",
          "Di bagian **Menu Settings**, centang **Primary Menu** (atau *Main Menu* sesuai tema), lalu klik **Save Menu**.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-menus.png",
        alt: "Tampilan pengaturan menu navigasi di Appearance → Menus WordPress",
        caption: "Halaman Appearance → Menus (sumber: dokumentasi resmi WordPress.org): pilih halaman di kiri, atur urutan di kanan, lalu centang Primary Menu.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Tema Block (Full Site Editing)",
        text: "Jika Anda memakai tema bawaan terbaru seperti *Twenty Twenty-Four* atau *Twenty Twenty-Five*, menu **Appearance → Menus** digantikan oleh **Appearance → Editor → Navigation**. Caranya tetap sama: tambahkan link halaman lalu klik **Save**.",
      },
    ],
  },

  // =========================================================================
  // STEP 7: UJI COBA & TROUBLESHOOTING
  // =========================================================================
  {
    slug: "wp-publish-checklist",
    track: "wordpress",
    title: "7. Uji Coba & Troubleshooting",
    section: "Merakit Website Jadi",
    summary:
      "Cara mengecek apakah website sudah rapi di laptop maupun HP, ditambah solusi cepat untuk error WordPress yang paling sering muncul di Laragon.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "hal-yang-perlu-dicek",
        text: "Hal yang Perlu Dicek Sebelum Selesai",
      },
      {
        type: "paragraph",
        text: "Sebelum website dikumpulkan atau dipindahkan ke hosting online, buka `http://company-profile.test` lalu periksa beberapa hal dasar berikut:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "**Identitas Website**: Judul situs, logo, dan ikon tab browser (favicon) sudah diganti sesuai nama usaha atau project.",
          "**Halaman Depan & URL**: Halaman depan langsung menampilkan **Beranda**, dan link halaman rapi (misalnya `/tentang-kami`, bukan `/?page_id=2`).",
          "**Navigasi**: Semua tombol di menu atas bisa diklik dan membuka halaman yang benar (tidak error 404).",
          "**Konten Bersih**: Artikel bawaan *Hello World!* dan halaman *Sample Page* sudah dihapus atau diganti konten asli.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "uji-tampilan-mobile",
        text: "Cara Cek Tampilan HP (Mobile) di Browser",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka website Anda di Google Chrome (`http://company-profile.test`).",
          "Tekan tombol **`F12`** (atau klik kanan → **Inspect**).",
          "Klik ikon **Toggle device toolbar** (ikon HP/tablet di bagian atas panel Inspect, atau tekan `Ctrl + Shift + M`).",
          "Cek apakah menu berubah rapi menjadi ikon garis tiga (hamburger), teks enak dibaca, dan tidak ada gambar yang terpotong keluar layar.",
        ],
      },
      {
        type: "image",
        src: "/images/wp-mobile-devtools.png",
        alt: "Ikon Toggle Device Toolbar pada Google Chrome DevTools untuk mengecek tampilan mobile",
        caption: "Klik ikon yang dilingkari biru pada Chrome DevTools untuk melihat tampilan website di ukuran layar HP (sumber: developer.chrome.com).",
      },
      {
        type: "heading",
        level: 2,
        id: "troubleshooting-wp-laragon",
        text: "Solusi Error yang Sering Muncul di Laragon",
      },
      {
        type: "table",
        headers: ["Masalah", "Penyebab Umum", "Cara Mengatasi"],
        rows: [
          [
            "`Error establishing a database connection`",
            "MySQL di Laragon belum nyala atau nama database di `wp-config.php` tidak cocok",
            "Klik **Start All** di Laragon, lalu pastikan nama database (`DB_NAME`) di `wp-config.php` sama persis",
          ],
          [
            "Link menu atau artikel muncul **404 Not Found**",
            "Pengaturan URL (Permalink) belum tersimpan ulang",
            "Buka **Settings → Permalinks**, lalu langsung klik **Save Changes**",
          ],
          [
            "Website tidak bisa dibuka (`Site can't be reached`)",
            "Laragon belum dinyalakan atau port 80 dipakai aplikasi lain",
            "Pastikan **Apache** & **MySQL** sudah *started*; jika port 80 bentrok, ganti port Apache di **Preferences → Services & Ports**",
          ],
          [
            "Gagal upload gambar/plugin (batas **2 MB**)",
            "Batas ukuran upload bawaan PHP masih kecil",
            "Di Laragon klik kanan → **PHP → php.ini**, ubah `upload_max_filesize = 64M` dan `post_max_size = 64M`, lalu klik **Reload**",
          ],
        ],
      },
      {
        type: "links",
        items: [
          {
            title: "Dokumentasi Resmi WordPress (Learn WordPress)",
            url: "https://learn.wordpress.org",
            description: "Video dan panduan resmi gratis dari komunitas WordPress global.",
            tag: "Official",
          },
          {
            title: "Direktori Tema WordPress",
            url: "https://wordpress.org/themes/",
            description: "Jelajahi ribuan tema gratis yang aman dan sudah lolos review WordPress.",
            tag: "Themes",
          },
          {
            title: "Direktori Plugin WordPress",
            url: "https://wordpress.org/plugins/",
            description: "Cari plugin resmi untuk fitur tambahan website Anda.",
            tag: "Plugins",
          },
        ],
      },
    ],
  },
];
