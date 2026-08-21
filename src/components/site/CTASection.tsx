import Link from "next/link";
import { MessageCircle, Send, ArrowRight } from "lucide-react";
import { TELEGRAM_URL } from "@/lib/telegram";

export function CTASection({
  heading,
  paragraphs,
  tagline,
  secondaryHref = "/cloud-accounts",
  secondaryLabel = "Browse All Providers",
}: {
  heading: string;
  paragraphs: string[];
  tagline?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="container-page py-20 sm:py-24">
      <div className="card-premium mx-auto max-w-5xl">
        <div className="card-premium-inner relative flex flex-col items-center gap-6 overflow-hidden p-10 text-center sm:p-16">
          <div className="bg-grid-pattern absolute inset-0 opacity-[0.15]" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(550px circle at 50% 0%, rgba(25,211,174,0.24), transparent 60%), radial-gradient(450px circle at 100% 100%, rgba(214,179,106,0.14), transparent 55%)",
            }}
            aria-hidden
          />
          <span className="icon-tile icon-tile-d animate-glow relative h-14 w-14">
            <Send className="h-6 w-6" />
          </span>
          <div className="relative max-w-3xl space-y-4">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">{heading}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row">
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="h-4 w-4" /> Chat on Telegram
            </a>
            <Link href={secondaryHref} className="btn-secondary !border-white/20 !bg-transparent !text-white hover:!border-teal hover:!text-teal">
              {secondaryLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {tagline && <p className="relative max-w-2xl text-sm text-ink-tertiary">{tagline}</p>}
        </div>
      </div>
    </section>
  );
}
