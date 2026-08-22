"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const { count, isHydrated } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      className={cn("relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white/[0.06] hover:text-ink sm:h-10 sm:w-10", className)}
    >
      <ShoppingCart className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
      {isHydrated && count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-violet to-magenta px-1 text-[10px] font-bold text-white ring-2 ring-void">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
