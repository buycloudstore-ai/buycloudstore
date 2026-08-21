export interface Variant {
  id: string;
  label: string;
  price: number;
  description: string;
}

export interface VariantGroup {
  /** e.g. "Account Tiers", "Credit Accounts", "Bedrock AI Specialized Accounts" */
  label: string;
  variants: Variant[];
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface HowToChooseRow {
  need: string;
  recommendation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "subheading"; text: string };

export interface GuideSection {
  heading: string;
  /** Paragraphs, bullet lists, and subheadings rendered in document order. */
  blocks: GuideBlock[];
}

export interface Provider {
  slug: string;
  /** URL path, e.g. "/buy-aws-account" */
  route: string;
  /** Real platform name, e.g. "Amazon Web Services" */
  name: string;
  /** Commercial page title from the supplied content, e.g. "Buy AWS Account" */
  pageTitle: string;
  tagline: string;
  heroSubtitle: string;
  intro: string;
  variantGroups: VariantGroup[];
  features: FeatureItem[];
  whatYouGet: string[];
  whyChoose: FeatureItem[];
  howToChoose: HowToChooseRow[];
  perfectFor: string[];
  faqs: FaqItem[];
  guide: GuideSection[];
}

export interface CartItem {
  providerSlug: string;
  providerName: string;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
}
