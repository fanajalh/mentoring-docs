import { TrackId, TrackMeta } from "@/types/docs";

/**
 * Urutan resmi navigasi & beranda:
 * Beranda -> Web Absen -> WordPress -> Figma -> Laravel
 */
export const TRACKS: TrackMeta[] = [
  {
    id: "web-absen",
    name: "Web Absen",
    shortName: "Web Absen",
    tagline: "Griyasoft · Panduan Absensi PKL",
    description:
      "Panduan penggunaan Web Absensi PKL Griyasoft: daftar & login akun, setting kamera Chrome Flags, presensi masuk/pulang, jurnal harian, izin/sakit, dan menu dashboard.",
    firstSlug: "absen-daftar-login",
    stackLabel: "Griyasoft",
    versionLabel: "103.255.241.107:8005",
    accentHex: "#0EA5E9",
    highlights: [
      "Daftar Akun & ACC Pembimbing",
      "Setting Kamera via Chrome Flags (sekali di awal)",
      "Absensi Masuk/Pulang, Jurnal PKL & Izin/Sakit",
    ],
  },
  {
    id: "wordpress",
    name: "WordPress",
    shortName: "WordPress",
    tagline: "CMS · Company Profile & Blog",
    description:
      "Panduan lengkap membuat website dengan WordPress dari nol: instalasi Laragon, setup WordPress, kelola tema & plugin, buat halaman & menu, hingga website siap pakai.",
    firstSlug: "wp-instalasi",
    stackLabel: "CMS / PHP",
    versionLabel: "WordPress 6.x",
    accentHex: "#38BDF8",
    highlights: [
      "Install Laragon & Buat Website WordPress",
      "Kenal Dashboard, Post, Page, Media & Menu",
      "Pasang Tema, Plugin & Bangun Halaman Web",
    ],
  },
  {
    id: "figma",
    name: "Figma",
    shortName: "Figma",
    tagline: "UI/UX Design · Coming Soon",
    description:
      "Materi Figma UI/UX Design sedang dalam tahap penyusunan dan akan segera hadir.",
    firstSlug: "figma-dasar",
    stackLabel: "UI / UX",
    versionLabel: "Coming Soon",
    accentHex: "#A855F7",
    comingSoon: true,
    highlights: [
      "Frame, Layout Grid & Tipografi",
      "Auto Layout & Component",
      "Prototype & Hand-off Dev",
    ],
  },
  {
    id: "laravel",
    name: "Laravel",
    shortName: "Laravel",
    tagline: "PHP Framework · MVC & CRUD",
    description:
      "Pelajari Laravel secara urut dari setup Laragon 6 & PHP 8.3, konsep MVC, hingga real project CRUD Data Buku siap copy-paste.",
    firstSlug: "instalasi-laragon",
    stackLabel: "PHP 8.3+",
    versionLabel: "Laravel 13.x",
    accentHex: "#FF2D20",
    highlights: [
      "Setup Laragon 6, PHP 8.3 & Composer",
      "Urut: Migration → Model → Controller → Blade → Routing",
      "Real Project CRUD Data Buku + Troubleshooting",
    ],
  },
];

export function getTrackById(id: TrackId): TrackMeta {
  return TRACKS.find((t) => t.id === id) ?? TRACKS[0];
}
