import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Zap,
  Tags,
  RefreshCcw,
  Lock,
  Compass,
  MousePointerClick,
  Mail,
  Rocket,
  Users,
  Building2,
  Briefcase,
  FlaskConical,
  UserRound,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { providers } from "@/lib/data/providers";
import { iconTileVariant } from "@/components/ui/IconTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProviderCard } from "@/components/site/ProviderCard";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { CTASection } from "@/components/site/CTASection";
import { TELEGRAM_URL } from "@/lib/telegram";
import { SITE, hero, whyChoose, howItWorks, whoBenefits, homeFaq, finalCta } from "@/lib/data/site";

// Splits the (unmodified) hero headline on a couple of known phrases so they
// can carry a selective accent color, without altering the source text.
function renderAccentedHeadline(text: string) {
  const accents: Array<{ phrase: string; className: string }> = [
    { phrase: "Cloud Accounts", className: "bg-gradient-to-r from-emerald to-teal bg-clip-text text-transparent" },
    { phrase: "Azure & More", className: "text-gold" },
  ];
  let remaining = text;
  const nodes: React.ReactNode[] = [];
  let key = 0;
  while (remaining.length > 0) {
    const match = accents
      .map((a) => ({ ...a, index: remaining.indexOf(a.phrase) }))
      .filter((a) => a.index !== -1)
      .sort((a, b) => a.index - b.index)[0];
    if (!match) {
      nodes.push(<span key={key++}>{remaining}</span>);
      break;
    }
    if (match.index > 0) nodes.push(<span key={key++}>{remaining.slice(0, match.index)}</span>);
    nodes.push(
      <span key={key++} className={match.className}>
        {match.phrase}
      </span>
    );
    remaining = remaining.slice(match.index + match.phrase.length);
  }
  return nodes;
}

const whyChooseIcons: LucideIcon[] = [ShieldCheck, Zap, Tags, RefreshCcw, MessageCircle, Lock, Sparkles];
const howItWorksIcons: LucideIcon[] = [Compass, MousePointerClick, Mail, Rocket];
const whoBenefitsIcons: LucideIcon[] = [Users, Building2, Briefcase, FlaskConical, UserRound];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: `https://${SITE.domain}`,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />

      {/* Hero — warm ivory editorial base with soft sage/emerald/champagne
          atmosphere. No dark background here by design. */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(700px circle at 10% 0%, rgba(15,143,112,0.1), transparent 60%), radial-gradient(650px circle at 92% 10%, rgba(28,165,140,0.09), transparent 55%), radial-gradient(600px circle at 50% 100%, rgba(199,164,90,0.12), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="animate-float pointer-events-none absolute -right-24 top-16 hidden h-72 w-72 rounded-full bg-emerald/8 blur-3xl lg:block" aria-hidden />
        <div className="animate-float-slow pointer-events-none absolute -left-24 bottom-0 hidden h-72 w-72 rounded-full bg-teal/8 blur-3xl lg:block" aria-hidden />
        <div className="animate-glow pointer-events-none absolute left-1/2 top-1/3 hidden h-56 w-56 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl lg:block" aria-hidden />

        <div className="container-page relative py-20 sm:py-28">
          <div className="mx-auto max-w-4xl animate-fade-up text-center">
            <span className="section-eyebrow relative justify-center gap-2 rounded-full border border-gold/35 bg-white px-4 py-1.5 !text-gold shadow-[0_2px_10px_-4px_rgb(199_164_90_/_0.35)]">
              <Sparkles className="h-3.5 w-3.5" /> {hero.eyebrow}
            </span>
            <h1 className="mt-6 text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-5xl">{renderAccentedHeadline(hero.h1)}</h1>
            <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/cloud-accounts" className="btn-primary w-full shrink-0 sm:w-auto">
                Browse All Providers <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full shrink-0 sm:w-auto">
                <MessageCircle className="h-4 w-4" /> Chat on Telegram
              </a>
            </div>
          </div>

          <div className="card-premium mx-auto mt-14 max-w-4xl">
            <div className="card-premium-inner relative space-y-5 overflow-hidden p-7 shadow-[var(--shadow-elevated)] sm:p-10">
              {hero.intro.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "relative text-base leading-relaxed text-ink sm:text-xl" : "relative text-sm leading-relaxed text-ink-muted sm:text-base"}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose BuyCloudStore — white trust section */}
      <section className="surface-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={`Why ${SITE.name}`} title={whyChoose.heading} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.items.map((item, i) => {
              const Icon = whyChooseIcons[i % whyChooseIcons.length];
              return (
                <div key={item.title} className="card-surface card-surface-hover group relative animate-fade-up overflow-hidden p-6" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald via-teal to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <span className={`icon-tile ${iconTileVariant(i)} h-14 w-14 transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-tertiary">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Provider discovery — soft sage section */}
      <section className="surface-sage py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Cloud Accounts"
            title="Buy Verified Cloud Accounts from Every Major Provider"
            subtitle="Every account is fully verified, activated, and ready for immediate use — pick a provider to see packages, pricing, and features."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {providers.map((provider, i) => (
              <ProviderCard key={provider.slug} provider={provider} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — warm ivory section */}
      <section className="surface-warm py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Process" title={howItWorks.heading} />
          <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-line lg:block" aria-hidden />
            {howItWorks.steps.map((step, index) => {
              const StepIcon = howItWorksIcons[index % howItWorksIcons.length];
              return (
                <div key={step.title} className="group relative flex flex-col items-center text-center">
                  <span className="relative z-10 inline-flex">
                    <span className={`icon-tile ${iconTileVariant(index)} h-14 w-14 ring-8 ring-warm transition-transform duration-300 group-hover:scale-110`}>
                      <StepIcon className="h-6 w-6" />
                    </span>
                    <span className="absolute -right-1.5 -top-1.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-warm bg-gold text-[10px] font-bold text-forest">
                      {index + 1}
                    </span>
                  </span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-widest text-emerald">Step {index + 1}</span>
                  <h3 className="mt-1.5 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Benefits — the deep-green contrast section */}
      <section className="surface-forest relative overflow-hidden py-20 sm:py-24">
        <div className="bg-grid-pattern-dark absolute inset-0 opacity-40" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(600px circle at 85% 15%, rgba(28,165,140,0.16), transparent 55%), radial-gradient(550px circle at 8% 95%, rgba(199,164,90,0.12), transparent 55%)" }}
          aria-hidden
        />
        <div className="container-page relative">
          <SectionHeading eyebrow="Who It's For" title={whoBenefits.heading} subtitle={whoBenefits.intro} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whoBenefits.items.map((item, i) => {
              const Icon = whoBenefitsIcons[i % whoBenefitsIcons.length];
              return (
                <div key={item.title} className="card-surface card-surface-hover group relative overflow-hidden p-6">
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-teal via-emerald to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className={`icon-tile ${iconTileVariant(i)} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ preview — back to white/ivory */}
      <section className="surface-white py-20 sm:py-24">
        <div className="container-page max-w-3xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="icon-tile icon-tile-a mx-auto h-12 w-12">
              <MessageCircle className="h-5 w-5" />
            </span>
            <p className="section-eyebrow mt-4 justify-center">Questions</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Frequently Asked Questions</h2>
          </div>
          <div className="card-premium mt-10">
            <div className="card-premium-inner overflow-hidden shadow-[var(--shadow-elevated)]">
              <FaqAccordion faqs={homeFaq} idPrefix="home-faq" />
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-ink-muted">
            Have a different question?{" "}
            <Link href="/faq" className="font-medium text-emerald hover:underline">
              See the full FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection heading={finalCta.heading} paragraphs={finalCta.paragraphs} tagline={finalCta.tagline} />
    </>
  );
}
