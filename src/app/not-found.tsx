import Link from "next/link";
import { Cloud, ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="surface-dark flex min-h-[70vh] items-center justify-center">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(600px circle at 50% 30%, rgba(0,184,135,0.2), transparent 60%)" }}
        aria-hidden
      />
      <div className="container-page relative flex flex-col items-center py-24 text-center">
        <span className="icon-tile icon-tile-a h-16 w-16">
          <Cloud className="h-7 w-7" />
        </span>
        <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-widest text-gold-light">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">This page drifted off the cloud</h1>
        <p className="mt-4 max-w-md text-ink-muted">The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <ArrowRight className="h-4 w-4" /> Back to Home
          </Link>
          <Link href="/cloud-accounts" className="btn-secondary !border-white/20 !bg-transparent !text-white hover:!border-teal hover:!text-teal">
            <Search className="h-4 w-4" /> Browse All Providers
          </Link>
        </div>
      </div>
    </div>
  );
}
