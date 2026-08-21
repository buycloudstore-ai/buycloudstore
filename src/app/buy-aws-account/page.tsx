import type { Metadata } from "next";
import { aws } from "@/lib/data/providers/aws";
import { ProviderPageTemplate, buildProviderMetadata } from "@/components/site/ProviderPageTemplate";

export const metadata: Metadata = buildProviderMetadata(aws);

export default function Page() {
  return <ProviderPageTemplate provider={aws} />;
}
