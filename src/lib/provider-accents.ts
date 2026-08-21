/**
 * Small, restrained per-provider accent colors (spec: "small visual
 * details only" — must never override the overall Obsidian/Emerald/Teal/
 * Gold brand identity). Used as a thin 2px top border on provider cards
 * only; icon tiles and everything else stay on the brand gradient.
 */
export const providerAccents: Record<string, string> = {
  aws: "#d97757", // warm, restrained orange
  "google-cloud": "#5b9bd9", // restrained blue (stands in for GCP's multicolor mark)
  azure: "#3fb6c9", // refined cyan
  digitalocean: "#4a9fd9", // restrained blue/cyan
  linode: "#5fae4a", // muted green
  hetzner: "#d97706", // orange
};

export function getProviderAccent(slug: string): string {
  return providerAccents[slug] ?? "#0f8f70";
}
