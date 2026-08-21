"use client";

import { MessageCircle } from "lucide-react";
import { TELEGRAM_URL } from "@/lib/telegram";
import { cn } from "@/lib/utils";

export function BuyNowButton({
  label = "Buy Now on Telegram",
  size = "md",
  className,
}: {
  label?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("btn-primary", size === "lg" && "w-full py-3.5 text-base", className)}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}
