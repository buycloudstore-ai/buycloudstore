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
// can carry a selective gradient accent, without altering the source text.
function renderAccentedHeadline(text: string) {
  const accents: Array<{ phrase: string; className: string }> = [
    { phrase: "Cloud Accounts", className: "bg-gradient-to-r from-violet-lighter via-magenta-light to-blue-light bg-clip-text text-transparent" },
    { phrase: "Azure & More", className: "bg-gradient-to-r from-blue-light to-cyan-light bg-clip-text text-transparent" },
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

      {/* Hero — cinematic midnight canvas: violet/magenta glow left, dark
          clean center, blue/cyan glow right, faint grid + light trails. */}
      <section className="surface-void relative overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-70" aria-hidden />

        {/* Left violet/magenta atmosphere */}
        <div
          className="animate-drift pointer-events-none absolute -left-32 top-0 h-[560px] w-[560px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.5), rgba(217,70,239,0.25) 55%, transparent 75%)" }}
          aria-hidden
        />
        {/* Right blue/cyan atmosphere */}
        <div
          className="animate-drift-slow pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full opacity-70 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.45), rgba(6,182,212,0.22) 55%, transparent 75%)" }}
          aria-hidden
        />
        {/* Extremely subtle light behind the headline */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 opacity-50 blur-[90px]"
          style={{ background: "radial-gradient(ellipse, rgba(139,92,246,0.16), transparent 70%)" }}
          aria-hidden
        />

        {/* Faint luminous light-trail curves */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]" aria-hidden preserveAspectRatio="none" viewBox="0 0 1440 720">
          <path d="M-100 560 C 300 460, 600 620, 1000 480 S 1500 380 1600 300" stroke="url(#trail-a)" strokeWidth="1.5" fill="none" />
          <path d="M-100 180 C 250 260, 550 90, 900 160 S 1400 260 1600 200" stroke="url(#trail-b)" strokeWidth="1.5" fill="none" />
          <defs>
            <linearGradient id="trail-a" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="45%" stopColor="#D946EF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="trail-b" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="container-page relative py-20 sm:py-28">
          <div className="mx-auto max-w-4xl animate-fade-up text-center">
            <span className="section-eyebrow relative justify-center gap-2 rounded-full border border-line bg-glass px-4 py-1.5 !text-ink-secondary shadow-[0_0_24px_-10px_rgb(124_58_237_/_0.5)] backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5 text-violet-light" /> {hero.eyebrow}
            </span>
            <h1 className="mt-6 text-3xl font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-5xl">{renderAccentedHeadline(hero.h1)}</h1>
            <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-violet-light/70 to-transparent" />

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/cloud-accounts" className="btn-primary group w-full shrink-0 sm:w-auto">
                Browse All Providers <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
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

      {/* Why Choose BuyCloudStore */}
      <section className="surface-deep py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={`Why ${SITE.name}`} title={whyChoose.heading} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.items.map((item, i) => {
              const Icon = whyChooseIcons[i % whyChooseIcons.length];
              return (
                <div key={item.title} className="card-surface card-surface-hover group relative animate-fade-up overflow-hidden p-6" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-violet via-magenta to-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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

      {/* Provider discovery */}
      <section className="surface-elevated-bg relative overflow-hidden py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(650px circle at 90% 0%, rgba(37,99,235,0.1), transparent 55%), radial-gradient(550px circle at 5% 100%, rgba(124,58,237,0.08), transparent 55%)" }}
          aria-hidden
        />
        <div className="container-page relative">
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

      {/* How It Works */}
      <section className="surface-void py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Process" title={howItWorks.heading} />
          <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-line lg:block" aria-hidden />
            {howItWorks.steps.map((step, index) => {
              const StepIcon = howItWorksIcons[index % howItWorksIcons.length];
              return (
                <div key={step.title} className="group relative flex flex-col items-center text-center">
                  <span className="relative z-10 inline-flex">
                    <span className={`icon-tile ${iconTileVariant(index)} h-14 w-14 ring-8 ring-void transition-transform duration-300 group-hover:scale-110`}>
                      <StepIcon className="h-6 w-6" />
                    </span>
                    <span className="absolute -right-1.5 -top-1.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-void bg-gradient-to-br from-magenta to-blue text-[10px] font-bold text-white">
                      {index + 1}
                    </span>
                  </span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-widest text-violet-light">Step {index + 1}</span>
                  <h3 className="mt-1.5 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Benefits */}
      <section className="surface-deep relative overflow-hidden py-20 sm:py-24">
        <div className="bg-grid-pattern absolute inset-0 opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(600px circle at 85% 15%, rgba(217,70,239,0.14), transparent 55%), radial-gradient(550px circle at 8% 95%, rgba(6,182,212,0.12), transparent 55%)" }}
          aria-hidden
        />
        <div className="container-page relative">
          <SectionHeading eyebrow="Who It's For" title={whoBenefits.heading} subtitle={whoBenefits.intro} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whoBenefits.items.map((item, i) => {
              const Icon = whoBenefitsIcons[i % whoBenefitsIcons.length];
              return (
                <div key={item.title} className="card-surface card-surface-hover group relative overflow-hidden p-6">
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-magenta via-violet to-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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

      {/* FAQ preview */}
      <section className="surface-void py-20 sm:py-24">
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
            <Link href="/faq" className="font-medium text-violet-light hover:underline">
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
