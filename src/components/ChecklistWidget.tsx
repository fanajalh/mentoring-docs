"use client";

import React, { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

interface ChecklistItem {
  id: string;
  label: string;
  badge?: string;
}

interface ChecklistWidgetProps {
  storageKey: string;
  title: string;
  description?: string;
  items: ChecklistItem[];
}

export function ChecklistWidget({
  storageKey,
  title,
  description,
  items,
}: ChecklistWidgetProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // Ignore storage error
    }
    setHydrated(true);
  }, [storageKey]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const reset = () => {
    setChecked({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage error
    }
  };

  const completedCount = items.filter((item) => checked[item.id]).length;
  const percent = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="my-6 border border-zinc-200 bg-zinc-50 p-5 dark:border-[#232327] dark:bg-[#111113]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h4>
          {description && (
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {hydrated ? `${completedCount}/${items.length} (${percent}%)` : `0/${items.length}`}
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 border border-zinc-300 px-2 py-1 text-[11px] text-zinc-600 transition hover:bg-zinc-200 dark:border-[#2c2c32] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden bg-zinc-200 dark:bg-[#1f1f24]">
        <div
          className="h-full bg-[#FF2D20] transition-all duration-300"
          style={{ width: `${hydrated ? percent : 0}%` }}
        />
      </div>

      <ul className="mt-4 space-y-2">
        {items.map((item) => {
          const isDone = Boolean(hydrated && checked[item.id]);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className={`flex w-full items-start gap-3 border px-3 py-2.5 text-left transition ${
                  isDone
                    ? "border-[#FF2D20]/30 bg-[#FF2D20]/[0.05] dark:border-[#FF2D20]/30 dark:bg-[#FF2D20]/[0.07]"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-[#222227] dark:bg-[#0a0a0b] dark:hover:border-[#32323a]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition ${
                    isDone
                      ? "border-[#FF2D20] bg-[#FF2D20] text-white"
                      : "border-zinc-400 dark:border-zinc-600"
                  }`}
                >
                  {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <span
                  className={`flex-1 text-sm leading-relaxed ${
                    isDone
                      ? "text-zinc-500 line-through dark:text-zinc-400"
                      : "text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {item.label}
                </span>
                {item.badge && (
                  <span className="shrink-0 border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-[#2a2a30] dark:bg-[#17171b] dark:text-zinc-400">
                    {item.badge}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
