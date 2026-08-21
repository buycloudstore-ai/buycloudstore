import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Provider } from "@/lib/types";
import { IconTile } from "@/components/ui/IconTile";
import { getProviderIcon } from "@/lib/provider-icons";
import { getProviderAccent } from "@/lib/provider-accents";

export function ProviderCard({ provider, index = 0 }: { provider: Provider; index?: number }) {
  const variantCount = provider.variantGroups.reduce((sum, g) => sum + g.variants.length, 0);
  return (
    <Link href={provider.route} className="card-surface card-surface-hover group relative flex flex-col gap-4 overflow-hidden p-6">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-70"
        style={{ backgroundColor: getProviderAccent(provider.slug) }}
        aria-hidden
      />
      <div className="flex items-center justify-between">
        <IconTile icon={getProviderIcon(provider.slug)} index={index} className="transition-transform duration-300 group-hover:scale-110" />
        <span className="badge-info">
          {variantCount} package{variantCount === 1 ? "" : "s"}
        </span>
      </div>
      <div>
        <h3 className="font-semibold text-ink transition-colors group-hover:text-violet-light">{provider.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{provider.tagline}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-violet-light">
        View Products <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
