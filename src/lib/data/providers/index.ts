import type { Provider } from "@/lib/types";
import { aws } from "./aws";
import { googleCloud } from "./google-cloud";
import { azure } from "./azure";
import { digitalocean } from "./digitalocean";
import { linode } from "./linode";
import { hetzner } from "./hetzner";

/** All 6 providers, in the display order used across the site (nav, homepage grid, footer). */
export const providers: Provider[] = [aws, googleCloud, azure, digitalocean, linode, hetzner];

export function getProviderBySlug(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export function getProviderByRoute(route: string): Provider | undefined {
  return providers.find((p) => p.route === route);
}
