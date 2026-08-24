import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart-context";
import { SITE } from "@/lib/data/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://buycloudstore.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} — Buy Verified Cloud Accounts for AWS, Google Cloud, Azure & More`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "BuyCloudStore is your trusted destination to buy 100% verified, ready-to-use cloud accounts for AWS, Google Cloud, Azure, DigitalOcean, Linode, and Hetzner — with instant delivery and 24/7 support.",
  verification: {
    google: "4kuG3CBYvq99nHOfBGXmOsV5A4QlOU_1nZsnkqYJ5Bk",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
