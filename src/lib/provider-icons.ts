import { Cloud, Sparkles, Layers, Droplet, Server, HardDrive, type LucideIcon } from "lucide-react";

/**
 * No provider logo image assets exist for this project (see
 * data/providers/index.ts) — each provider gets a distinct Lucide icon
 * instead, rendered on a brand gradient tile (IconTile). Real logo SVGs can
 * replace this later without touching page structure.
 */
export const providerIcons: Record<string, LucideIcon> = {
  aws: Cloud,
  "google-cloud": Sparkles,
  azure: Layers,
  digitalocean: Droplet,
  linode: Server,
  hetzner: HardDrive,
};

export function getProviderIcon(slug: string): LucideIcon {
  return providerIcons[slug] ?? Cloud;
}
