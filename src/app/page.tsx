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

      {/* Hero */}
      <section className="surface-dark">
        <div className="bg-grid-pattern absolute inset-0 opacity-[0.15]" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(650px circle at 12% 15%, rgba(0,184,135,0.38), transparent 60%), radial-gradient(550px circle at 88% 5%, rgba(25,211,174,0.26), transparent 55%), radial-gradient(600px circle at 50% 105%, rgba(214,179,106,0.14), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="animate-float pointer-events-none absolute -right-24 top-16 hidden h-72 w-72 rounded-full bg-emerald/20 blur-3xl lg:block" aria-hidden />
        <div className="animate-float-slow pointer-events-none absolute -left-24 bottom-0 hidden h-72 w-72 rounded-full bg-teal/10 blur-3xl lg:block" aria-hidden />
        <div className="animate-glow pointer-events-none absolute left-1/2 top-1/3 hidden h-56 w-56 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl lg:block" aria-hidden />

        <div className="container-page relative py-20 sm:py-28">
          <div className="mx-auto max-w-4xl animate-fade-up text-center">
            <span className="section-eyebrow relative justify-center gap-2 rounded-full border border-gold/30 bg-gold/[0.08] px-4 py-1.5 !text-gold-light shadow-[0_0_24px_-8px_rgb(214_179_106_/_0.45)]">
              <Sparkles className="h-3.5 w-3.5" /> {hero.eyebrow}
            </span>
            <h1 className="text-gradient-premium mt-6 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">{hero.h1}</h1>
            <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/cloud-accounts" className="btn-primary w-full shrink-0 sm:w-auto">
                Browse All Providers <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full shrink-0 !border-white/20 !bg-transparent !text-white hover:!border-emerald hover:!text-emerald sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" /> Chat on Telegram
              </a>
            </div>
          </div>

          <div className="card-premium mx-auto mt-14 max-w-4xl">
            <div className="card-premium-inner relative space-y-5 overflow-hidden p-7 sm:p-10">
              {hero.intro.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "relative text-base leading-relaxed text-white/90 sm:text-xl" : "relative text-sm leading-relaxed text-white/65 sm:text-base"}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose BuyCloudStore */}
      <section className="container-page py-20 sm:py-24">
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
                  <span className="font-mono text-xs font-semibold text-ink-muted/40">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Provider discovery */}
      <section className="section-mesh-charcoal relative border-y border-white/[0.06] py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Cloud Accounts" title="Buy Verified Cloud Accounts from Every Major Provider" subtitle="Every account is fully verified, activated, and ready for immediate use — pick a provider to see packages, pricing, and features." />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {providers.map((provider, i) => (
              <ProviderCard key={provider.slug} provider={provider} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-mesh-surface relative border-y border-white/[0.06] py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Process" title={howItWorks.heading} />
          <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-line lg:block" aria-hidden />
            {howItWorks.steps.map((step, index) => {
              const StepIcon = howItWorksIcons[index % howItWorksIcons.length];
              return (
                <div key={step.title} className="group relative flex flex-col items-center text-center">
                  <span className="relative z-10 inline-flex">
                    <span className={`icon-tile ${iconTileVariant(index)} h-14 w-14 ring-8 ring-[#11181d] transition-transform duration-300 group-hover:scale-110`}>
                      <StepIcon className="h-6 w-6" />
                    </span>
                    <span className="absolute -right-1.5 -top-1.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#11181d] bg-gold text-[10px] font-bold text-obsidian">
                      {index + 1}
                    </span>
                  </span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-widest text-teal">Step {index + 1}</span>
                  <h3 className="mt-1.5 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Benefits */}
      <section className="surface-dark py-20 sm:py-24">
        <div className="bg-grid-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(550px circle at 85% 20%, rgba(25,211,174,0.16), transparent 55%), radial-gradient(500px circle at 10% 90%, rgba(214,179,106,0.1), transparent 55%)" }}
          aria-hidden
        />
        <div className="container-page relative">
          <SectionHeading eyebrow="Who It's For" title={whoBenefits.heading} subtitle={whoBenefits.intro} />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whoBenefits.items.map((item, i) => {
              const Icon = whoBenefitsIcons[i % whoBenefitsIcons.length];
              return (
                <div key={item.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/30 hover:bg-white/[0.07] hover:shadow-[var(--shadow-glow-teal)]">
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-teal via-emerald to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className={`icon-tile ${iconTileVariant(i)} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="section-mesh-elevated relative border-y border-white/[0.06] py-20 sm:py-24">
        <div className="container-page max-w-3xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="icon-tile icon-tile-c mx-auto h-12 w-12">
              <MessageCircle className="h-5 w-5" />
            </span>
            <p className="section-eyebrow mt-4 justify-center">Questions</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Frequently Asked Questions</h2>
          </div>
          <div className="card-premium mt-10">
            <div className="card-premium-inner overflow-hidden">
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
