"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { IconTile } from "@/components/ui/IconTile";
import { formatPrice } from "@/lib/utils";
import { providers } from "@/lib/data/providers";
import { getProviderIcon } from "@/lib/provider-icons";

const allVariants = providers.flatMap((provider, providerIndex) =>
  provider.variantGroups.flatMap((group) =>
    group.variants.map((variant) => ({
      providerIndex,
      providerSlug: provider.slug,
      providerName: provider.name,
      providerRoute: provider.route,
      variantLabel: variant.label,
      description: variant.description,
      price: variant.price,
    }))
  )
);

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allVariants.filter(
      (r) => r.providerName.toLowerCase().includes(q) || r.variantLabel.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Search Cloud Accounts</h1>

      <div className="relative mt-6 max-w-xl">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “AWS”, “credit”, or “Azure”…"
          autoFocus
          className="w-full rounded-xl border border-line bg-glass py-3 pl-11 pr-4 text-sm text-ink shadow-[inset_0_1px_2px_rgb(0_0_0_/_0.3)] outline-none backdrop-blur-xl placeholder:text-ink-tertiary transition-all focus:border-violet/50 focus:shadow-[0_0_0_3px_rgb(124_58_237_/_0.18)]"
        />
      </div>

      {query.trim() && (
        <div className="mt-8">
          {results.length === 0 ? (
            <EmptyState
              icon={SearchIcon}
              title="No products found"
              description={`We couldn't find anything matching "${query}". Try a provider name like AWS, Google Cloud, or Azure — or browse the full catalog.`}
              ctaLabel="Browse All Providers"
              ctaHref="/cloud-accounts"
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((r) => (
                <Link
                  key={`${r.providerSlug}-${r.variantLabel}`}
                  href={r.providerRoute}
                  className="card-surface card-surface-hover flex items-start gap-3 p-5"
                >
                  <IconTile icon={getProviderIcon(r.providerSlug)} index={r.providerIndex} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{r.providerName}</p>
                    <h3 className="mt-0.5 truncate font-semibold text-ink">{r.variantLabel}</h3>
                    <p className="mt-1 text-sm font-bold text-ink">{formatPrice(r.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
