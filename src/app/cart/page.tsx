"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingCart, Copy, Check, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { TELEGRAM_URL } from "@/lib/telegram";

function buildOrderSummary(items: ReturnType<typeof useCart>["items"], subtotal: number) {
  const lines = items.map((i) => `• ${i.providerName} — ${i.variantLabel} ×${i.qty} — ${formatPrice(i.price * i.qty)}`);
  return ["Hi! I'd like to order:", "", ...lines, "", `Subtotal: ${formatPrice(subtotal)}`].join("\n");
}

export default function CartPage() {
  const cart = useCart();
  const [copied, setCopied] = useState(false);

  async function handleCopyAndOpen() {
    const summary = buildOrderSummary(cart.items, cart.subtotal);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable — still open Telegram so the order isn't blocked.
    }
    window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
  }

  const isEmpty = cart.isHydrated && cart.items.length === 0;

  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Your Cart</h1>

      {isEmpty ? (
        <div className="mt-12">
          <EmptyState
            icon={ShoppingCart}
            title="Your cart is empty"
            description="Add a cloud account package from any provider page and it'll show up here — ready to review before you order on Telegram."
            ctaLabel="Browse All Providers"
            ctaHref="/cloud-accounts"
          />
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4">
            {cart.items.map((item) => (
              <div key={`${item.providerSlug}-${item.variantId}`} className="card-surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-violet-light">{item.providerName}</p>
                  <h3 className="mt-1 truncate font-semibold text-ink">{item.variantLabel}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{formatPrice(item.price)} each</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-lg border border-line">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.variantLabel}`}
                      onClick={() => cart.updateQty(item.providerSlug, item.variantId, item.qty - 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink-muted hover:text-ink"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-ink">{item.qty}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.variantLabel}`}
                      onClick={() => cart.updateQty(item.providerSlug, item.variantId, item.qty + 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink-muted hover:text-ink"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="w-20 shrink-0 text-right font-semibold text-ink">{formatPrice(item.price * item.qty)}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${item.variantLabel} from cart`}
                    onClick={() => cart.removeItem(item.providerSlug, item.variantId)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <button type="button" onClick={cart.clear} className="self-start text-sm font-medium text-ink-muted transition-colors hover:text-error">
              Clear cart
            </button>
          </div>

          <div className="card-premium h-fit lg:sticky lg:top-36">
            <div className="card-premium-inner flex flex-col gap-5 p-6">
              <h2 className="text-lg font-semibold text-ink">Order Summary</h2>
              <div className="flex items-center justify-between border-t border-line pt-4 text-base">
                <span className="text-ink-muted">Subtotal</span>
                <span className="rounded-md bg-violet/15 px-2 py-0.5 font-extrabold text-violet-light ring-1 ring-violet/30">{formatPrice(cart.subtotal)}</span>
              </div>
              <p className="text-xs leading-relaxed text-ink-muted">
                No payment happens on this site. Copying your order sends the details to your clipboard, then opens our Telegram chat where you paste it to confirm.
              </p>
              <button type="button" onClick={handleCopyAndOpen} className={cn("btn-primary w-full py-3.5 text-base")}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4" /> Copied — opening Telegram…
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy Order & Open Telegram
                  </>
                )}
              </button>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
                <MessageCircle className="h-4 w-4" /> Message Us Directly
              </a>
              <Link href="/cloud-accounts" className="text-center text-sm font-medium text-ink-muted hover:text-ink">
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
