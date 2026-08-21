import type { Metadata } from "next";
import { hetzner } from "@/lib/data/providers/hetzner";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(hetzner);

export default function Page() {
  return <ProviderPageTemplate provider={hetzner} />;
}
