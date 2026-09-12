/**
 * Site-wide, non-provider-specific content — every string here is
 * transcribed verbatim/condensed from content/extracted.txt (this project's
 * own supplied content doc). Nothing here is invented.
 */
import type { FaqItem } from "@/lib/types";

export const SITE = {
  name: "BuyCloudStore",
  domain: "buycloudstore.com",
};

// Homepage hero — extracted.txt lines 11–17
export const hero = {
  eyebrow: "Trusted Cloud Account Marketplace",
  h1: "Your Trusted Destination to Buy Cloud Accounts for AWS, Google Cloud, Azure & More",
  intro: [
    "In today's digital-first world, cloud computing has become the backbone of innovation, scalability, and operational efficiency. Whether you are a developer building the next breakthrough application, a startup scaling your infrastructure, or an enterprise modernizing your IT landscape, having reliable access to cloud platforms is non-negotiable. At BuyCloudStore, we understand that your time and resources are precious. That is why we provide 100% verified, fully activated, and ready-to-use cloud accounts for the world's leading cloud service providers — all at competitive prices and with instant delivery.",
    "Welcome to BuyCloudStore — your one-stop destination to buy AWS account, buy Google Cloud account, buy Azure account, and more. With our seamless purchasing process, 24/7 customer support, and unwavering commitment to quality, we empower businesses and individuals to harness the full potential of cloud computing without the administrative headaches.",
  ],
};

// "Why BuyCloudStore is the Preferred Cloud Account Provider" — lines 139–176
export const whyChoose = {
  heading: "Why BuyCloudStore is the Preferred Cloud Account Provider",
  items: [
    {
      title: "Uncompromising Quality and Verification",
      description:
        "Every account we sell undergoes a rigorous verification process. We ensure that each account is fully activated, phone and email confirmed, and created with authentic information — clean IP addresses and unique browser fingerprints for high trust scores and long-term stability.",
    },
    {
      title: "Instant Delivery",
      description:
        "When you purchase from BuyCloudStore, you receive your account credentials within minutes. Our automated fulfillment system processes your order the moment your payment clears.",
    },
    {
      title: "Competitive and Transparent Pricing",
      description:
        "Some of the most competitive rates in the market without compromising on quality — clear, upfront pricing with no hidden fees, plus attractive bulk discounts for agencies and enterprises.",
    },
    {
      title: "Extensive Account Variety",
      description:
        "Free trial accounts, pay-as-you-go accounts, accounts with pre-loaded credits ($200–$100,000), high-vCPU accounts (8 vCPU to 512 vCPU), and specialized accounts (Bedrock AI, port options, server limits).",
    },
    {
      title: "24/7 Dedicated Customer Support",
      description:
        "Our team of experts is available around the clock — whether you have pre-purchase questions or need post-delivery support, we respond promptly and resolve issues efficiently.",
    },
    {
      title: "Replacement Guarantee",
      description:
        "If you experience any issue with your account after purchase, we provide a hassle-free replacement guarantee at no extra cost.",
    },
    {
      title: "Secure and Private Transactions",
      description:
        "All transactions are processed through secure, encrypted payment channels. Your personal information is never shared with any third party.",
    },
  ],
};

// "How It Works: Simple Steps to Buy Cloud Accounts" — lines 179–197
export const howItWorks = {
  heading: "How It Works: Simple Steps to Buy Cloud Accounts",
  steps: [
    {
      title: "Browse and Select Your Package",
      description:
        "Explore our extensive inventory of cloud accounts. We provide detailed descriptions of each package, including account features, credit amounts, server limits, and pricing.",
    },
    {
      title: "Complete Your Purchase",
      description:
        "Once you've selected the account that meets your needs, contact our team on Telegram to complete your order — fast and hassle-free.",
    },
    {
      title: "Receive Your Account Credentials",
      description:
        "Upon payment confirmation, we dispatch your new account credentials, in most cases within minutes — including primary email address, password, and recovery information.",
    },
    {
      title: "Secure and Start Building",
      description:
        "Update the password and enable two-factor authentication (2FA) for added security, then log in and start deploying servers, launching applications, and building your cloud infrastructure.",
    },
  ],
};

// "Who Benefits from BuyCloudStore Services?" — lines 201–233
export const whoBenefits = {
  heading: "Who Benefits from BuyCloudStore Services?",
  intro: "Our services are designed to meet the diverse needs of various professionals and organizations:",
  items: [
    {
      title: "Developers and DevOps Professionals",
      description:
        "Access to ready-to-use accounts to set up CI/CD pipelines and testing environments, plus advanced analytics and machine learning tools, that accelerate development workflows.",
    },
    {
      title: "Startups and Small Businesses",
      description:
        "Enterprise-grade infrastructure without enterprise costs. Pre-loaded credits help manage cash flow during initial stages, with resources that scale as the business grows.",
    },
    {
      title: "Agencies and IT Companies",
      description:
        "Buy accounts in bulk for multiple client projects — isolate client environments for security and clear cost allocation, and streamline billing and resource management.",
    },
    {
      title: "Testing Teams",
      description:
        "Isolated quality assurance and performance testing environments across different platforms, without risking production systems.",
    },
    {
      title: "Freelancers and Independent Professionals",
      description:
        "Cloud accounts for client projects without administrative delays — affordable entry points to powerful cloud platforms for portfolio sites and API development.",
    },
  ],
};

// Homepage FAQ preview — lines 239–269 (distinct from the fuller global FAQ)
export const homeFaq: FaqItem[] = [
  {
    question: "What cloud accounts do you offer?",
    answer:
      "We offer fully verified accounts for AWS, Google Cloud, Microsoft Azure, DigitalOcean, Linode, and Hetzner. Each account is thoroughly verified and ready for immediate use.",
  },
  {
    question: "How quickly will I receive my account after purchase?",
    answer:
      "In most cases, you will receive your full account credentials within minutes of completing your payment. For bulk orders, delivery may take slightly longer but is always completed within the same business day.",
  },
  {
    question: "Is it safe to buy a cloud account from BuyCloudStore?",
    answer:
      "Yes. All transactions are processed through secure, encrypted payment channels. Every account we provide is fully verified, legitimately created, and thoroughly tested before delivery, and we offer a replacement guarantee for any account issues.",
  },
  {
    question: "Are the accounts already verified?",
    answer:
      "Yes, every account we sell is fully verified with phone and email confirmation, valid billing information, and clean IP addresses.",
  },
  {
    question: "Can I change the login email and password?",
    answer:
      "Absolutely — we highly recommend updating the password and email settings as soon as you log in, and enabling two-factor authentication for enhanced security.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer:
      "Yes, we offer attractive bulk discounts for agencies, enterprises, and customers requiring multiple accounts. Contact our support team for a customized bulk pricing quote.",
  },
  {
    question: "What if I encounter a problem with my account?",
    answer:
      "Our dedicated 24/7 customer support team is always available to assist. If you experience any issue after purchase, we will resolve it immediately or provide a full replacement at no extra cost.",
  },
  {
    question: "Can I use these accounts for long-term production?",
    answer:
      "Yes — our accounts are designed for long-term stability, created using legitimate information and clean IP addresses, giving them a high survival rate and making them safe for production workloads.",
  },
];

// Conclusion / final CTA — lines 273–281
export const finalCta = {
  heading: "Empower Your Cloud Journey with BuyCloudStore",
  paragraphs: [
    "The cloud is the future of computing, and BuyCloudStore is your trusted partner in accessing that future. Whether you need to buy an AWS account, Google Cloud account, Azure account, or any other cloud platform, we provide a seamless, secure, and cost-effective solution.",
    "Take the first step toward unlocking the full potential of cloud computing. Browse our inventory, select the account that fits your needs, and start building your cloud infrastructure today.",
  ],
  tagline: "Visit BuyCloudStore today and experience the difference — because your cloud journey deserves the best start.",
};

// Contact Us — lines 2024–2052
export const contact = {
  heading: "Contact Us",
  intro: "Have questions? Need help choosing the right cloud account? Our expert team is available 24/7 to assist you.",
  reasons: [
    { need: "Account Selection", help: "Unsure which account fits? We'll guide you." },
    { need: "Bulk Orders", help: "Get customized quotes with special pricing." },
    { need: "Technical Support", help: "Fast resolution for any access or setup issues." },
    { need: "Custom Requests", help: "Need something not listed? Just ask." },
    { need: "Payment Assistance", help: "Questions about billing? We're here to help." },
  ],
  closing: "We reply within minutes – reach out anytime!",
};

// Refund Policy — lines 2138–2212
export const refundPolicy = {
  heading: "Refund Policy",
  intro:
    "At BuyCloudStore.com, customer satisfaction is our priority. We strive to deliver high-quality, verified cloud accounts that meet your expectations. However, we understand that issues can occasionally arise. This Refund Policy outlines the circumstances under which refunds are granted.",
  eligibility: [
    { condition: "Non-Delivery", eligible: true, note: "Eligible for a full refund if the account is not delivered within the promised timeframe." },
    { condition: "Initial Defect", eligible: true, note: "Eligible for a refund if the account is non-functional upon the very first login attempt." },
    { condition: "Successful Login", eligible: false, note: "Sale is final — no refunds will be issued once a successful login is achieved." },
    { condition: "Misuse or Policy Breach", eligible: false, note: "No refunds for issues arising from improper handling, misuse, or policy violations." },
    { condition: "Modified Accounts", eligible: false, note: "Accounts that have been modified or are actively in use are ineligible for return." },
  ],
  issued: [
    {
      title: "Non-Delivery",
      body: "If your account is not delivered within the specified timeframe, you are entitled to a full refund. Simply contact our support team with your order details, and we will process your refund promptly.",
    },
    {
      title: "Initial Defect",
      body: "If your account is non-functional on the very first login attempt — for example, incorrect credentials, suspension, or access denial — you are eligible for a refund. Please report the issue immediately with supporting evidence.",
    },
  ],
  notIssued: [
    {
      title: "After Successful Login",
      body: "Once you have successfully logged into your account, the sale is considered complete and final. No refunds, returns, or exchanges will be accepted, regardless of subsequent issues or dissatisfaction.",
    },
    {
      title: "Misuse or Policy Breaches",
      body: "Refunds will not be issued for issues caused by improper technical handling, violation of the cloud provider's terms of service, modifying account settings or resources after delivery, or account suspension resulting from user activity.",
    },
    {
      title: "Active or Modified Accounts",
      body: "Accounts that have been activated, modified, or put into use are ineligible for return or refund under any circumstances.",
    },
  ],
  howToRequest: [
    "Contact our support team within 24 hours of your purchase via email (support@buycloudstore.com) or Telegram (@BuyCloudStore).",
    "Provide your order details: order number, account type purchased, a clear description of the issue, and screenshots or evidence if applicable.",
    "Await review — our team will investigate your claim and respond within 24–48 hours.",
  ],
  note: "By purchasing from BuyCloudStore.com, you agree to abide by this Refund Policy. We reserve the right to update this policy at any time without prior notice.",
};

// Footer Menu — lines 2214–2257. "Bulk Orders" and "About Us" have no
// dedicated content in the source doc, so they route to the real pages that
// already cover that ground (Contact, About) rather than being dead links
// or fabricated pages.
export const footerMenu = {
  mainPages: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "FAQs", href: "/faq" },
  ],
  quickLinks: [
    { label: "Bulk Orders", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "FAQs", href: "/faq" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Telegram", href: "https://t.me/Buycloudstoreteam" },
  ],
};
