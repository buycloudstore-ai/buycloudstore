import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TELEGRAM_HANDLE, SUPPORT_EMAIL } from "@/lib/telegram";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for using BuyCloudStore.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <div className="mx-auto mt-6 max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Terms of Service</h1>
        <div className="prose prose-invert mt-6 max-w-none prose-p:leading-relaxed prose-p:text-ink-muted prose-strong:text-ink prose-a:text-violet-light">
          <p>
            By purchasing from BuyCloudStore, you agree to our{" "}
            <Link href="/refund-policy">Refund Policy</Link>, which covers refund eligibility, delivery timelines, and how to request support.
          </p>
          <p>A complete, formal Terms of Service document has not been published yet. If you have questions about our terms, please reach out directly before ordering.</p>
          <p>
            Contact us on Telegram at <strong>{TELEGRAM_HANDLE}</strong> or by email at <strong>{SUPPORT_EMAIL}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
