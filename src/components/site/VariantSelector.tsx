"use client";

import { useState } from "react";
import { Check, Crown } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { Provider, Variant } from "@/lib/types";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { BuyNowButton } from "@/components/site/BuyNowButton";

export function VariantSelector({ provider }: { provider: Provider }) {
  const firstGroup = provider.variantGroups[0];
  const [selected, setSelected] = useState<Variant | undefined>(firstGroup?.variants[0]);

  if (!selected) return null;

  // The highest-priced variant within each group is treated as that
  // group's premium tier — a magenta detail, derived from the real
  // pricing data rather than an invented "featured" flag.
  const premiumIds = new Set(
    provider.variantGroups
      .filter((g) => g.variants.length > 1)
      .map((g) => g.variants.reduce((max, v) => (v.price > max.price ? v : max)).id)
  );
  const selectedIsPremium = premiumIds.has(selected.id);

  return (
    <div className="flex flex-col gap-5">
      {provider.variantGroups.map((group) => (
        <div key={group.label}>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">{group.label}</h3>
          <div className="mt-2.5 flex flex-col gap-2" role="radiogroup" aria-label={group.label}>
            {group.variants.map((variant) => {
              const isSelected = variant.id === selected.id;
              const isPremium = premiumIds.has(variant.id);
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(variant)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200",
                    isSelected
                      ? "border-violet/60 bg-violet/10 shadow-[0_0_0_1px_rgb(124_58_237_/_0.3)]"
                      : isPremium
                        ? "border-magenta/35 bg-magenta/[0.06] hover:border-magenta/55 hover:bg-magenta/[0.1]"
                        : "border-line bg-transparent hover:border-violet/30 hover:bg-white/[0.03]"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                        isSelected ? "border-violet bg-violet text-white" : "border-line text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm font-medium text-ink">{variant.label}</span>
                    {isPremium && <Crown className="h-3.5 w-3.5 shrink-0 text-magenta-light" aria-label="Highest tier" />}
                  </span>
                  <span className={cn("shrink-0 text-sm font-bold", isPremium ? "text-magenta-light" : "text-ink")}>{formatPrice(variant.price)}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className={cn("mt-1 rounded-xl border p-4", selectedIsPremium ? "border-magenta/30 bg-magenta/[0.06]" : "border-line bg-white/[0.02]")}>
        <p className="text-sm leading-relaxed text-ink-muted">{selected.description}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-ink-muted">Price</span>
          <span
            className={cn(
              "text-2xl font-extrabold",
              selectedIsPremium ? "rounded-md bg-magenta/12 px-2 py-0.5 text-magenta-light ring-1 ring-magenta/30" : "text-ink"
            )}
          >
            {formatPrice(selected.price)}
          </span>
        </div>
        <AddToCartButton
          item={{ providerSlug: provider.slug, providerName: provider.name, variantId: selected.id, variantLabel: selected.label, price: selected.price }}
          size="lg"
        />
        <BuyNowButton size="lg" />
      </div>
    </div>
  );
}
