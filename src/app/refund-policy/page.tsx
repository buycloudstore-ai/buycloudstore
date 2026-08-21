import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TELEGRAM_HANDLE, SUPPORT_EMAIL } from "@/lib/telegram";
import { refundPolicy } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "BuyCloudStore's Refund Policy — when refunds are issued, when they aren't, and how to request one.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Refund Policy" }]} />
      <div className="mx-auto mt-6 max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{refundPolicy.heading}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">{refundPolicy.intro}</p>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-white/[0.03] text-xs uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3 font-semibold">Condition</th>
                <th className="px-5 py-3 font-semibold">Refund Status</th>
              </tr>
            </thead>
            <tbody>
              {refundPolicy.eligibility.map((row) => (
                <tr key={row.condition} className="border-b border-line bg-glass last:border-0 odd:bg-white/[0.02]">
                  <td className="px-5 py-3 text-ink-muted">{row.condition}</td>
                  <td className="px-5 py-3">
                    <span className={row.eligible ? "badge-success" : "badge-danger"}>
                      {row.eligible ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                      {row.note}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-violet-light">When Refunds Are Issued</h2>
            <div className="mt-4 flex flex-col gap-4">
              {refundPolicy.issued.map((item) => (
                <div key={item.title} className="card-surface p-5">
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-error">When Refunds Are Not Issued</h2>
            <div className="mt-4 flex flex-col gap-4">
              {refundPolicy.notIssued.map((item) => (
                <div key={item.title} className="card-surface p-5">
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-ink">How to Request a Refund</h2>
          <ol className="mt-4 flex flex-col gap-3">
            {refundPolicy.howToRequest.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/15 text-xs font-bold text-violet-light">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="alert-warning mt-10">{refundPolicy.note}</div>

        <p className="mt-6 text-sm text-ink-muted">
          Questions about this policy? Reach us on Telegram at <span className="font-medium text-ink">{TELEGRAM_HANDLE}</span> or email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-violet-light hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
