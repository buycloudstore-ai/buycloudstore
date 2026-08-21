import type { Metadata } from "next";
import { digitalocean } from "@/lib/data/providers/digitalocean";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(digitalocean);

export default function Page() {
  return <ProviderPageTemplate provider={digitalocean} />;
}
