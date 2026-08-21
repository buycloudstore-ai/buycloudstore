"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { providers } from "@/lib/data/providers";
import { getProviderIcon } from "@/lib/provider-icons";
import { IconTile } from "@/components/ui/IconTile";

interface SearchResult {
  providerSlug: string;
  providerName: string;
  providerRoute: string;
  variantLabel: string;
  price: number;
  _providerIndex: number;
}

const allVariants: SearchResult[] = providers.flatMap((provider, providerIndex) =>
  provider.variantGroups.flatMap((group) =>
    group.variants.map((variant) => ({
      providerSlug: provider.slug,
      providerName: provider.name,
      providerRoute: provider.route,
      variantLabel: variant.label,
      price: variant.price,
      _providerIndex: providerIndex,
    }))
  )
);

function search(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allVariants
    .filter((r) => r.providerName.toLowerCase().includes(q) || r.variantLabel.toLowerCase().includes(q))
    .slice(0, 8);
}

export function SearchBox({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function goTo(result: SearchResult) {
    router.push(result.providerRoute);
    setOpen(false);
    setQuery("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      goTo(results[activeIndex]);
    }
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search AWS, Google Cloud, Azure…"
          aria-label="Search cloud accounts"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls="search-results"
          className="w-full rounded-xl border border-line bg-glass py-2.5 pl-10 pr-9 text-sm text-ink shadow-[inset_0_1px_2px_rgb(0_0_0_/_0.3)] outline-none backdrop-blur-xl placeholder:text-ink-tertiary transition-all duration-200 focus:border-violet/50 focus:shadow-[0_0_0_3px_rgb(124_58_237_/_0.18)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && query.trim() && (
        <div
          id="search-results"
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-96 overflow-y-auto rounded-xl border border-line bg-elevated/95 p-2 shadow-[var(--shadow-elevated)] backdrop-blur-xl animate-fade-in"
        >
          {results.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-ink-muted">
              No products found for &ldquo;{query}&rdquo;.{" "}
              <Link href="/cloud-accounts" onClick={() => setOpen(false)} className="text-violet-light hover:underline">
                Browse all providers
              </Link>
              .
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.providerSlug}-${r.variantLabel}`}
                type="button"
                role="option"
                aria-selected={i === activeIndex}
                onClick={() => goTo(r)}
                onMouseEnter={() => setActiveIndex(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                  i === activeIndex ? "bg-violet/15" : "hover:bg-white/[0.05]"
                )}
              >
                <IconTile icon={getProviderIcon(r.providerSlug)} index={r._providerIndex} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{r.variantLabel}</span>
                  <span className="block truncate text-xs text-ink-muted">{r.providerName}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-ink">{formatPrice(r.price)}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
