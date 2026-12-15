import React from "react";

/**
 * Architectural SVG Analogi Perpustakaan untuk Konsep MVC Laravel.
 * Zero rounded corners, crisp 1px lines, mendukung Dark & Light mode.
 */
export function MvcDiagram() {
  return (
    <div className="my-6 border border-zinc-200 bg-zinc-50 p-4 sm:p-6 dark:border-[#232327] dark:bg-[#111113]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          Diagram Analogi MVC · Perpustakaan &amp; Laravel
        </span>
        <span className="border border-[#FF2D20]/30 bg-[#FF2D20]/10 px-2 py-0.5 font-mono text-[11px] text-[#FF2D20]">
          Alur Step 1 → 5
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 820 390"
          className="h-auto w-full min-w-[680px] select-none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Diagram SVG Analogi Perpustakaan untuk MVC Laravel: Browser, Route, Controller, Model, Database, dan Blade View"
        >
          <defs>
            {/* Subtle background grid */}
            <pattern
              id="mvc-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>

            {/* Arrow markers */}
            <marker
              id="arrow-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#FF2D20" />
            </marker>
            <marker
              id="arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#F59E0B" />
            </marker>
            <marker
              id="arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#10B981" />
            </marker>
            <marker
              id="arrow-sky"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#38BDF8" />
            </marker>
          </defs>

          {/* Architectural Grid Canvas */}
          <rect
            x="0"
            y="0"
            width="820"
            height="390"
            fill="url(#mvc-grid)"
            className="text-zinc-900 dark:text-white"
          />

          {/* ============================================================== */}
          {/* ORTHOGONAL CONNECTORS (Steps 1 -> 6)                           */}
          {/* ============================================================== */}

          {/* 1. Browser -> Route */}
          <line
            x1="196"
            y1="82"
            x2="288"
            y2="82"
            stroke="#FF2D20"
            strokeWidth="1.75"
            markerEnd="url(#arrow-red)"
          />
          <rect x="225" y="61" width="38" height="16" fill="#FF2D20" />
          <text
            x="244"
            y="72"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontFamily="var(--font-jetbrains), monospace"
            fontWeight="600"
          >
            1. URL
          </text>

          {/* 2. Route -> Controller */}
          <line
            x1="478"
            y1="82"
            x2="570"
            y2="82"
            stroke="#F59E0B"
            strokeWidth="1.75"
            markerEnd="url(#arrow-amber)"
          />
          <rect x="502" y="61" width="48" height="16" fill="#F59E0B" />
          <text
            x="526"
            y="72"
            textAnchor="middle"
            fill="#09090B"
            fontSize="10"
            fontFamily="var(--font-jetbrains), monospace"
            fontWeight="600"
          >
            2. Arah
          </text>

          {/* 3. Controller <-> Model (Down & Up) */}
          <line
            x1="658"
            y1="142"
            x2="658"
            y2="228"
            stroke="#10B981"
            strokeWidth="1.75"
            markerEnd="url(#arrow-emerald)"
          />
          <line
            x1="692"
            y1="232"
            x2="692"
            y2="146"
            stroke="#10B981"
            strokeWidth="1.75"
            strokeDasharray="4 3"
            markerEnd="url(#arrow-emerald)"
          />
          <rect x="615" y="177" width="120" height="18" fill="#10B981" />
          <text
            x="675"
            y="189"
            textAnchor="middle"
            fill="#052E16"
            fontSize="10"
            fontFamily="var(--font-jetbrains), monospace"
            fontWeight="700"
          >
            3. Ambil Data Buku
          </text>

          {/* 4. Controller -> View (Blade) */}
          <path
            d="M 576 112 L 526 112 L 526 286 L 484 286"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.75"
            markerEnd="url(#arrow-sky)"
          />
          <rect x="494" y="182" width="64" height="18" fill="#38BDF8" />
          <text
            x="526"
            y="194"
            textAnchor="middle"
            fill="#082F49"
            fontSize="10"
            fontFamily="var(--font-jetbrains), monospace"
            fontWeight="700"
          >
            4. $bukus
          </text>

          {/* 5. View (Blade) -> Browser (Return HTML) */}
          <path
            d="M 294 286 L 110 286 L 110 148"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.75"
            strokeDasharray="4 3"
            markerEnd="url(#arrow-sky)"
          />
          <rect x="148" y="277" width="114" height="18" fill="#0EA5E9" />
          <text
            x="205"
            y="289"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontFamily="var(--font-jetbrains), monospace"
            fontWeight="600"
          >
            5. Tampil HTML
          </text>

          {/* ============================================================== */}
          {/* NODE 1: PENGUNJUNG / BROWSER                                   */}
          {/* ============================================================== */}
          <g transform="translate(24, 26)">
            <rect
              width="172"
              height="116"
              className="fill-white stroke-zinc-300 dark:fill-[#0a0a0b] dark:stroke-[#2c2c34]"
              strokeWidth="1.25"
            />
            <rect width="172" height="4" className="fill-zinc-400 dark:fill-zinc-500" />
            {/* Minimal browser / user icon */}
            <rect
              x="16"
              y="20"
              width="24"
              height="20"
              fill="none"
              className="stroke-zinc-700 dark:stroke-zinc-300"
              strokeWidth="1.5"
            />
            <line
              x1="16"
              y1="26"
              x2="40"
              y2="26"
              className="stroke-zinc-700 dark:stroke-zinc-300"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="29"
              className="fill-zinc-500 dark:fill-zinc-400"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              PENGUNJUNG
            </text>
            <text
              x="48"
              y="44"
              className="fill-zinc-950 dark:fill-white"
              fontSize="14"
              fontWeight="700"
            >
              Browser
            </text>
            <line
              x1="16"
              y1="60"
              x2="156"
              y2="60"
              className="stroke-zinc-200 dark:stroke-[#1f1f24]"
            />
            <text
              x="16"
              y="79"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="11"
            >
              Minta halaman daftar
            </text>
            <text
              x="16"
              y="98"
              className="fill-zinc-900 dark:fill-zinc-200"
              fontSize="11"
              fontFamily="var(--font-jetbrains), monospace"
            >
              GET /buku
            </text>
          </g>

          {/* ============================================================== */}
          {/* NODE 2: PAPAN PETUNJUK / ROUTE                                 */}
          {/* ============================================================== */}
          <g transform="translate(294, 26)">
            <rect
              width="184"
              height="116"
              className="fill-white stroke-zinc-300 dark:fill-[#0a0a0b] dark:stroke-[#2c2c34]"
              strokeWidth="1.25"
            />
            <rect width="184" height="4" fill="#FF2D20" />
            {/* Signpost icon */}
            <path
              d="M 28 19 V 41 M 17 23 H 36 L 40 27 L 36 31 H 17 Z"
              fill="none"
              stroke="#FF2D20"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="29"
              fill="#FF2D20"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
              fontWeight="600"
            >
              PAPAN PETUNJUK
            </text>
            <text
              x="48"
              y="44"
              className="fill-zinc-950 dark:fill-white"
              fontSize="14"
              fontWeight="700"
            >
              Route
            </text>
            <line
              x1="16"
              y1="60"
              x2="168"
              y2="60"
              className="stroke-zinc-200 dark:stroke-[#1f1f24]"
            />
            <text
              x="16"
              y="79"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="11"
            >
              Cocokkan alamat URL
            </text>
            <text
              x="16"
              y="98"
              className="fill-zinc-900 dark:fill-zinc-200"
              fontSize="11"
              fontFamily="var(--font-jetbrains), monospace"
            >
              routes/web.php
            </text>
          </g>

          {/* ============================================================== */}
          {/* NODE 3: PUSTAKAWAN / CONTROLLER                                */}
          {/* ============================================================== */}
          <g transform="translate(576, 26)">
            <rect
              width="216"
              height="116"
              className="fill-white stroke-zinc-300 dark:fill-[#0a0a0b] dark:stroke-[#2c2c34]"
              strokeWidth="1.25"
            />
            <rect width="216" height="4" fill="#F59E0B" />
            {/* Librarian / Control gear-layers icon */}
            <path
              d="M 16 25 L 28 19 L 40 25 L 28 31 Z M 16 32 L 28 38 L 40 32"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="29"
              fill="#F59E0B"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
              fontWeight="600"
            >
              PUSTAKAWAN (C)
            </text>
            <text
              x="48"
              y="44"
              className="fill-zinc-950 dark:fill-white"
              fontSize="14"
              fontWeight="700"
            >
              Controller
            </text>
            <line
              x1="16"
              y1="60"
              x2="200"
              y2="60"
              className="stroke-zinc-200 dark:stroke-[#1f1f24]"
            />
            <text
              x="16"
              y="79"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="11"
            >
              Atur logika &amp; validasi form
            </text>
            <text
              x="16"
              y="98"
              className="fill-zinc-900 dark:fill-zinc-200"
              fontSize="11"
              fontFamily="var(--font-jetbrains), monospace"
            >
              BukuController.php
            </text>
          </g>

          {/* ============================================================== */}
          {/* NODE 4: RAK BUKU / MODEL + MYSQL                               */}
          {/* ============================================================== */}
          <g transform="translate(576, 234)">
            <rect
              width="216"
              height="128"
              className="fill-white stroke-zinc-300 dark:fill-[#0a0a0b] dark:stroke-[#2c2c34]"
              strokeWidth="1.25"
            />
            <rect width="216" height="4" fill="#10B981" />
            {/* Bookshelf / Database icon */}
            <rect
              x="16"
              y="20"
              width="24"
              height="22"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <line
              x1="16"
              y1="27"
              x2="40"
              y2="27"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <line
              x1="16"
              y1="35"
              x2="40"
              y2="35"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="29"
              fill="#10B981"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
              fontWeight="600"
            >
              RAK BUKU (M)
            </text>
            <text
              x="48"
              y="44"
              className="fill-zinc-950 dark:fill-white"
              fontSize="14"
              fontWeight="700"
            >
              Model + MySQL
            </text>
            <line
              x1="16"
              y1="60"
              x2="200"
              y2="60"
              className="stroke-zinc-200 dark:stroke-[#1f1f24]"
            />
            <text
              x="16"
              y="79"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="11"
            >
              Baca / simpan baris tabel
            </text>
            <text
              x="16"
              y="98"
              className="fill-zinc-900 dark:fill-zinc-200"
              fontSize="11"
              fontFamily="var(--font-jetbrains), monospace"
            >
              Buku.php → tabel bukus
            </text>
            <text
              x="16"
              y="115"
              fill="#10B981"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              Eloquent ORM
            </text>
          </g>

          {/* ============================================================== */}
          {/* NODE 5: MEJA BACA / VIEW (BLADE)                               */}
          {/* ============================================================== */}
          <g transform="translate(294, 234)">
            <rect
              width="184"
              height="128"
              className="fill-white stroke-zinc-300 dark:fill-[#0a0a0b] dark:stroke-[#2c2c34]"
              strokeWidth="1.25"
            />
            <rect width="184" height="4" fill="#38BDF8" />
            {/* Layout / reading table icon */}
            <rect
              x="16"
              y="20"
              width="24"
              height="20"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <line
              x1="24"
              y1="20"
              x2="24"
              y2="40"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="29"
              fill="#38BDF8"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
              fontWeight="600"
            >
              MEJA BACA (V)
            </text>
            <text
              x="48"
              y="44"
              className="fill-zinc-950 dark:fill-white"
              fontSize="14"
              fontWeight="700"
            >
              View (Blade)
            </text>
            <line
              x1="16"
              y1="60"
              x2="168"
              y2="60"
              className="stroke-zinc-200 dark:stroke-[#1f1f24]"
            />
            <text
              x="16"
              y="79"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="11"
            >
              Susun tabel &amp; form HTML
            </text>
            <text
              x="16"
              y="98"
              className="fill-zinc-900 dark:fill-zinc-200"
              fontSize="11"
              fontFamily="var(--font-jetbrains), monospace"
            >
              buku/index.blade.php
            </text>
            <text
              x="16"
              y="115"
              fill="#38BDF8"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              Bootstrap 5 CDN
            </text>
          </g>

          {/* Legend badge bottom-left */}
          <g transform="translate(24, 326)">
            <rect
              width="230"
              height="36"
              className="fill-white/90 stroke-zinc-200 dark:fill-[#0a0a0b] dark:stroke-[#1f1f24]"
              strokeWidth="1"
            />
            <rect x="12" y="14" width="8" height="8" fill="#10B981" />
            <text
              x="26"
              y="22"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              M: Data
            </text>
            <rect x="86" y="14" width="8" height="8" fill="#38BDF8" />
            <text
              x="100"
              y="22"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              V: Tampilan
            </text>
            <rect x="174" y="14" width="8" height="8" fill="#F59E0B" />
            <text
              x="188"
              y="22"
              className="fill-zinc-600 dark:fill-zinc-400"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              C: Alur
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
