import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Mail } from "lucide-react";
import { SITE, footerMenu } from "@/lib/data/site";
import { providers } from "@/lib/data/providers";
import { TELEGRAM_URL, TELEGRAM_HANDLE, SUPPORT_EMAIL } from "@/lib/telegram";

const navLabels: Record<string, string> = {
  aws: "AWS",
  "google-cloud": "Google Cloud",
  azure: "Azure",
  digitalocean: "DigitalOcean",
  linode: "Linode",
  hetzner: "Hetzner",
};

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label + link.href}>
            <Link href={link.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const cloudAccountsLinks = providers.map((p) => ({ label: navLabels[p.slug] ?? p.name, href: p.route }));

  return (
    <footer className="surface-void relative mt-24 overflow-hidden border-t border-line">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(750px circle at 10% 0%, rgb(124 58 237 / 0.1), transparent 55%), radial-gradient(650px circle at 95% 100%, rgb(37 99 235 / 0.08), transparent 55%)" }}
        aria-hidden
      />
      <div className="container-page relative py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center" aria-label={SITE.name}>
              {/* The source PNG has ~23-25% empty near-black padding baked in
                  above/below the actual glyph (same asset used in the header).
                  Sizing the <Image> directly scales that dead space too, so
                  this wrapper crops it out via overflow-hidden + an
                  offset/oversized image — same unmodified file, just a
                  tighter viewport onto the real logo content. */}
              <div className="relative h-[60px] w-[254px] overflow-hidden sm:h-[66px] sm:w-[280px]">
                <Image
                  src="/logo/buycloudstore-logo.png"
                  alt={SITE.name}
                  width={2022}
                  height={778}
                  className="absolute -left-[15px] -top-[25px] h-[110px] w-auto mix-blend-lighten sm:-left-[17px] sm:-top-[28px] sm:h-[121px]"
                />
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Your trusted destination to buy 100% verified, ready-to-use cloud accounts for AWS, Google Cloud, Azure, DigitalOcean, Linode, and Hetzner — with instant delivery and 24/7 support.
            </p>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 inline-flex">
              <MessageCircle className="h-4 w-4" /> Chat on Telegram
            </a>
          </div>

          <FooterColumn title="Main Pages" links={footerMenu.mainPages} />
          <FooterColumn title="Cloud Accounts" links={cloudAccountsLinks} />
          <FooterColumn title="Quick Links" links={footerMenu.quickLinks} />

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Support</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-ink-muted">
              <li>
                <Link href="/contact" className="transition-colors hover:text-ink">
                  Contact Us
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-violet-light" aria-hidden />
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                  {TELEGRAM_HANDLE}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-violet-light" aria-hidden />
                <a href={`mailto:${SUPPORT_EMAIL}`} className="break-all transition-colors hover:text-ink">
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-tertiary sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <p>No on-site payments are processed — every order is confirmed directly with our team on Telegram.</p>
        </div>
      </div>
    </footer>
  );
}
