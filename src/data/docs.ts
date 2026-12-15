import { DocPage, NavCategory, TrackId } from "@/types/docs";
import { EXTRA_DOC_PAGES, EXTRA_NAV_CATEGORIES } from "./docs-extra";

const LARAVEL_NAV_CATEGORIES: NavCategory[] = [
  {
    id: "getting-started",
    track: "laravel",
    title: "Persiapan",
    defaultOpen: true,
    items: [
      { slug: "instalasi-laragon", title: "1. Setup Laragon & PHP 8.3" },
      { slug: "konsep-mvc", title: "2. Konsep MVC" },
      { slug: "instalasi-laravel", title: "3. Buat Proyek Buku" },
      { slug: "struktur-folder", title: "4. Struktur Folder" },
    ],
  },
  {
    id: "latihan-crud",
    track: "laravel",
    title: "Latihan CRUD Buku",
    defaultOpen: true,
    items: [
      { slug: "database-migration", title: "5. Database & Migration" },
      { slug: "model-buku", title: "6. Buat Model" },
      { slug: "controllers", title: "7. Buat Controller" },
      { slug: "blade-templates", title: "8. Buat Blade (Views)" },
      { slug: "routing", title: "9. Routing & Uji Coba" },
    ],
  },
  {
    id: "referensi",
    track: "laravel",
    title: "Referensi",
    defaultOpen: true,
    items: [
      { slug: "tugas-eksplorasi", title: "10. Dokumentasi & Tutorial" },
    ],
  },
];

export const NAV_CATEGORIES: NavCategory[] = [
  ...LARAVEL_NAV_CATEGORIES,
  ...EXTRA_NAV_CATEGORIES,
];

const LARAVEL_DOC_PAGES_RAW: Omit<DocPage, "track">[] = [
  // =========================================================================
  // STEP 1: SETUP LARAGON & PHP 8.3
  // =========================================================================
  {
    slug: "instalasi-laragon",
    title: "1. Setup Laragon & PHP 8.3",
    section: "Persiapan",
    summary:
      "Siapkan lingkungan kerja Laravel menggunakan Laragon WAMP v6.0 (sudah termasuk Composer & MySQL) dan PHP 8.3 tanpa perlu install Node.js atau Vite.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "download-installer",
        text: "Download Installer (Laragon 6 & PHP 8.3)",
      },
      {
        type: "paragraph",
        text: "Unduh dua file resmi berikut. **Laragon WAMP v6.0** sudah bundling `Apache`, `MySQL`, dan `Composer`, sedangkan **PHP 8.3 (Thread Safe x64)** dipakai agar kompatibel dengan Laravel 11 & 12:",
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
            note: "Versi gratis stabil yang sudah termasuk Apache, MySQL, PHP 8.1, Composer, dan HeidiSQL.",
          },
          {
            title: "PHP 8.3 Windows x64 (Thread Safe)",
            filename: "php-8.3.37-Win32-vs16-x64.zip",
            version: "PHP 8.3.37",
            size: "32.7 MB",
            source: "windows.php.net",
            url: "https://windows.php.net/downloads/releases/php-8.3.37-Win32-vs16-x64.zip",
            note: "Ekstrak ke folder C:\\laragon\\bin\\php\\ untuk menjalankan Laravel 11 dan Laravel 12.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "pasang-php-83",
        text: "Cara Pasang PHP 8.3 ke Laragon 6",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Jalankan `laragon-wamp.exe` dan selesaikan instalasi ke `C:\\laragon`.",
          "Ekstrak `php-8.3.37-Win32-vs16-x64.zip` ke dalam `C:\\laragon\\bin\\php\\php-8.3.37-Win32-vs16-x64`.",
          "Buka **Laragon**, klik kanan → **PHP** → **Version** → pilih **php-8.3.37-Win32-vs16-x64**.",
          "Klik **Stop** lalu **Start All**.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "add-to-path",
        text: "Tambahkan Laragon ke Windows PATH",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Klik kanan di jendela Laragon → **Tools** → **Path** → **Add Laragon to Path**.",
          "Tutup lalu buka ulang PowerShell / CMD / Terminal VS Code.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "verifikasi-versi",
        text: "Cek PHP & Composer",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php -v
composer -V`,
      },
      {
        type: "code",
        language: "text",
        filename: "Contoh Output Sukses",
        code: `PHP 8.3.37 (cli)
Composer version 2.8.x`,
      },
    ],
  },

  // =========================================================================
  // STEP 2: KONSEP MVC
  // =========================================================================
  {
    slug: "konsep-mvc",
    title: "2. Konsep MVC",
    section: "Persiapan",
    summary:
      "Memahami pola arsitektur Model-View-Controller sebelum membuat proyek dan masuk ke latihan koding CRUD Data Buku.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "apa-itu-mvc",
        text: "Alur Request MVC di Laravel",
      },
      {
        type: "paragraph",
        text: "**MVC (Model–View–Controller)** memisahkan **data**, **logika**, dan **tampilan** agar kode rapi dan mudah dikelola:",
      },
      {
        type: "mvc-diagram",
      },
      {
        type: "heading",
        level: 2,
        id: "analogi-perpustakaan",
        text: "Analogi Singkat",
      },
      {
        type: "table",
        headers: ["Komponen", "Analogi Perpustakaan", "File di Project Buku"],
        rows: [
          ["**Route**", "Papan Petunjuk Rak", "`routes/web.php`"],
          ["**Controller**", "Pustakawan", "`app/Http/Controllers/BukuController.php`"],
          ["**Model**", "Rak Penyimpanan Buku", "`app/Models/Buku.php`"],
          ["**View (Blade)**", "Meja Baca Pengunjung", "`resources/views/buku/index.blade.php`"],
        ],
      },
    ],
  },

  // =========================================================================
  // STEP 3: BUAT PROYEK BUKU
  // =========================================================================
  {
    slug: "instalasi-laravel",
    title: "3. Buat Proyek Buku",
    section: "Persiapan",
    summary:
      "Membuat real project aplikasi CRUD Data Buku menggunakan Composer dan langsung menjalankannya tanpa perlu setup Node.js atau Vite.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "create-project",
        text: "Generate Project Laravel",
      },
      {
        type: "paragraph",
        text: "Buka terminal dan jalankan perintah ini di `C:\\laragon\\www` untuk membuat project **crud-buku**:",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `cd C:\\laragon\\www
composer create-project laravel/laravel crud-buku
cd crud-buku`,
        versionedCode: {
          "13.x": `cd C:\\laragon\\www
composer create-project laravel/laravel crud-buku
cd crud-buku`,
          "12.x": `cd C:\\laragon\\www
composer create-project laravel/laravel:^12.0 crud-buku
cd crud-buku`,
          "11.x": `cd C:\\laragon\\www
composer create-project laravel/laravel:^11.0 crud-buku
cd crud-buku`,
          "10.x": `cd C:\\laragon\\www
composer create-project laravel/laravel:^10.0 crud-buku
cd crud-buku`,
        },
      },
      {
        type: "heading",
        level: 2,
        id: "menjalankan-aplikasi",
        text: "Jalankan Server Lokal",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan serve`,
      },
      {
        type: "paragraph",
        text: "Buka `http://127.0.0.1:8000` di browser (atau `http://crud-buku.test` lewat Laragon). Kita menggunakan **Bootstrap 5 CDN**, jadi Anda **tidak perlu menjalankan npm install maupun build aset**.",
      },
      {
        type: "heading",
        level: 2,
        id: "buka-vscode",
        text: "Buka Project di VS Code",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `code .`,
      },
    ],
  },

  // =========================================================================
  // STEP 4: STRUKTUR FOLDER PENTING
  // =========================================================================
  {
    slug: "struktur-folder",
    title: "4. Struktur Folder Penting",
    section: "Persiapan",
    summary:
      "Fokus pada 6 file dan folder inti yang akan kita isi secara berurutan tanpa error: Migration, Model, Controller, Blade, lalu Routing.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "peta-folder",
        text: "6 Folder & File yang Akan Kita Kerjakan",
      },
      {
        type: "code",
        language: "text",
        filename: "crud-buku/",
        code: `crud-buku/
├── .env                                      # Koneksi database MySQL
├── database/
│   └── migrations/xxxx_create_bukus_table.php # Step 5: Buat Migration
├── app/
│   ├── Models/Buku.php                       # Step 6: Buat Model
│   └── Http/Controllers/BukuController.php   # Step 7: Buat Controller
├── resources/
│   └── views/
│       ├── layouts/app.blade.php             # Step 8: Buat Blade Layout
│       └── buku/                             #         index, create, edit
└── routes/
    └── web.php                               # Step 9: Buat Routing`,
      },
      {
        type: "heading",
        level: 2,
        id: "ringkasan-fungsi",
        text: "Peran Masing-Masing File",
      },
      {
        type: "table",
        headers: ["Urutan", "Lokasi", "Peran"],
        rows: [
          ["Migration", "`database/migrations`", "Membuat struktur kolom tabel `bukus` di MySQL"],
          ["Model", "`app/Models`", "Penghubung PHP dengan tabel `bukus` (`$fillable`)"],
          ["Controller", "`app/Http/Controllers`", "Logika tampil, tambah, edit, update, dan hapus data"],
          ["Blade", "`resources/views`", "Tampilan HTML tabel dan form input (Bootstrap CDN)"],
          ["Routing", "`routes/web.php`", "Mendaftarkan URL `/buku` ke `BukuController`"],
        ],
      },
    ],
  },

  // =========================================================================
  // STEP 5: BUAT DATABASE & MIGRATION
  // =========================================================================
  {
    slug: "database-migration",
    title: "5. Buat Database & Migration",
    section: "Latihan CRUD Buku",
    summary:
      "Langkah pertama latihan CRUD Buku: hubungkan .env ke MySQL Laragon, buat file migration tabel bukus, lalu jalankan php artisan migrate.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "konfigurasi-env",
        text: "1. Buat Database & Atur .env",
      },
      {
        type: "paragraph",
        text: "Buka **Database (HeidiSQL / phpMyAdmin)** di Laragon, buat database baru bernama `db_buku`, lalu sesuaikan file `.env`:",
      },
      {
        type: "code",
        language: "env",
        filename: ".env",
        code: `DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_buku
DB_USERNAME=root
DB_PASSWORD=`,
      },
      {
        type: "callout",
        variant: "warning",
        title: "Hapus Tanda Komentar # di Laravel 11 & 12",
        text: "Bawaan `.env` Laravel 11/12 memakai `DB_CONNECTION=sqlite` dan baris `DB_HOST` s/d `DB_PASSWORD` diawali `#`. Hapus tanda `#` agar terhubung ke MySQL Laragon.",
      },
      {
        type: "heading",
        level: 2,
        id: "buat-migration",
        text: "2. Buat File Migration Tabel bukus",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan make:migration create_bukus_table`,
      },
      {
        type: "heading",
        level: 2,
        id: "isi-migration",
        text: "3. Copy-Paste Isi File Migration",
      },
      {
        type: "paragraph",
        text: "Buka file terbaru `database/migrations/xxxx_create_bukus_table.php` lalu ganti seluruh isinya dengan kode berikut:",
      },
      {
        type: "code",
        language: "php",
        filename: "database/migrations/xxxx_create_bukus_table.php",
        code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    // Dijalankan saat php artisan migrate (membuat tabel)
    public function up(): void
    {
        Schema::create('bukus', function (Blueprint $table) {
            $table->id();                         // Primary key auto increment
            $table->string('judul');              // Kolom teks judul buku
            $table->string('penulis');            // Nama penulis
            $table->string('penerbit');           // Nama penerbit
            $table->year('tahun_terbit');         // Tahun terbit (4 digit)
            $table->integer('stok')->default(1);  // Jumlah stok, default 1
            $table->timestamps();                 // Otomatis buat created_at & updated_at
        });
    }

    // Dijalankan saat php artisan migrate:rollback (menghapus tabel)
    public function down(): void
    {
        Schema::dropIfExists('bukus');
    }
};`,
      },
      {
        type: "heading",
        level: 2,
        id: "jalankan-migrate",
        text: "4. Jalankan Migrate ke MySQL",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan migrate`,
      },
      {
        type: "paragraph",
        text: "Jika semua status `DONE`, cek database `db_buku`. Tabel `bukus` sudah siap dipakai, lanjut ke **Step 6: Buat Model**.",
      },
    ],
  },

  // =========================================================================
  // STEP 6: BUAT MODEL (SEBELUM CONTROLLER AGAR ZERO ERROR DI VS CODE)
  // =========================================================================
  {
    slug: "model-buku",
    title: "6. Buat Model",
    section: "Latihan CRUD Buku",
    summary:
      "Langkah kedua latihan CRUD Buku: membuat Model Buku terlebih dahulu agar saat menulis Controller di langkah berikutnya tidak muncul garis merah (undefined class) di VS Code.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "generate-model",
        text: "1. Buat Model Buku via Artisan",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan make:model Buku`,
      },
      {
        type: "heading",
        level: 2,
        id: "isi-model",
        text: "2. Copy-Paste File Lengkap app/Models/Buku.php",
      },
      {
        type: "paragraph",
        text: "Buka `app/Models/Buku.php` lalu daftarkan 5 kolom tabel `bukus` ke dalam `$fillable` agar perintah `Buku::create(...)` dan `$buku->update(...)` diizinkan:",
      },
      {
        type: "code",
        language: "php",
        filename: "app/Models/Buku.php",
        code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class Buku extends Model
{
    use HasFactory;

    // Daftar kolom yang diizinkan diisi lewat create() / update()
    protected $fillable = [
        'judul',
        'penulis',
        'penerbit',
        'tahun_terbit',
        'stok',
    ];
}`,
      },
      {
        type: "callout",
        variant: "note",
        title: "Kenapa Otomatis Terhubung ke Tabel bukus?",
        text: "Secara konvensi Laravel, Model bernama singular `Buku` otomatis mencari tabel bentuk plural `bukus` di database. Jika nama tabel berbeda, cukup tambahkan `protected $table = 'nama_tabel';`.",
      },
    ],
  },

  // =========================================================================
  // STEP 7: BUAT CONTROLLER
  // =========================================================================
  {
    slug: "controllers",
    title: "7. Buat Controller",
    section: "Latihan CRUD Buku",
    summary:
      "Langkah ketiga latihan CRUD Buku: generate BukuController dengan flag --resource dan isi seluruh fungsi Read, Create, Update, dan Delete.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "generate-controller",
        text: "1. Buat BukuController via Artisan",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan make:controller BukuController --resource`,
      },
      {
        type: "heading",
        level: 2,
        id: "tujuh-method-crud",
        text: "Daftar Method CRUD di Controller",
      },
      {
        type: "table",
        headers: ["Method", "HTTP", "Fungsi"],
        rows: [
          ["`index`", "`GET`", "Menampilkan tabel daftar semua buku"],
          ["`create`", "`GET`", "Menampilkan halaman form tambah buku"],
          ["`store`", "`POST`", "Validasi dan simpan buku baru ke database"],
          ["`edit`", "`GET`", "Menampilkan halaman form edit 1 buku"],
          ["`update`", "`PUT`", "Validasi dan simpan perubahan buku ke database"],
          ["`destroy`", "`DELETE`", "Menghapus 1 data buku dari database"],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "isi-controller",
        text: "2. Copy-Paste File Lengkap BukuController.php",
      },
      {
        type: "paragraph",
        text: "Buka `app/Http/Controllers/BukuController.php` dan ganti seluruh isinya dengan kode lengkap ini (karena `Buku.php` sudah dibuat di Step 6, tidak ada garis merah di VS Code):",
      },
      {
        type: "code",
        language: "php",
        filename: "app/Http/Controllers/BukuController.php",
        code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Buku;
use Illuminate\\Http\\Request;

class BukuController extends Controller
{
    // READ: ambil semua data buku terbaru lalu kirim ke view index
    public function index()
    {
        $bukus = Buku::latest()->get();
        return view('buku.index', compact('bukus'));
    }

    // CREATE (Form): tampilkan halaman form tambah buku
    public function create()
    {
        return view('buku.create');
    }

    // CREATE (Proses): validasi input lalu simpan ke database
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul'        => 'required|min:2|max:150',
            'penulis'      => 'required|min:2|max:100',
            'penerbit'     => 'required|min:2|max:100',
            'tahun_terbit' => 'required|integer|min:1900|max:' . date('Y'),
            'stok'         => 'required|integer|min:0',
        ]);

        Buku::create($validated);

        return redirect()
            ->route('buku.index')
            ->with('success', 'Buku berhasil ditambahkan!');
    }

    // UPDATE (Form): tampilkan form edit berisi data buku yang dipilih
    public function edit(Buku $buku)
    {
        return view('buku.edit', compact('buku'));
    }

    // UPDATE (Proses): validasi lalu perbarui data buku di database
    public function update(Request $request, Buku $buku)
    {
        $validated = $request->validate([
            'judul'        => 'required|min:2|max:150',
            'penulis'      => 'required|min:2|max:100',
            'penerbit'     => 'required|min:2|max:100',
            'tahun_terbit' => 'required|integer|min:1900|max:' . date('Y'),
            'stok'         => 'required|integer|min:0',
        ]);

        $buku->update($validated);

        return redirect()
            ->route('buku.index')
            ->with('success', 'Data buku berhasil diperbarui!');
    }

    // DELETE: hapus 1 data buku dari database
    public function destroy(Buku $buku)
    {
        $buku->delete();

        return redirect()
            ->route('buku.index')
            ->with('success', 'Buku berhasil dihapus.');
    }
}`,
      },
    ],
  },

  // =========================================================================
  // STEP 8: BUAT BLADE (VIEWS CRUD)
  // =========================================================================
  {
    slug: "blade-templates",
    title: "8. Buat Blade (Views CRUD)",
    section: "Latihan CRUD Buku",
    summary:
      "Langkah keempat latihan CRUD Buku: membuat 4 file tampilan Blade (Layout, Daftar Buku, Form Tambah, Form Edit) memakai Bootstrap 5 CDN tanpa build.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "struktur-folder-blade",
        text: "Siapkan 2 Folder di resources/views/",
      },
      {
        type: "paragraph",
        text: "Agar tidak muncul error `View [buku.index] not found`, pastikan lokasi folder dan nama keempat file Blade persis seperti ini:",
      },
      {
        type: "code",
        language: "text",
        filename: "resources/views/",
        code: `resources/views/
├── layouts/
│   └── app.blade.php
└── buku/
    ├── index.blade.php
    ├── create.blade.php
    └── edit.blade.php`,
      },
      {
        type: "heading",
        level: 2,
        id: "blade-singkat",
        text: "Direktif Blade yang Dipakai",
      },
      {
        type: "table",
        headers: ["Sintaks", "Fungsi"],
        rows: [
          ["`{{ $buku->judul }}`", "Menampilkan data dengan aman (anti-XSS)"],
          ["`@forelse ... @empty ... @endforelse`", "Looping data tabel sekaligus tampilan jika kosong"],
          ["`@csrf`", "Token keamanan wajib di dalam setiap form POST"],
          ["`@method('PUT')` / `@method('DELETE')`", "Spoofing method HTTP untuk Edit dan Hapus"],
          ["`@error('judul') ... @enderror`", "Menampilkan pesan error validasi di bawah input"],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "layout-utama",
        text: "1. Layout Induk (resources/views/layouts/app.blade.php)",
      },
      {
        type: "code",
        language: "blade",
        filename: "resources/views/layouts/app.blade.php",
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    {{-- Judul tab diisi dari @section('title') tiap halaman --}}
    <title>@yield('title', 'Perpustakaan | CRUD Buku')</title>
    {{-- Bootstrap 5 CDN (tidak perlu npm install / build) --}}
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <nav class="navbar navbar-dark bg-dark mb-4">
        <div class="container">
            <a class="navbar-brand fw-semibold" href="{{ route('buku.index') }}">
                Perpustakaan Data Buku
            </a>
        </div>
    </nav>

    <main class="container pb-5">
        {{-- Tampilkan notifikasi hijau jika ada pesan flash 'success' --}}
        @if (session('success'))
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        @endif

        {{-- Tempat konten utama tiap halaman anak masuk --}}
        @yield('content')
    </main>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      },
      {
        type: "heading",
        level: 2,
        id: "view-index",
        text: "2. Halaman Daftar Buku (resources/views/buku/index.blade.php)",
      },
      {
        type: "code",
        language: "blade",
        filename: "resources/views/buku/index.blade.php",
        code: `{{-- Memakai kerangka layout utama --}}
@extends('layouts.app')

@section('title', 'Daftar Buku')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-3">
    <h1 class="h4 mb-0">Daftar Buku</h1>
    <a href="{{ route('buku.create') }}" class="btn btn-primary btn-sm">
        + Tambah Buku
    </a>
</div>

<div class="card shadow-sm">
    <div class="table-responsive">
        <table class="table table-hover mb-0 align-middle">
            <thead class="table-dark">
                <tr>
                    <th>#</th>
                    <th>Judul Buku</th>
                    <th>Penulis</th>
                    <th>Penerbit</th>
                    <th>Tahun</th>
                    <th>Stok</th>
                    <th width="160">Aksi</th>
                </tr>
            </thead>
            <tbody>
                {{-- Looping data $bukus dari controller, jika kosong masuk ke @empty --}}
                @forelse ($bukus as $buku)
                    <tr>
                        <td>{{ $loop->iteration }}</td>
                        <td class="fw-semibold">{{ $buku->judul }}</td>
                        <td>{{ $buku->penulis }}</td>
                        <td>{{ $buku->penerbit }}</td>
                        <td>{{ $buku->tahun_terbit }}</td>
                        <td>{{ $buku->stok }}</td>
                        <td>
                            <a href="{{ route('buku.edit', $buku) }}" class="btn btn-warning btn-sm">
                                Edit
                            </a>
                            {{-- Hapus wajib pakai form POST + @csrf + @method('DELETE') --}}
                            <form action="{{ route('buku.destroy', $buku) }}" method="POST" class="d-inline"
                                  onsubmit="return confirm('Yakin ingin menghapus buku ini?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger btn-sm">Hapus</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="7" class="text-center text-muted py-4">
                            Belum ada data buku. Klik "+ Tambah Buku" untuk memulai.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection`,
      },
      {
        type: "heading",
        level: 2,
        id: "view-create",
        text: "3. Form Tambah Buku (resources/views/buku/create.blade.php)",
      },
      {
        type: "code",
        language: "blade",
        filename: "resources/views/buku/create.blade.php",
        code: `@extends('layouts.app')

@section('title', 'Tambah Buku')

@section('content')
<div class="card shadow-sm">
    <div class="card-header fw-semibold">Tambah Buku Baru</div>
    <div class="card-body">
        {{-- Form dikirim ke method store() via POST --}}
        <form action="{{ route('buku.store') }}" method="POST">
            {{-- Token keamanan wajib agar tidak error 419 --}}
            @csrf

            <div class="mb-3">
                <label class="form-label">Judul Buku</label>
                {{-- old() menjaga teks input tidak hilang saat validasi gagal --}}
                <input type="text" name="judul" value="{{ old('judul') }}"
                       class="form-control @error('judul') is-invalid @enderror"
                       placeholder="Contoh: Laskar Pelangi">
                {{-- Menampilkan pesan error validasi khusus kolom judul --}}
                @error('judul')
                    <div class="invalid-feedback">{{ $message }}</div>
                @enderror
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Penulis</label>
                    <input type="text" name="penulis" value="{{ old('penulis') }}"
                           class="form-control @error('penulis') is-invalid @enderror"
                           placeholder="Contoh: Andrea Hirata">
                    @error('penulis')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Penerbit</label>
                    <input type="text" name="penerbit" value="{{ old('penerbit') }}"
                           class="form-control @error('penerbit') is-invalid @enderror"
                           placeholder="Contoh: Bentang Pustaka">
                    @error('penerbit')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Tahun Terbit</label>
                    <input type="number" name="tahun_terbit" value="{{ old('tahun_terbit', date('Y')) }}"
                           class="form-control @error('tahun_terbit') is-invalid @enderror">
                    @error('tahun_terbit')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Stok</label>
                    <input type="number" name="stok" value="{{ old('stok', 1) }}"
                           class="form-control @error('stok') is-invalid @enderror">
                    @error('stok')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <a href="{{ route('buku.index') }}" class="btn btn-secondary">Kembali</a>
            <button type="submit" class="btn btn-primary">Simpan Buku</button>
        </form>
    </div>
</div>
@endsection`,
      },
      {
        type: "heading",
        level: 2,
        id: "view-edit",
        text: "4. Form Edit Buku (resources/views/buku/edit.blade.php)",
      },
      {
        type: "code",
        language: "blade",
        filename: "resources/views/buku/edit.blade.php",
        code: `@extends('layouts.app')

@section('title', 'Edit Buku')

@section('content')
<div class="card shadow-sm">
    <div class="card-header fw-semibold">Edit Buku: {{ $buku->judul }}</div>
    <div class="card-body">
        {{-- Form edit dikirim ke method update() dengan method spoofing PUT --}}
        <form action="{{ route('buku.update', $buku) }}" method="POST">
            @csrf
            @method('PUT')

            <div class="mb-3">
                <label class="form-label">Judul Buku</label>
                {{-- Isi default diambil dari data lama $buku->judul --}}
                <input type="text" name="judul" value="{{ old('judul', $buku->judul) }}"
                       class="form-control @error('judul') is-invalid @enderror">
                @error('judul')
                    <div class="invalid-feedback">{{ $message }}</div>
                @enderror
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Penulis</label>
                    <input type="text" name="penulis" value="{{ old('penulis', $buku->penulis) }}"
                           class="form-control @error('penulis') is-invalid @enderror">
                    @error('penulis')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Penerbit</label>
                    <input type="text" name="penerbit" value="{{ old('penerbit', $buku->penerbit) }}"
                           class="form-control @error('penerbit') is-invalid @enderror">
                    @error('penerbit')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Tahun Terbit</label>
                    <input type="number" name="tahun_terbit" value="{{ old('tahun_terbit', $buku->tahun_terbit) }}"
                           class="form-control @error('tahun_terbit') is-invalid @enderror">
                    @error('tahun_terbit')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Stok</label>
                    <input type="number" name="stok" value="{{ old('stok', $buku->stok) }}"
                           class="form-control @error('stok') is-invalid @enderror">
                    @error('stok')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>
            </div>

            <a href="{{ route('buku.index') }}" class="btn btn-secondary">Batal</a>
            <button type="submit" class="btn btn-warning">Simpan Perubahan</button>
        </form>
    </div>
</div>
@endsection`,
      },
    ],
  },

  // =========================================================================
  // STEP 9: BUAT ROUTING, UJI COBA & TROUBLESHOOTING
  // =========================================================================
  {
    slug: "routing",
    title: "9. Buat Routing, Uji Coba & Troubleshooting",
    section: "Latihan CRUD Buku",
    summary:
      "Langkah terakhir menghubungkan seluruh URL /buku ke BukuController di routes/web.php, menguji aplikasi di browser, serta panduan solusi error yang paling sering ditemui.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "available-router-methods",
        text: "Available Router Methods",
      },
      {
        type: "paragraph",
        text: "Router Laravel mendukung seluruh HTTP verb standar (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`):",
      },
      {
        type: "code",
        language: "php",
        code: `Route::get($uri, $callback);
Route::post($uri, $callback);
Route::put($uri, $callback);
Route::patch($uri, $callback);
Route::delete($uri, $callback);
Route::options($uri, $callback);`,
      },
      {
        type: "table",
        headers: ["Method Route", "Fungsi", "Contoh di Aplikasi Buku"],
        rows: [
          [
            "`Route::get`",
            "Mengambil dan menampilkan halaman atau data (hanya baca, tidak mengubah database)",
            "Membuka daftar buku (`/buku`) atau form tambah (`/buku/create`)",
          ],
          [
            "`Route::post`",
            "Mengirim data baru dari form untuk disimpan ke database",
            "Menyimpan data baru saat klik tombol **Simpan Buku**",
          ],
          [
            "`Route::put`",
            "Memperbarui seluruh field dari data yang sudah ada (butuh `@method('PUT')` di Blade)",
            "Menyimpan perubahan dari halaman **Edit Buku**",
          ],
          [
            "`Route::patch`",
            "Memperbarui sebagian kecil field saja dari data yang sudah ada",
            "Misalnya hanya memperbarui jumlah `stok` tanpa mengubah judul/penulis",
          ],
          [
            "`Route::delete`",
            "Menghapus data dari database (butuh `@method('DELETE')` di form Blade)",
            "Menghapus 1 data buku saat klik tombol **Hapus**",
          ],
          [
            "`Route::options`",
            "Mengecek HTTP method apa saja yang diizinkan oleh server pada suatu URL",
            "Dipakai otomatis oleh browser saat request *CORS preflight* di API",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "resource-route",
        text: "1. Copy-Paste File Lengkap routes/web.php",
      },
      {
        type: "paragraph",
        text: "Buka `routes/web.php` lalu ganti seluruh isinya dengan kode berikut agar halaman utama `/` otomatis masuk ke daftar buku dan 7 rute CRUD langsung aktif:",
      },
      {
        type: "code",
        language: "php",
        filename: "routes/web.php",
        code: `<?php

use App\\Http\\Controllers\\BukuController;
use Illuminate\\Support\\Facades\\Route;

// Saat buka halaman utama (/), langsung arahkan ke /buku
Route::get('/', function () {
    return redirect()->route('buku.index');
});

// Daftarkan 7 rute CRUD (index, create, store, show, edit, update, destroy)
Route::resource('buku', BukuController::class);`,
      },
      {
        type: "heading",
        level: 2,
        id: "cek-route-dan-run",
        text: "2. Cek Daftar Route & Jalankan Aplikasi",
      },
      {
        type: "code",
        language: "bash",
        filename: "Terminal",
        code: `php artisan route:list
php artisan serve`,
      },
      {
        type: "heading",
        level: 2,
        id: "uji-coba-crud",
        text: "3. Uji Coba di Browser",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Buka `http://127.0.0.1:8000`, browser akan otomatis diarahkan ke `/buku`.",
          "Klik **+ Tambah Buku**, isi semua kolom, lalu klik **Simpan Buku**.",
          "Klik **Edit**, ubah judul atau jumlah stok, lalu klik **Simpan Perubahan**.",
          "Klik **Hapus**, konfirmasi dialog, dan pastikan data terhapus dari tabel & database MySQL.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "hasil-tampilan-browser",
        text: "Hasil Tampilan di Browser",
      },
      {
        type: "paragraph",
        text: "Jika seluruh langkah sudah benar, tampilan aplikasi CRUD Buku Anda akan terlihat seperti urutan berikut:",
      },
      {
        type: "image",
        src: "/images/crud-buku-kosong.png",
        alt: "Halaman awal Daftar Buku saat database masih kosong",
        caption: "1. Tampilan awal /buku saat data masih kosong.",
      },
      {
        type: "image",
        src: "/images/crud-buku-create.png",
        alt: "Halaman form Tambah Buku Baru di /buku/create",
        caption: "2. Form Tambah Buku Baru (/buku/create).",
      },
      {
        type: "image",
        src: "/images/crud-buku-list.png",
        alt: "Halaman Daftar Buku setelah data berhasil disimpan dengan notifikasi sukses",
        caption: "3. Data berhasil disimpan ke MySQL dan tampil di tabel Daftar Buku.",
      },
      {
        type: "image",
        src: "/images/crud-buku-edit.png",
        alt: "Halaman Edit Buku di /buku/2/edit",
        caption: "4. Halaman Edit Buku (/buku/{id}/edit) terisi otomatis dari data lama.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Kenapa Hapus Harus Pakai Form POST + @method('DELETE')?",
        text: "Jangan pernah membuat tombol hapus memakai `<a href=\"/buku/hapus/1\">` (method GET) karena mudah terklik tidak sengaja dan rentan serangan **CSRF**.",
      },
      {
        type: "callout",
        variant: "note",
        title: "Apa Itu CSRF (Cross-Site Request Forgery)?",
        text: "**CSRF** adalah serangan ketika website lain yang berbahaya diam-diam memicu aksi di aplikasi Anda (misalnya menghapus buku atau mengubah data) menggunakan sesi login yang sedang aktif di browser. Dengan menulis `@csrf` di dalam `<form>`, Laravel menyisipkan **token acak rahasia** yang dicek setiap kali form dikirim. Jika token tidak ada atau berasal dari situs luar, Laravel langsung memblokir request dengan error `419 Page Expired`.",
      },
      {
        type: "heading",
        level: 2,
        id: "troubleshooting-umum",
        text: "4. Troubleshooting Error Paling Sering Muncul",
      },
      {
        type: "paragraph",
        text: "Jika saat uji coba muncul halaman error di browser, cocokan pesannya dengan tabel solusi cepat di bawah ini:",
      },
      {
        type: "table",
        headers: ["Pesan Error", "Penyebab", "Cara Memperbaiki"],
        rows: [
          [
            "`Unknown database 'db_buku'`",
            "Database belum dibuat atau MySQL Laragon belum menyala",
            "Klik **Start All** di Laragon, buat database `db_buku` di HeidiSQL/phpMyAdmin, lalu `php artisan migrate`",
          ],
          [
            "`419 Page Expired`",
            "Token keamanan `@csrf` lupa ditulis di dalam `<form>`",
            "Tambahkan `@csrf` tepat di bawah tag `<form method=\"POST\">` pada `create`, `edit`, atau form `Hapus`",
          ],
          [
            "`Add [judul] to fillable property`",
            "Kolom belum didaftarkan di `$fillable` Model",
            "Buka `app/Models/Buku.php` dan pastikan `judul`, `penulis`, `penerbit`, `tahun_terbit`, `stok` ada di `$fillable`",
          ],
          [
            "`View [buku.index] not found`",
            "Salah nama file atau lupa membuat subfolder `buku/`",
            "Pastikan file ada di `resources/views/buku/index.blade.php` (huruf kecil semua)",
          ],
          [
            "`Target class [BukuController] does not exist`",
            "Lupa `use App\\Http\\Controllers\\BukuController;` di `routes/web.php`",
            "Pastikan baris `use App\\Http\\Controllers\\BukuController;` ada di bagian atas `routes/web.php`",
          ],
        ],
      },
    ],
  },

  // =========================================================================
  // STEP 10: DOKUMENTASI RESMI & TUTORIAL
  // =========================================================================
  {
    slug: "tugas-eksplorasi",
    title: "10. Dokumentasi Resmi & Tutorial",
    section: "Referensi",
    summary:
      "Kumpulan tautan dokumentasi resmi Laravel dan referensi tutorial CRUD berbahasa Indonesia untuk pendalaman lanjutan.",
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "referensi-resmi",
        text: "Dokumentasi Resmi Laravel",
      },
      {
        type: "links",
        items: [
          {
            title: "Laravel Official Docs",
            url: "https://laravel.com/docs",
            description: "Dokumentasi utama Laravel (sesuaikan versi 10.x / 11.x / 12.x di kanan atas).",
            tag: "Resmi",
          },
          {
            title: "Routing & Controllers",
            url: "https://laravel.com/docs/routing",
            description: "Referensi HTTP methods, route parameters, named routes, dan middleware.",
            tag: "Docs",
          },
          {
            title: "Blade Templates",
            url: "https://laravel.com/docs/blade",
            description: "Direktif Blade, komponen, layout inheritance, dan escaping data.",
            tag: "Docs",
          },
          {
            title: "Eloquent ORM & Relationships",
            url: "https://laravel.com/docs/eloquent-relationships",
            description: "Panduan relasi One-to-Many (hasMany / belongsTo) dan Many-to-Many.",
            tag: "Docs",
          },
          {
            title: "File Storage (Upload Gambar)",
            url: "https://laravel.com/docs/filesystem",
            description: "Cara menyimpan file upload dan membuat public symbolic link.",
            tag: "Docs",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "tutorial-indonesia",
        text: "Tutorial CRUD Lengkap Bahasa Indonesia",
      },
      {
        type: "links",
        items: [
          {
            title: "Petani Kode: Tutorial Laravel 11 Langsung Bisa CRUD",
            url: "https://www.petanikode.com/laravel-11/",
            description: "Satu artikel panjang dari 0 sampai CRUD jadi, pas untuk referensi cepat.",
            tag: "Indonesia",
          },
          {
            title: "SantriKoding: Seri Laravel 12 untuk Pemula",
            url: "https://santrikoding.com/tutorial-set/tutorial-laravel-12-untuk-pemula",
            description: "Seri bertahap lengkap dengan upload gambar, Bootstrap, dan source code GitHub.",
            tag: "Indonesia",
          },
          {
            title: "SantriKoding: Seri Laravel 11 untuk Pemula",
            url: "https://santrikoding.com/tutorial-set/tutorial-laravel-11-untuk-pemula",
            description: "Alternatif seri bertahap khusus untuk pengguna Laravel 11.",
            tag: "Indonesia",
          },
          {
            title: "Laracasts: Laravel From Scratch (2026 Edition)",
            url: "https://laracasts.com/series/laravel-from-scratch-2026",
            description: "Seri video gratis berbahasa Inggris dengan penjelasan arsitektur terbaik.",
            tag: "Video",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "credit-penulis",
        text: "Credit",
      },
      {
        type: "credits",
        label: "Ditulis Oleh",
        authors: [
          {
            name: "Muhammad Fachri Arfan",
            role: "Penyusun Materi",
          },
          {
            name: "Sibli Irawan Al Kahfi",
            role: "Penyusun Materi",
          },
        ],
      },
    ],
  },
];

export const DOC_PAGES: DocPage[] = [
  ...LARAVEL_DOC_PAGES_RAW.map((p) => ({ ...p, track: "laravel" as TrackId })),
  ...EXTRA_DOC_PAGES,
];

export function getCategoriesByTrack(track: TrackId): NavCategory[] {
  return NAV_CATEGORIES.filter((cat) => cat.track === track);
}

export function getDocsByTrack(track: TrackId): DocPage[] {
  return DOC_PAGES.filter((p) => p.track === track);
}

export function getDocBySlug(slug: string): DocPage | undefined {
  return DOC_PAGES.find((p) => p.slug === slug);
}

export function getAdjacentDocs(slug: string): {
  prev: DocPage | null;
  next: DocPage | null;
} {
  const current = getDocBySlug(slug);
  if (!current) return { prev: null, next: null };
  const trackDocs = getDocsByTrack(current.track);
  const index = trackDocs.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? trackDocs[index - 1] : null,
    next: index < trackDocs.length - 1 ? trackDocs[index + 1] : null,
  };
}

export function docToMarkdown(doc: DocPage): string {
  const lines: string[] = [`# ${doc.title}`, "", doc.summary, ""];
  for (const block of doc.blocks) {
    switch (block.type) {
      case "heading":
        lines.push(`${block.level === 2 ? "##" : "###"} ${block.text}`, "");
        break;
      case "paragraph":
        lines.push(block.text, "");
        break;
      case "code":
        if (block.filename) lines.push(`> File: \`${block.filename}\``);
        lines.push(`\`\`\`${block.language}`, block.code, "\`\`\`", "");
        break;
      case "callout":
        lines.push(`> **${block.title}:** ${block.text}`, "");
        break;
      case "list":
        block.items.forEach((item, idx) => {
          lines.push(block.ordered ? `${idx + 1}. ${item}` : `- ${item}`);
        });
        lines.push("");
        break;
      case "table":
        lines.push(`| ${block.headers.join(" | ")} |`);
        lines.push(`| ${block.headers.map(() => "---").join(" | ")} |`);
        block.rows.forEach((row) => lines.push(`| ${row.join(" | ")} |`));
        lines.push("");
        break;
      case "checklist":
        lines.push(`### ${block.title}`);
        block.items.forEach((item) => lines.push(`- [ ] ${item.label}`));
        lines.push("");
        break;
      case "links":
        block.items.forEach((item) =>
          lines.push(`- [${item.title}](${item.url}): ${item.description}`)
        );
        lines.push("");
        break;
      case "downloads":
        block.items.forEach((dl) =>
          lines.push(
            `- **[${dl.title} (${dl.version})](${dl.url})** (\`${dl.filename}\`, ${dl.size}): ${dl.note}`
          )
        );
        lines.push("");
        break;
      case "credits":
        lines.push(`**${block.label}:**`);
        block.authors.forEach((a) => lines.push(`- ${a.name}`));
        lines.push("");
        break;
      case "image":
        lines.push(`![${block.alt}](${block.src})`, "");
        break;
      case "mvc-diagram":
        lines.push("`Browser` → `Route` → `Controller` ↔ `Model (DB)` → `Blade View` → `HTML`", "");
        break;
    }
  }
  return lines.join("\n").trim();
}
