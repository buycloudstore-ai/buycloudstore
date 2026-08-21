import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TELEGRAM_HANDLE, SUPPORT_EMAIL } from "@/lib/telegram";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BuyCloudStore handles your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <div className="mx-auto mt-6 max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Privacy Policy</h1>
        <div className="prose prose-invert mt-6 max-w-none prose-p:leading-relaxed prose-p:text-ink-muted prose-strong:text-ink">
          <p>
            As stated in our Refund Policy, all transactions are processed through secure, encrypted payment channels, and your personal information is never shared with any third party.
          </p>
          <p>
            A complete, formal Privacy Policy for BuyCloudStore has not been published yet. If you have questions about how your information is handled, please reach out directly — we&apos;re
            happy to answer them.
          </p>
          <p>
            Contact us on Telegram at <strong>{TELEGRAM_HANDLE}</strong> or by email at <strong>{SUPPORT_EMAIL}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
