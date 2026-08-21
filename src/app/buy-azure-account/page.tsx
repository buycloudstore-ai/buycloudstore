import type { Metadata } from "next";
import { azure } from "@/lib/data/providers/azure";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(azure);

export default function Page() {
  return <ProviderPageTemplate provider={azure} />;
}
