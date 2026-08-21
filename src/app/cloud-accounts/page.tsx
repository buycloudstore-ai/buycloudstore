import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProviderCard } from "@/components/site/ProviderCard";
import { providers } from "@/lib/data/providers";

export const metadata: Metadata = {
  title: "Cloud Accounts",
  description: "Browse every cloud provider BuyCloudStore offers verified accounts and credit packages for — AWS, Google Cloud, Azure, DigitalOcean, Linode, and Hetzner.",
  alternates: { canonical: "/cloud-accounts" },
};

export default function CloudAccountsPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cloud Accounts" }]} />
      <div className="mt-6">
        <SectionHeading
          align="left"
          eyebrow="Full Catalog"
          title="Browse Every Cloud Provider"
          subtitle="Every account is fully verified, activated, and ready for immediate use. Choose a provider to compare packages, pricing, and features."
        />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {providers.map((provider, i) => (
          <ProviderCard key={provider.slug} provider={provider} index={i} />
        ))}
      </div>
    </div>
  );
}
