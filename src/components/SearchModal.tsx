"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, FileText, Hash, Search, X } from "lucide-react";
import { DOC_PAGES } from "@/data/docs";
import { getTrackById } from "@/data/tracks";
import { TrackId } from "@/types/docs";

interface SearchResult {
  slug: string;
  track: TrackId;
  hash?: string;
  title: string;
  section: string;
  snippet: string;
  isHeading?: boolean;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return DOC_PAGES.slice(0, 10).map((page) => ({
        slug: page.slug,
        track: page.track,
        title: page.title,
        section: page.section,
        snippet: page.summary,
      }));
    }

    const found: SearchResult[] = [];

    for (const page of DOC_PAGES) {
      const trackName = getTrackById(page.track).name.toLowerCase();
      const titleMatch =
        page.title.toLowerCase().includes(q) ||
        page.section.toLowerCase().includes(q) ||
        page.summary.toLowerCase().includes(q) ||
        trackName.includes(q);

      if (titleMatch) {
        found.push({
          slug: page.slug,
          track: page.track,
          title: page.title,
          section: page.section,
          snippet: page.summary,
        });
      }

      for (const block of page.blocks) {
        if (block.type === "heading" && block.text.toLowerCase().includes(q)) {
          found.push({
            slug: page.slug,
            track: page.track,
            hash: block.id,
            title: block.text,
            section: `${page.section} / ${page.title}`,
            snippet: `Lompat ke bagian "${block.text}"`,
            isHeading: true,
          });
        } else if (
          block.type === "paragraph" &&
          block.text.toLowerCase().includes(q) &&
          !titleMatch
        ) {
          found.push({
            slug: page.slug,
            track: page.track,
            title: page.title,
            section: page.section,
            snippet: block.text.replace(/\*\*/g, "").slice(0, 120) + "…",
          });
          break;
        } else if (
          block.type === "code" &&
          block.code.toLowerCase().includes(q) &&
          !titleMatch
        ) {
          found.push({
            slug: page.slug,
            track: page.track,
            title: page.title,
            section: page.section,
            snippet: block.filename
              ? `Kode di ${block.filename}`
              : `Potongan kode (${block.language})`,
          });
          break;
        }
      }
    }

    return found.slice(0, 14);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigate = (item: SearchResult) => {
    const href = item.hash ? `/docs/${item.slug}#${item.hash}` : `/docs/${item.slug}`;
    router.push(href);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        navigate(results[activeIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIndex]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden border border-zinc-200 bg-white shadow-2xl dark:border-[#27272e] dark:bg-[#111113]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-[#222227]">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari materi Laravel, WordPress, Figma, atau Web Absen..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            aria-label="Tutup pencarian"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="docs-scroll max-h-[380px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              Tidak ada materi yang cocok untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={`${item.slug}-${item.hash ?? "page"}-${idx}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigate(item)}
                      className={`flex w-full items-start gap-3 px-3 py-2.5 text-left transition ${
                        isSelected
                          ? "bg-[#FF2D20]/10 text-zinc-900 dark:bg-[#FF2D20]/15 dark:text-white"
                          : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.04]"
                      }`}
                    >
                      {item.isHeading ? (
                        <Hash
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? "text-[#FF2D20]" : "text-zinc-500"
                          }`}
                        />
                      ) : (
                        <FileText
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? "text-[#FF2D20]" : "text-zinc-500"
                          }`}
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium">
                            {item.title}
                          </span>
                          <span className="shrink-0 border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-[#2a2a30] dark:bg-[#18181c] dark:text-zinc-400">
                            {getTrackById(item.track).shortName}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {item.snippet}
                        </p>
                      </div>
                      {isSelected && (
                        <CornerDownLeft className="mt-1 h-3.5 w-3.5 shrink-0 text-[#FF2D20]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2 text-[11px] text-zinc-500 dark:border-[#222227]">
          <span>↑↓ untuk pindah · Enter untuk buka</span>
          <span>ESC untuk tutup</span>
        </div>
      </div>
    </div>
  );
}
