import type { Metadata } from "next";
import { ShieldCheck, Zap, HeadphonesIcon, RefreshCcw } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/site/CTASection";
import { providers } from "@/lib/data/providers";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn what BuyCloudStore is and why customers trust us for verified cloud accounts across AWS, Google Cloud, Azure, and more.",
  alternates: { canonical: "/about" },
};

// Every claim below is drawn directly from the homepage/provider content
// (extracted.txt) — nothing invented for this page specifically.
const values = [
  { icon: ShieldCheck, title: "Uncompromising Verification", description: "Every account is fully activated, phone and email confirmed, and created with authentic information — clean IPs and unique fingerprints for long-term stability." },
  { icon: Zap, title: "Instant Delivery", description: "Our automated fulfillment system processes your order the moment payment clears — most credentials arrive within minutes." },
  { icon: HeadphonesIcon, title: "24/7 Customer Support", description: "Our team is available around the clock for pre-purchase questions and post-delivery support alike." },
  { icon: RefreshCcw, title: "Replacement Guarantee", description: "If you experience any issue with your account after purchase, we provide a hassle-free replacement at no extra cost." },
];

export default function AboutPage() {
  return (
    <>
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">About {SITE.name}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {SITE.name} is a marketplace for 100% verified, fully activated, and ready-to-use cloud accounts across the world&apos;s leading providers — {providers.map((p) => p.name).join(", ")}. We
          provide detailed, transparent pricing for every package, and every order is completed directly with our team on Telegram.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          We serve a diverse clientele — developers, startups, agencies, DevOps professionals, and enterprises — who need reliable access to cloud platforms without the administrative delays of
          standard account verification.
        </p>
      </div>

      <div className="mt-14">
        <SectionHeading eyebrow="What We Stand For" title="Why Customers Trust Us" align="left" />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="card-surface flex gap-4 p-6">
              <span className="icon-tile icon-tile-a h-11 w-11 shrink-0">
                <v.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-ink">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{v.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

      <CTASection
        heading="Ready to Get Started?"
        paragraphs={["Browse our catalog of verified cloud accounts, or reach out on Telegram if you're not sure which package fits your project."]}
      />
    </>
  );
}
