"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { TRACKS } from "@/data/tracks";
import { TrackId } from "@/types/docs";
import { WebAbsenIcon } from "./BrandIcons";
import { TrackArtwork } from "./TrackArtworks";
import { SearchModal } from "./SearchModal";

/**
 * Staggered artwork heights matching laravel.com 4-column editorial showcase
 * Urutan: Web Absen -> WordPress -> Figma -> Laravel
 */
const SHOWCASE_ORDER: {
  id: TrackId;
  heightClass: string;
  shortDesc: string;
}[] = [
  {
    id: "web-absen",
    heightClass: "h-64 lg:h-[54%]",
    shortDesc:
      "Panduan absensi PKL Griyasoft: daftar akun, setting kamera Chrome Flags, presensi, jurnal, dan izin.",
  },
  {
    id: "wordpress",
    heightClass: "h-64 lg:h-[63%]",
    shortDesc:
      "Panduan membuat website WordPress dari nol: install Laragon, setup tema, plugin, halaman, hingga siap tampil.",
  },
  {
    id: "figma",
    heightClass: "h-56 lg:h-[44%]",
    shortDesc:
      "Materi UI/UX Design di Figma mulai dari Auto Layout hingga Prototype. Segera hadir.",
  },
  {
    id: "laravel",
    heightClass: "h-64 lg:h-[58%]",
    shortDesc:
      "Framework PHP modern dari nol: setup Laragon 6, PHP 8.3, MVC, hingga CRUD Data Buku.",
  },
];

export function LandingPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("laravel-pkl-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("laravel-pkl-theme", "light");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 lg:h-screen lg:overflow-hidden dark:bg-[#0a0a0b] dark:text-zinc-100">
      {/* ================================================================ */}
      {/* MINIMAL TOPBAR (Matches laravel.com screenshot)                  */}
      {/* ================================================================ */}
      <header className="shrink-0 border-b border-zinc-200 bg-white dark:border-[#1e1e22] dark:bg-[#0a0a0b]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 lg:px-10">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 md:hidden dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label="Buka menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2.5 text-zinc-900 transition hover:opacity-85 dark:text-white"
              aria-label="Griyasoft Beranda Materi"
            >
              <WebAbsenIcon size={28} className="shrink-0" />
            </Link>

            <nav className="hidden items-center gap-7 text-[14px] md:flex">
              <Link
                href="/"
                className="font-semibold text-zinc-950 dark:text-white"
              >
                Beranda
              </Link>
              {TRACKS.map((track) => (
                <Link
                  key={track.id}
                  href={`/docs/${track.firstSlug}`}
                  className="text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  {track.shortName}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 w-44 items-center justify-between border border-zinc-200 bg-white px-3 text-xs text-zinc-400 transition hover:border-zinc-400 hover:text-zinc-700 sm:inline-flex dark:border-[#242429] dark:bg-[#111113] dark:text-zinc-400 dark:hover:border-[#34343c] dark:hover:text-zinc-200"
            >
              <span className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </span>
              <kbd className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center border border-transparent text-zinc-500 transition hover:border-zinc-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:border-[#242429] dark:hover:text-white"
              aria-label="Ganti tema gelap/terang"
              title={isDark ? "Mode Terang" : "Mode Gelap"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/docs/instalasi-laragon"
              className="inline-flex h-9 items-center gap-2 bg-zinc-950 px-4 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Mulai Belajar</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="h-full w-72 border-r border-zinc-200 bg-white p-5 dark:border-[#1e1e22] dark:bg-[#0a0a0b]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold">Materi</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1">
              {TRACKS.map((track) => (
                <Link
                  key={track.id}
                  href={`/docs/${track.firstSlug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between border border-zinc-200 px-3 py-2.5 text-sm text-zinc-800 hover:border-[#FF2D20] dark:border-[#222227] dark:text-zinc-200"
                >
                  <span>{track.name}</span>
                  <ChevronRight className="h-4 w-4 text-zinc-500" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* SINGLE 100VH SECTION: 4-COLUMN STAGGERED EDITORIAL SHOWCASE      */}
      {/* ================================================================ */}
      <main className="flex flex-1 flex-col overflow-y-auto lg:overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pt-6 lg:px-10 lg:pt-8">
          <section
            aria-label="Daftar Materi"
            className="grid flex-1 grid-cols-1 border-x border-t border-zinc-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1e1e22]"
          >
            {SHOWCASE_ORDER.map((item, idx) => {
              const track = TRACKS.find((t) => t.id === item.id)!;
              const isLast = idx === SHOWCASE_ORDER.length - 1;

              return (
                <Link
                  key={track.id}
                  href={`/docs/${track.firstSlug}`}
                  className={`group flex flex-col border-b border-zinc-200 bg-white transition-colors hover:bg-zinc-50/80 lg:border-b-0 dark:border-[#1e1e22] dark:bg-[#0a0a0b] dark:hover:bg-[#101013] ${
                    !isLast ? "lg:border-r lg:border-zinc-200 dark:lg:border-[#1e1e22]" : ""
                  } ${
                    idx % 2 === 0
                      ? "sm:border-r sm:border-zinc-200 dark:sm:border-[#1e1e22]"
                      : ""
                  }`}
                >
                  {/* Staggered Artwork Container */}
                  <div className={`w-full shrink-0 ${item.heightClass}`}>
                    <TrackArtwork track={track.id} />
                  </div>

                  {/* Ultra-simple Editorial Text Below Artwork */}
                  <div className="flex flex-1 flex-col justify-start px-6 py-6 lg:px-7 lg:py-7">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h2 className="text-[16px] font-semibold tracking-tight text-zinc-950 transition group-hover:text-[#FF2D20] dark:text-zinc-100">
                          {track.name}
                        </h2>
                        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2D20] dark:text-zinc-500" />
                      </div>
                      {track.comingSoon && (
                        <span className="border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:border-[#2a2a30] dark:text-zinc-400">
                          Soon
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-[14px] leading-6 text-zinc-500 dark:text-zinc-400">
                      {item.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </section>
        </div>
      </main>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
