import type { Metadata } from "next";
import { googleCloud } from "@/lib/data/providers/google-cloud";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(googleCloud);

export default function Page() {
  return <ProviderPageTemplate provider={googleCloud} />;
}
