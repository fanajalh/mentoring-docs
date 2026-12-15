"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Info,
  Lightbulb,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { ContentBlock, DocPage } from "@/types/docs";
import {
  docToMarkdown,
  getAdjacentDocs,
  getCategoriesByTrack,
  NAV_CATEGORIES,
} from "@/data/docs";
import { getTrackById, TRACKS } from "@/data/tracks";
import { TrackIcon } from "./BrandIcons";
import { CodeBlock } from "./CodeBlock";
import { RichText } from "./RichText";
import { MvcDiagram } from "./MvcDiagram";
import { ChecklistWidget } from "./ChecklistWidget";
import { SearchModal } from "./SearchModal";

interface DocsShellProps {
  doc: DocPage;
}

const VERSIONS = [
  { id: "13.x", label: "13.x", php: "PHP 8.3+" },
  { id: "12.x", label: "12.x", php: "PHP 8.2+" },
  { id: "11.x", label: "11.x", php: "PHP 8.2+" },
  { id: "10.x", label: "10.x", php: "PHP 8.1+" },
];

export function DocsShell({ doc }: DocsShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [copiedMd, setCopiedMd] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(VERSIONS[0]);
  const [versionDropdownOpen, setVersionDropdownOpen] = useState(false);

  const currentTrack = getTrackById(doc.track);
  const trackCategories = useMemo(
    () => getCategoriesByTrack(doc.track),
    [doc.track]
  );

  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    NAV_CATEGORIES.forEach((cat) => {
      initial[cat.id] = Boolean(cat.defaultOpen);
    });
    return initial;
  });

  const headings = useMemo(
    () =>
      doc.blocks.filter(
        (b): b is Extract<ContentBlock, { type: "heading" }> => b.type === "heading"
      ),
    [doc.blocks]
  );

  const [activeHeading, setActiveHeading] = useState<string>(headings[0]?.id ?? "");

  // Sync theme state on mount
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Reset active heading on route change
  useEffect(() => {
    setActiveHeading(headings[0]?.id ?? "");
    setMobileMenuOpen(false);
  }, [doc.slug, headings]);

  // Ctrl+K / Cmd+K shortcut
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

  // Scroll-spy for right TOC
  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const offset = 150;
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = h.id;
          }
        }
      }
      setActiveHeading(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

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

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(docToMarkdown(doc));
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const { prev, next } = getAdjacentDocs(doc.slug);

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Search button matching screenshot */}
      <div className="pb-5">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            setSearchOpen(true);
          }}
          className="flex w-full items-center justify-between border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 dark:border-[#232327] dark:bg-[#111113] dark:text-zinc-400 dark:hover:border-[#32323a] dark:hover:text-zinc-200"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </span>
          <kbd className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
            Ctrl K
          </kbd>
        </button>
      </div>

      <div className="mb-5 h-px w-full bg-zinc-200 dark:bg-[#1e1e22]" />

      {/* Accordion Navigation for Active Track */}
      <nav aria-label="Navigasi Materi" className="space-y-3 pb-10">
        {trackCategories.map((category) => {
          const isOpen = openCategories[category.id];
          return (
            <div key={category.id}>
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="flex w-full items-center justify-between py-1 text-left text-[13px] font-semibold text-zinc-800 transition hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
              >
                <span>{category.title}</span>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
                )}
              </button>

              {isOpen && (
                <ul className="mt-2 border-l border-zinc-200 dark:border-[#1e1e22]">
                  {category.items.map((item) => {
                    const isActive = item.slug === doc.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/docs/${item.slug}`}
                          className={`-ml-px block border-l-2 py-1.5 pl-3.5 pr-1 text-[13px] leading-5 transition ${
                            isActive
                              ? "border-[#FF2D20] font-medium text-[#FF2D20]"
                              : "border-transparent text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0a0a0b] dark:text-zinc-100">
      {/* ================================================================ */}
      {/* TOP NAVIGATION BAR (Matches Laravel Docs dark topbar)            */}
      {/* ================================================================ */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-[#1e1e22] dark:bg-[#0a0a0b]/95">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-7">
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label="Buka menu materi"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Dynamic Track Logo -> back to Landing Page */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-zinc-900 transition hover:text-[#FF2D20] dark:text-white dark:hover:text-[#FF2D20]"
              aria-label="Kembali ke Beranda Portal Materi"
            >
              <TrackIcon track={doc.track} size={25} className="shrink-0" />
              <span className="text-sm font-semibold tracking-tight sm:hidden">
                {currentTrack.name}
              </span>
            </Link>

            {/* Primary Multi-Track Nav Links */}
            <nav className="hidden items-center gap-6 text-[13px] md:flex">
              <Link
                href="/"
                className="text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                Beranda
              </Link>
              {TRACKS.map((track) => {
                const isActiveTrack = track.id === doc.track;
                return (
                  <Link
                    key={track.id}
                    href={`/docs/${track.firstSlug}`}
                    className={`transition ${
                      isActiveTrack
                        ? "font-semibold text-zinc-950 dark:text-white"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    }`}
                  >
                    {track.shortName}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Controls (Theme Toggle + High-Contrast CTA) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-[#1a1a1f] dark:hover:text-white"
              aria-label="Ganti tema gelap/terang"
              title={isDark ? "Ubah ke Mode Terang" : "Ubah ke Mode Gelap"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/docs/absen-daftar-login"
              className="inline-flex items-center gap-1.5 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Web Absen</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SUB-HEADER BAR (Track Context + Version Selector)                */}
        {/* ================================================================ */}
        <div className="border-t border-zinc-200 dark:border-[#1a1a1e]">
          <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-4 lg:px-6">
            <div className="flex items-center gap-3.5 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-200">
                <TrackIcon
                  track={currentTrack.id}
                  size={14}
                  className="text-[#FF2D20]"
                />
                <span>
                  {currentTrack.id === "laravel"
                    ? selectedVersion.php
                    : currentTrack.stackLabel}
                </span>
              </span>

              <span className="h-3.5 w-px bg-zinc-300 dark:bg-[#27272e]" />

              {currentTrack.id === "laravel" ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setVersionDropdownOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    <span>Laravel {selectedVersion.label}</span>
                    <ChevronDown className="h-3 w-3 text-zinc-500" />
                  </button>

                  {versionDropdownOpen && (
                    <div className="absolute left-0 top-7 z-50 w-40 border border-zinc-200 bg-white py-1 shadow-lg dark:border-[#27272e] dark:bg-[#141417]">
                      {VERSIONS.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            setSelectedVersion(v);
                            setVersionDropdownOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition hover:bg-zinc-100 dark:hover:bg-[#1f1f24] ${
                            selectedVersion.id === v.id
                              ? "font-medium text-[#FF2D20]"
                              : "text-zinc-700 dark:text-zinc-300"
                          }`}
                        >
                          <span className="font-mono">Laravel {v.label}</span>
                          <span className="text-[10px] text-zinc-500">{v.php}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                  {currentTrack.versionLabel}
                </span>
              )}
            </div>

            <div className="hidden items-center gap-3 text-[11px] text-zinc-500 sm:flex">
              <span>{currentTrack.tagline}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* MOBILE SIDEBAR DRAWER                                            */}
      {/* ================================================================ */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="docs-scroll h-full w-72 overflow-y-auto border-r border-zinc-200 bg-white p-5 dark:border-[#1e1e22] dark:bg-[#0a0a0b]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                Daftar Materi PKL
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* COMING SOON VIEW (WordPress & Figma) OR 3-COLUMN DOCS SHELL      */}
      {/* ================================================================ */}
      {currentTrack.comingSoon ? (
        <main className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-[1440px] items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg border border-zinc-200 bg-white p-8 sm:p-12 dark:border-[#232327] dark:bg-[#111113]">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-[#2a2a30] dark:bg-[#0a0a0b] dark:text-white">
                <TrackIcon track={currentTrack.id} size={26} />
              </div>
              <span className="border border-[#FF2D20]/40 bg-[#FF2D20]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FF2D20]">
                Coming Soon
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              Materi {currentTrack.name} Segera Hadir
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {doc.summary} Sementara menunggu, Anda dapat langsung mempelajari
              materi <strong>Laravel</strong> atau studi kasus{" "}
              <strong>Web Absen</strong> yang sudah tersedia.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/instalasi-laragon"
                className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>Buka Materi Laravel</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/docs/absen-daftar-login"
                className="inline-flex items-center gap-2 border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-800 transition hover:border-zinc-900 dark:border-[#2c2c34] dark:text-zinc-200 dark:hover:border-zinc-500"
              >
                <span>Buka Web Absen</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-xs text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Beranda</span>
              </Link>
            </div>
          </div>
        </main>
      ) : (
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[264px_minmax(0,1fr)_248px]">
        {/* LEFT SIDEBAR (Sticky, aligned top & left with header) */}
        <aside className="docs-scroll sticky top-24 hidden h-[calc(100vh-6rem)] overflow-y-auto border-r border-zinc-200 px-6 pt-9 lg:block dark:border-[#1e1e22]">
          {renderSidebarContent()}
        </aside>

        {/* CENTER CONTENT COLUMN (Laravel docs comfortable reading measure) */}
        <main className="min-w-0 px-6 pb-28 pt-9 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-[680px]">
            {/* Section Breadcrumb */}
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-[#FF2D20]">
              <span>{doc.section}</span>
            </div>

            {/* Page Title */}
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-[32px] sm:leading-[1.2] dark:text-white">
              {doc.title}
            </h1>

            {/* Page Summary */}
            <p className="mt-4 text-[15.5px] leading-[1.8] text-zinc-600 dark:text-zinc-400">
              {doc.summary}
            </p>

            <div className="my-8 h-px w-full bg-zinc-200 dark:bg-[#1e1e22]" />

            {/* Content Blocks */}
            <article className="space-y-5">
              {doc.blocks.map((block, index) => {
                switch (block.type) {
                  case "heading":
                    return block.level === 2 ? (
                      <h2
                        key={index}
                        id={block.id}
                        className={`doc-heading text-[21px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 ${
                          index === 0 ? "pt-1" : "pt-9"
                        }`}
                      >
                        <a
                          href={`#${block.id}`}
                          className="group inline-flex items-center gap-2"
                        >
                          <span>{block.text}</span>
                          <span className="text-zinc-400 opacity-0 transition group-hover:opacity-100 dark:text-zinc-600">
                            #
                          </span>
                        </a>
                      </h2>
                    ) : (
                      <h3
                        key={index}
                        id={block.id}
                        className="doc-heading pt-5 text-[16px] font-semibold text-zinc-900 dark:text-zinc-100"
                      >
                        {block.text}
                      </h3>
                    );

                  case "paragraph":
                    return (
                      <p
                        key={index}
                        className="text-[15px] leading-[1.85] text-zinc-700 dark:text-[#b4b4bc]"
                      >
                        <RichText text={block.text} />
                      </p>
                    );

                  case "code":
                    return (
                      <CodeBlock
                        key={index}
                        code={block.code}
                        language={block.language}
                        filename={block.filename}
                        versionedCode={block.versionedCode}
                        versions={VERSIONS}
                        selectedVersion={selectedVersion.id}
                        onVersionChange={(id) => {
                          const found = VERSIONS.find((v) => v.id === id);
                          if (found) setSelectedVersion(found);
                        }}
                      />
                    );

                  case "callout": {
                    const styles = {
                      tip: {
                        border: "border-emerald-500/30 bg-emerald-500/[0.06]",
                        icon: <Lightbulb className="h-4 w-4 text-emerald-400" />,
                        title: "text-emerald-700 dark:text-emerald-300",
                      },
                      note: {
                        border: "border-sky-500/30 bg-sky-500/[0.06]",
                        icon: <Info className="h-4 w-4 text-sky-400" />,
                        title: "text-sky-700 dark:text-sky-300",
                      },
                      warning: {
                        border: "border-amber-500/30 bg-amber-500/[0.07]",
                        icon: <AlertTriangle className="h-4 w-4 text-amber-400" />,
                        title: "text-amber-700 dark:text-amber-300",
                      },
                    }[block.variant];

                    return (
                      <div
                        key={index}
                        className={`my-5 flex gap-3 border p-4 ${styles.border}`}
                      >
                        <div className="mt-0.5 shrink-0">{styles.icon}</div>
                        <div className="text-sm leading-relaxed">
                          <div className={`font-semibold ${styles.title}`}>
                            {block.title}
                          </div>
                          <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                            <RichText text={block.text} />
                          </p>
                        </div>
                      </div>
                    );
                  }

                  case "list": {
                    const ListTag = block.ordered ? "ol" : "ul";
                    return (
                      <ListTag
                        key={index}
                        className={`space-y-3 pl-5 text-[15px] leading-[1.8] text-zinc-700 dark:text-[#b4b4bc] ${
                          block.ordered ? "list-decimal" : "list-disc"
                        } marker:text-zinc-500`}
                      >
                        {block.items.map((item, idx) => (
                          <li key={idx} className="pl-1.5">
                            <RichText text={item} />
                          </li>
                        ))}
                      </ListTag>
                    );
                  }

                  case "table":
                    return (
                      <div
                        key={index}
                        className="my-5 overflow-x-auto border border-zinc-200 dark:border-[#232327]"
                      >
                        <table className="w-full border-collapse text-left text-sm">
                          <thead>
                            <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-[#232327] dark:bg-[#131316]">
                              {block.headers.map((header, idx) => (
                                <th
                                  key={idx}
                                  className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-200 dark:divide-[#1e1e22]">
                            {block.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-zinc-50/70 dark:hover:bg-white/[0.02]"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="px-4 py-3 text-[13.5px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                                  >
                                    <RichText text={cell} />
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );

                  case "mvc-diagram":
                    return <MvcDiagram key={index} />;

                  case "checklist":
                    return (
                      <ChecklistWidget
                        key={index}
                        storageKey={block.storageKey}
                        title={block.title}
                        description={block.description}
                        items={block.items}
                      />
                    );

                  case "links":
                    if (block.items.length === 1) {
                      const link = block.items[0];
                      return (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group my-4 flex flex-col justify-between gap-4 border border-zinc-200 bg-zinc-50/70 px-5 py-4 transition hover:border-[#FF2D20]/60 sm:flex-row sm:items-center dark:border-[#232327] dark:bg-[#111113] dark:hover:border-[#FF2D20]/70"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-zinc-900 transition group-hover:text-[#FF2D20] dark:text-zinc-100">
                                {link.title}
                              </span>
                              {link.tag && (
                                <span className="border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-[#2a2a30] dark:bg-[#18181c] dark:text-zinc-400">
                                  {link.tag}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                              {link.description}
                            </p>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1.5 border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 transition group-hover:border-[#FF2D20] group-hover:bg-[#FF2D20] group-hover:text-white dark:border-[#2c2c34] dark:bg-[#18181c] dark:text-zinc-100">
                            <span>Buka Web</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </span>
                        </a>
                      );
                    }

                    return (
                      <div key={index} className="my-4 grid gap-3 sm:grid-cols-2">
                        {block.items.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col justify-between border border-zinc-200 bg-zinc-50/70 p-4 transition hover:border-[#FF2D20]/50 dark:border-[#232327] dark:bg-[#111113] dark:hover:border-[#FF2D20]/60"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-sm font-semibold text-zinc-900 group-hover:text-[#FF2D20] dark:text-zinc-100">
                                  {link.title}
                                </span>
                                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 transition group-hover:text-[#FF2D20]" />
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {link.description}
                              </p>
                            </div>
                            {link.tag && (
                              <div className="mt-3">
                                <span className="border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-[#2a2a30] dark:bg-[#18181c] dark:text-zinc-400">
                                  {link.tag}
                                </span>
                              </div>
                            )}
                          </a>
                        ))}
                      </div>
                    );

                  case "downloads":
                    return (
                      <div
                        key={index}
                        className="my-5 grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 dark:border-[#232327] dark:bg-[#232327]"
                      >
                        {block.items.map((dl) => (
                          <div
                            key={dl.url}
                            className="flex flex-col justify-between gap-4 bg-white p-4 sm:flex-row sm:items-center dark:bg-[#111113]"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                                  {dl.title}
                                </span>
                                <span className="border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-[#2a2a30] dark:bg-[#18181c] dark:text-zinc-400">
                                  {dl.version}
                                </span>
                                <span className="font-mono text-[11px] text-zinc-500">
                                  {dl.size}
                                </span>
                              </div>
                              <div className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                {dl.filename} · {dl.source}
                              </div>
                              <p className="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                                {dl.note}
                              </p>
                            </div>

                            <a
                              href={dl.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center justify-center gap-2 bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition hover:bg-[#FF2D20] dark:bg-white dark:text-zinc-950 dark:hover:bg-[#FF2D20] dark:hover:text-white"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Download</span>
                            </a>
                          </div>
                        ))}
                      </div>
                    );

                  case "credits":
                    return (
                      <div
                        key={index}
                        className="mt-10 border border-zinc-200 bg-zinc-50 p-5 dark:border-[#232327] dark:bg-[#111113]"
                      >
                        <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                          <span className="h-1.5 w-1.5 bg-[#FF2D20]" />
                          <span>{block.label}</span>
                        </div>
                        <div className="grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-2 dark:border-[#232327] dark:bg-[#232327]">
                          {block.authors.map((author) => (
                            <div
                              key={author.name}
                              className="bg-white px-4 py-3.5 dark:bg-[#0a0a0b]"
                            >
                              <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                                {author.name}
                              </div>
                              {author.role && (
                                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                                  {author.role}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );

                  case "image":
                    return (
                      <figure
                        key={index}
                        className="my-6 overflow-hidden border border-zinc-200 bg-zinc-50 dark:border-[#232327] dark:bg-[#111113]"
                      >
                        <img
                          src={block.src}
                          alt={block.alt}
                          className="block h-auto w-full"
                        />
                        {block.caption && (
                          <figcaption className="border-t border-zinc-200 px-4 py-2.5 font-mono text-[11px] text-zinc-500 dark:border-[#1f1f24] dark:text-zinc-400">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );

                  default:
                    return null;
                }
              })}
            </article>

            {/* Previous / Next Navigation Cards */}
            <div className="mt-14 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-[#1e1e22]">
              {prev ? (
                <Link
                  href={`/docs/${prev.slug}`}
                  className="group flex flex-col border border-zinc-200 p-4 transition hover:border-zinc-300 dark:border-[#222227] dark:hover:border-[#32323a]"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                    <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
                    Sebelumnya
                  </span>
                  <span className="mt-1 text-sm font-semibold text-zinc-900 group-hover:text-[#FF2D20] dark:text-zinc-100">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/docs/${next.slug}`}
                  className="group flex flex-col items-end border border-zinc-200 p-4 text-right transition hover:border-zinc-300 dark:border-[#222227] dark:hover:border-[#32323a]"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                    Berikutnya
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 text-sm font-semibold text-zinc-900 group-hover:text-[#FF2D20] dark:text-zinc-100">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR — ON THIS PAGE TOC (Matches laravel.com/php/docs/routing) */}
        <aside className="docs-scroll sticky top-24 hidden h-[calc(100vh-6rem)] overflow-y-auto px-6 pt-9 xl:block">
          {/* Copy as markdown button */}
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="mb-8 inline-flex items-center gap-2 text-[13px] text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            {copiedMd ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied as markdown</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy as markdown</span>
              </>
            )}
          </button>

          {headings.length > 0 && (
            <div>
              <div className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                ON THIS PAGE
              </div>

              <ul className="border-l border-zinc-200 dark:border-[#222227]">
                {headings.map((h) => {
                  const isActive = activeHeading === h.id;
                  return (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`-ml-px block border-l-2 py-2 text-[13px] leading-snug transition ${
                          h.level === 3 ? "pl-5" : "pl-4"
                        } ${
                          isActive
                            ? "border-[#FF2D20] font-medium text-zinc-950 dark:text-white"
                            : "border-transparent text-zinc-500 hover:border-zinc-400 hover:text-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200"
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
      )}

      {/* Ctrl+K Search Palette */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
