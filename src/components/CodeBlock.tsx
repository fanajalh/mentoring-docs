"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { CodeLanguage } from "@/types/docs";

export interface VersionOption {
  id: string;
  label: string;
  php: string;
}

interface CodeBlockProps {
  code: string;
  language: CodeLanguage;
  filename?: string;
  versionedCode?: Record<string, string>;
  versions?: VersionOption[];
  selectedVersion?: string;
  onVersionChange?: (versionId: string) => void;
}

interface Token {
  text: string;
  className?: string;
}

function tokenizeLine(line: string, lang: CodeLanguage): Token[] {
  if (lang === "text") {
    const commentIdx = line.indexOf("#");
    if (commentIdx !== -1) {
      return [
        { text: line.slice(0, commentIdx), className: "text-zinc-300" },
        { text: line.slice(commentIdx), className: "text-zinc-500" },
      ];
    }
    return [{ text: line, className: "text-zinc-300" }];
  }

  if (lang === "env") {
    if (line.trim().startsWith("#")) {
      return [{ text: line, className: "text-zinc-500 italic" }];
    }
    const eq = line.indexOf("=");
    if (eq !== -1) {
      return [
        { text: line.slice(0, eq), className: "text-amber-300/90" },
        { text: "=", className: "text-zinc-500" },
        { text: line.slice(eq + 1), className: "text-emerald-400" },
      ];
    }
    return [{ text: line, className: "text-zinc-300" }];
  }

  if (lang === "bash") {
    if (line.trim().startsWith("#")) {
      return [{ text: line, className: "text-zinc-500 italic" }];
    }
    const tokens: Token[] = [];
    const regex = /('[^']*'|"[^"]*"|--?[a-zA-Z0-9-]+|\b(?:php|artisan|composer|cd|npm|npx|git)\b)/g;
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > last) {
        tokens.push({ text: line.slice(last, match.index), className: "text-zinc-200" });
      }
      const val = match[0];
      if (val.startsWith("'") || val.startsWith('"')) {
        tokens.push({ text: val, className: "text-emerald-400" });
      } else if (val.startsWith("-")) {
        tokens.push({ text: val, className: "text-sky-400" });
      } else {
        tokens.push({ text: val, className: "text-amber-300" });
      }
      last = regex.lastIndex;
    }
    if (last < line.length) {
      tokens.push({ text: line.slice(last), className: "text-zinc-200" });
    }
    return tokens;
  }

  // PHP & Blade highlighter matching the Laravel dark docs palette
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("#") || trimmed.startsWith("{{--")) {
    return [{ text: line, className: "text-zinc-500 italic" }];
  }

  const tokens: Token[] = [];
  const regex =
    /(\{\{--.*?--\}\}|\/\/.*$|'[^']*'|"[^"]*"|@[a-zA-Z]+|\{\{|\}\}|\$[a-zA-Z_][a-zA-Z0-9_]*|::[a-zA-Z_][a-zA-Z0-9_]*|->[a-zA-Z_][a-zA-Z0-9_]*|\b(?:Route|Schema|Blueprint|Produk|ProdukController|Buku|BukuController|Controller|Model|Request|HasFactory)\b|\b(?:public|protected|private|function|return|class|extends|use|namespace|new|void|string|int|foreach|endforeach|if|endif|echo)\b|<\/?[a-zA-Z0-9-]+|\?>|<\?php)/g;

  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > last) {
      tokens.push({ text: line.slice(last, match.index), className: "text-zinc-300" });
    }
    const val = match[0];

    if (val.startsWith("//") || val.startsWith("{{--")) {
      tokens.push({ text: val, className: "text-zinc-500 italic" });
    } else if (val.startsWith("'") || val.startsWith('"')) {
      tokens.push({ text: val, className: "text-emerald-400/95" });
    } else if (val.startsWith("@")) {
      tokens.push({ text: val, className: "text-rose-400" });
    } else if (val === "{{" || val === "}}" || val === "<?php" || val === "?>") {
      tokens.push({ text: val, className: "text-rose-400/90" });
    } else if (val.startsWith("$")) {
      tokens.push({ text: val, className: "text-zinc-100" });
    } else if (val.startsWith("::") || val.startsWith("->")) {
      tokens.push({ text: val.slice(0, 2), className: "text-zinc-500" });
      tokens.push({ text: val.slice(2), className: "text-indigo-400" });
    } else if (/^[A-Z]/.test(val)) {
      tokens.push({ text: val, className: "text-amber-300/95" });
    } else if (val.startsWith("<")) {
      tokens.push({ text: val, className: "text-sky-400" });
    } else {
      tokens.push({ text: val, className: "text-rose-400" });
    }

    last = regex.lastIndex;
  }

  if (last < line.length) {
    tokens.push({ text: line.slice(last), className: "text-zinc-300" });
  }

  return tokens;
}

export function CodeBlock({
  code,
  language,
  filename,
  versionedCode,
  versions,
  selectedVersion,
  onVersionChange,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeCode =
    versionedCode && selectedVersion && versionedCode[selectedVersion]
      ? versionedCode[selectedVersion]
      : code;

  const activeVersionObj = versions?.find((v) => v.id === selectedVersion);
  const hasVersionPicker = Boolean(versionedCode && versions && onVersionChange);
  const showHeaderBar = Boolean(filename || hasVersionPicker);

  const lines = activeCode.replace(/\n$/, "").split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="group relative my-6 border border-zinc-200 bg-[#0f0f11] dark:border-[#222226]">
      {showHeaderBar && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1d1d22] bg-[#131316] px-5 py-2">
          <div className="flex items-center gap-3">
            {filename && (
              <span className="font-mono text-[12px] text-zinc-400">
                {filename}
              </span>
            )}

            {hasVersionPicker && versions && onVersionChange && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 border border-[#2a2a32] bg-[#19191e] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition hover:border-[#FF2D20]/60 hover:text-white"
                >
                  <span>Laravel {activeVersionObj?.label ?? selectedVersion}</span>
                  {activeVersionObj?.php && (
                    <span className="text-[10px] text-zinc-500">
                      ({activeVersionObj.php})
                    </span>
                  )}
                  <ChevronDown className="h-3 w-3 text-zinc-400" />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-0 top-8 z-30 w-44 border border-[#2a2a32] bg-[#141417] py-1 shadow-xl">
                    {versions.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          onVersionChange(v.id);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition hover:bg-[#1f1f25] ${
                          v.id === selectedVersion
                            ? "font-medium text-[#FF2D20]"
                            : "text-zinc-300"
                        }`}
                      >
                        <span className="font-mono">Laravel {v.label}</span>
                        <span className="text-[10px] text-zinc-500">{v.php}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-7 items-center gap-1.5 border border-transparent px-2 text-xs text-zinc-400 transition hover:border-[#2a2a30] hover:bg-[#1a1a1f] hover:text-zinc-100"
            aria-label="Salin kode"
            title="Salin kode"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Disalin</span>
              </>
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      )}

      {!showHeaderBar && (
        <button
          type="button"
          onClick={handleCopy}
          className="absolute right-3.5 top-3.5 z-10 inline-flex h-8 w-8 items-center justify-center border border-[#26262c] bg-[#16161a] text-zinc-400 transition hover:border-[#36363f] hover:text-zinc-100"
          aria-label="Salin kode"
          title="Salin kode"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      )}

      <div className="docs-scroll overflow-x-auto py-5">
        <pre className="font-mono text-[13.5px] leading-7">
          <code>
            {lines.map((line, i) => (
              <div
                key={i}
                className="flex px-5 hover:bg-white/[0.02]"
              >
                <span
                  aria-hidden="true"
                  className="mr-6 inline-block w-6 shrink-0 select-none text-right text-xs leading-7 text-zinc-600"
                >
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {line.length === 0
                    ? " "
                    : tokenizeLine(line, language).map((token, tIdx) => (
                        <span key={tIdx} className={token.className}>
                          {token.text}
                        </span>
                      ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
