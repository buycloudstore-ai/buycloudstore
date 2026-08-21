import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { globalFaqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about ordering, verification, delivery, credits, and support on BuyCloudStore.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Frequently Asked Questions</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Answers to the questions we hear most often. Looking for a provider-specific question instead? Each provider&apos;s page has its own FAQ section too.
        </p>
      </div>
      <div className="card-premium mt-10 max-w-3xl">
        <div className="card-premium-inner overflow-hidden">
          <FaqAccordion faqs={globalFaqs} idPrefix="global-faq" />
        </div>
      </div>
    </div>
  );
}
