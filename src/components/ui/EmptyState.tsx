import type { LucideIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  ctaHref,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center shadow-[var(--shadow-card)]">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/[0.04] text-ink-muted ring-1 ring-ink/10">
        <Icon className="h-6 w-6" />
      </span>
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="text-sm leading-relaxed text-ink-muted">{description}</p>
      {ctaLabel && ctaHref && (
        <LinkButton href={ctaHref} variant="primary" className="mt-2">
          {ctaLabel}
        </LinkButton>
      )}
    </div>
  );
}
