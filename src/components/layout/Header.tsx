"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cloud, Menu, MessageCircle, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TELEGRAM_URL } from "@/lib/telegram";
import { SITE } from "@/lib/data/site";
import { providers } from "@/lib/data/providers";
import { SearchBox } from "@/components/layout/SearchBox";
import { CartButton } from "@/components/cart/CartButton";

// Short nav labels, matching the supplied content's literal header spec
// ("Home - AWS - Google Cloud - Azure - DigitalOcean - Linode - Hetzner -
// Contact US") rather than each provider's full official name.
const navLabels: Record<string, string> = {
  aws: "AWS",
  "google-cloud": "Google Cloud",
  azure: "Azure",
  digitalocean: "DigitalOcean",
  linode: "Linode",
  hetzner: "Hetzner",
};

const navItems = [
  { label: "Home", href: "/" },
  ...providers.map((p) => ({ label: navLabels[p.slug] ?? p.name, href: p.route })),
  { label: "Contact US", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300",
        scrolled ? "border-line bg-obsidian/80 shadow-[0_1px_0_0_rgb(255_255_255_/_0.06),0_16px_40px_-20px_rgb(2_10_8_/_0.9)]" : "border-transparent bg-obsidian/50"
      )}
    >
      {/* Level 1 — brand, search, Telegram, cart */}
      <div className="container-page flex h-16 items-center gap-4 lg:gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald to-forest text-white shadow-sm">
            <Cloud className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">{SITE.name}</span>
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBox className="max-w-md" />
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-white/[0.06] md:hidden"
            aria-label="Search"
            aria-expanded={mobileSearchOpen}
          >
            <Search className="h-5 w-5" />
          </button>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex">
            <MessageCircle className="h-4 w-4" /> Telegram
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on Telegram" className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-white/[0.06] sm:hidden">
            <MessageCircle className="h-5 w-5" />
          </a>
          <CartButton />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-white/[0.06] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-t border-line px-4 py-3 md:hidden">
          <SearchBox />
        </div>
      )}

      {/* Level 2 — primary navigation */}
      <div className="hidden border-t border-line/70 lg:block">
        <nav className="container-page flex h-11 items-center gap-1" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-white/[0.06] hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {mobileOpen && (
        <nav className="animate-fade-in border-t border-line px-4 py-3 lg:hidden" aria-label="Primary">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-white/[0.06]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full" onClick={() => setMobileOpen(false)}>
                <MessageCircle className="h-4 w-4" /> Chat on Telegram
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
