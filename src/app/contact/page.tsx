import type { Metadata } from "next";
import { Mail, MessageCircle, HelpCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { iconTileVariant } from "@/components/ui/IconTile";
import { TELEGRAM_URL, TELEGRAM_HANDLE, SUPPORT_EMAIL } from "@/lib/telegram";
import { contact } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the BuyCloudStore team via Telegram or email for account selection, bulk orders, technical support, and more.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{contact.heading}</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">{contact.intro}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="card-surface card-surface-hover flex items-center gap-4 p-6">
          <span className="icon-tile icon-tile-a h-11 w-11 shrink-0">
            <MessageCircle className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Telegram</p>
            <p className="mt-0.5 break-words font-semibold text-ink">{TELEGRAM_HANDLE}</p>
          </div>
        </a>
        <a href={`mailto:${SUPPORT_EMAIL}`} className="card-surface card-surface-hover flex items-center gap-4 p-6">
          <span className="icon-tile icon-tile-b h-11 w-11 shrink-0">
            <Mail className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Business Email</p>
            <p className="mt-0.5 break-all font-semibold text-ink">{SUPPORT_EMAIL}</p>
          </div>
        </a>
      </div>

      <div className="mt-16">
        <SectionHeading eyebrow="Support" title="Why Contact Us?" align="left" />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contact.reasons.map((reason, i) => (
            <div key={reason.need} className="card-surface flex gap-3 p-5">
              <span className={`icon-tile ${iconTileVariant(i)} h-10 w-10 shrink-0`}>
                <HelpCircle className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{reason.need}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{reason.help}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm font-medium text-violet-light">{contact.closing}</p>
      </div>
    </div>
  );
}
