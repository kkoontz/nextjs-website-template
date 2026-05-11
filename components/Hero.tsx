import Link from "next/link";

import { buildTelHref, siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  const tel = buildTelHref(siteConfig.phone);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_55%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-accent)]">
            {siteConfig.city ? `Serving ${siteConfig.city} & surrounding areas` : "Local. Trusted. On time."}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-[color:var(--color-primary)] sm:text-5xl lg:text-6xl">
            {siteConfig.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            {siteConfig.heroSubheadline}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={`#${siteConfig.sections.contact}`}
              className="inline-flex items-center justify-center rounded-md bg-[color:var(--color-accent)] px-6 py-3 text-base font-semibold text-white shadow-md transition hover:opacity-95"
            >
              {siteConfig.ctas.quote}
            </Link>
            <a
              href={tel}
              className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-[color:var(--color-primary)] shadow-sm transition hover:border-slate-400"
            >
              {siteConfig.ctas.call} · {siteConfig.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
