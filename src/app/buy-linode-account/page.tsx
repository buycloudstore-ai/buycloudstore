import type { Metadata } from "next";
import { linode } from "@/lib/data/providers/linode";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(linode);

export default function Page() {
  return <ProviderPageTemplate provider={linode} />;
}
