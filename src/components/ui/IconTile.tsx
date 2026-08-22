import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = ["icon-tile-a", "icon-tile-b", "icon-tile-c", "icon-tile-d", "icon-tile-e"] as const;

export function iconTileVariant(index: number) {
  return variants[index % variants.length];
}

/**
 * Provider identity tile: an icon on a brand gradient, used in place of a
 * logo image (no provider logo assets exist for this project — see
 * providers/index.ts). Sized larger for hero/card use.
 */
export function IconTile({
  icon: Icon,
  index = 0,
  size = "md",
  className,
}: {
  icon: LucideIcon;
  index?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-10 w-10" : "h-12 w-12";
  const iconSize = size === "lg" ? "h-7 w-7" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={cn("icon-tile", sizeClass, iconTileVariant(index), className)}>
      <Icon className={iconSize} />
    </span>
  );
}
