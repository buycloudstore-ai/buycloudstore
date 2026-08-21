"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import type { CartItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  item,
  size = "md",
  className,
}: {
  item: Omit<CartItem, "qty">;
  size?: "md" | "lg";
  className?: string;
}) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn("btn-secondary", size === "lg" && "w-full py-3.5 text-base", className)}
      aria-live="polite"
    >
      {justAdded ? (
        <>
          <Check className="h-4 w-4 text-violet-light" /> Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </>
      )}
    </button>
  );
}
