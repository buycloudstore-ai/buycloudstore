import type { Metadata } from "next";
import { Check } from "lucide-react";
import type { Provider } from "@/lib/types";
import { providers } from "@/lib/data/providers";
import { getProviderIcon } from "@/lib/provider-icons";
import { IconTile } from "@/components/ui/IconTile";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VariantSelector } from "@/components/site/VariantSelector";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { ProviderCard } from "@/components/site/ProviderCard";
import { CTASection } from "@/components/site/CTASection";

export function buildProviderMetadata(provider: Provider): Metadata {
  const description = `${provider.tagline}. Browse verified ${provider.name} account packages, compare pricing, and order via Telegram with instant delivery.`;
  return {
    title: provider.pageTitle,
    description,
    alternates: { canonical: provider.route },
    openGraph: { title: provider.pageTitle, description, url: provider.route },
  };
}

function offersJsonLd(provider: Provider) {
  const allVariants = provider.variantGroups.flatMap((g) => g.variants);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: provider.pageTitle,
    description: provider.intro,
    brand: { "@type": "Brand", name: "BuyCloudStore" },
    offers: allVariants.map((v) => ({
      "@type": "Offer",
      name: v.label,
      price: v.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    })),
  };
}

export function ProviderPageTemplate({ provider }: { provider: Provider }) {
  const providerIndex = providers.findIndex((p) => p.slug === provider.slug);
  const related = providers.filter((p) => p.slug !== provider.slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersJsonLd(provider)) }} />

      {/* Hero + purchase panel — light ivory/sage atmosphere */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(650px circle at 15% 0%, rgba(15,143,112,0.1), transparent 60%), radial-gradient(550px circle at 95% 100%, rgba(28,165,140,0.09), transparent 55%)",
          }}
          aria-hidden
        />
        <div className="container-page relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: provider.pageTitle }]} />

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <div className="flex items-center gap-4">
                <IconTile icon={getProviderIcon(provider.slug)} index={providerIndex} size="lg" />
                <div>
                  <span className="badge-info">Cloud Account</span>
                  <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{provider.pageTitle}</h1>
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink">{provider.heroSubtitle}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">{provider.intro}</p>
            </div>

            <div className="card-premium lg:sticky lg:top-24">
              <div className="card-premium-inner p-6 shadow-[var(--shadow-elevated)] sm:p-7">
                <VariantSelector provider={provider} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="surface-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Included" title={`Features of ${provider.name} Account`} align="left" />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {provider.features.map((f) => (
              <div key={f.title} className="card-surface flex gap-3 p-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden />
                <div>
                  <h3 className="text-sm font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get + Perfect for */}
      <section className="surface-sage py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Delivery" title="What You Get" align="left" />
            <ul className="mt-6 flex flex-col gap-3">
              {provider.whatYouGet.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Use Cases" title="Perfect For" align="left" />
            <div className="mt-6 flex flex-wrap gap-2">
              {provider.perfectFor.map((item) => (
                <span key={item} className="badge-neutral">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="surface-warm py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Why This Provider" title={`Why Choose Our ${provider.name} Accounts?`} />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {provider.whyChoose.map((item, i) => (
              <div key={item.title} className="card-surface card-surface-hover p-6">
                <span className={`icon-tile icon-tile-${"abcd"[i % 4]} h-11 w-11 text-sm font-bold`}>{i + 1}</span>
                <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to choose */}
      {provider.howToChoose.length > 0 && (
        <section className="surface-white py-16 sm:py-20">
          <div className="container-page max-w-3xl">
            <SectionHeading eyebrow="Guidance" title="How to Choose the Right Package" />
            <div className="mt-8 overflow-x-auto rounded-2xl border border-line shadow-[var(--shadow-card)]">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-ivory text-xs uppercase tracking-wide text-ink-muted">
                    <th className="px-5 py-3 font-semibold">Need</th>
                    <th className="px-5 py-3 font-semibold">Recommended Option</th>
                  </tr>
                </thead>
                <tbody>
                  {provider.howToChoose.map((row) => (
                    <tr key={row.need} className="border-b border-line bg-white last:border-0 odd:bg-ivory/40">
                      <td className="px-5 py-3 text-ink-muted">{row.need}</td>
                      <td className="px-5 py-3 font-medium text-ink">{row.recommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Long-form guide */}
      <section className="surface-ivory py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-[880px]">
            <SectionHeading eyebrow="Guide" title={`The Complete Guide to Buying a ${provider.name} Account`} />
            <div className="prose mt-10 max-w-none prose-headings:font-bold prose-headings:text-ink prose-p:leading-relaxed prose-p:text-ink-muted prose-li:text-ink-muted prose-strong:text-ink">
              {provider.guide.map((section) => (
                <div key={section.heading} className="mb-10 last:mb-0">
                  <h3>{section.heading}</h3>
                  {section.blocks.map((block, i) => {
                    if (block.type === "subheading") {
                      return (
                        <h4 key={i} className="text-base">
                          {block.text}
                        </h4>
                      );
                    }
                    if (block.type === "bullets") {
                      return (
                        <ul key={i}>
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{block.text}</p>;
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — dark-green contrast section */}
      <section className="surface-forest relative overflow-hidden py-16 sm:py-20">
        <div className="bg-grid-pattern-dark absolute inset-0 opacity-40" aria-hidden />
        <div className="container-page relative max-w-3xl">
          <SectionHeading eyebrow="Questions" title={`${provider.name} FAQ`} />
          <div className="card-premium mt-10">
            <div className="card-premium-inner overflow-hidden">
              <FaqAccordion faqs={provider.faqs} idPrefix={provider.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Related providers */}
      <section className="surface-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Explore More" title="Related Providers" subtitle={`Comparing options beyond ${provider.name}? BuyCloudStore also offers these cloud accounts.`} />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProviderCard key={p.slug} provider={p} index={providers.findIndex((x) => x.slug === p.slug)} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading={`Ready to Buy Your ${provider.name} Account?`}
        paragraphs={[`Browse the packages above, select the one that fits your needs, and complete your order directly with our team on Telegram — most orders are delivered within minutes.`]}
        tagline="No on-site payment — every order is confirmed and fulfilled through Telegram."
      />
    </>
  );
}
