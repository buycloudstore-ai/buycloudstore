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
    <section className="surface-deep relative overflow-hidden py-20 sm:py-24">
      <div className="bg-grid-pattern absolute inset-0 opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(650px circle at 15% 0%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(550px circle at 100% 100%, rgba(6,182,212,0.14), transparent 55%)",
        }}
        aria-hidden
      />
      <div className="container-page relative">
        <div className="card-premium mx-auto max-w-5xl">
          <div className="card-premium-inner relative flex flex-col items-center gap-6 overflow-hidden p-10 text-center sm:p-16">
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
              <Link href={secondaryHref} className="btn-secondary group hover:!border-cyan/50 hover:!text-cyan-light">
                {secondaryLabel} <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
            {tagline && <p className="relative max-w-2xl text-sm text-ink-tertiary">{tagline}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
