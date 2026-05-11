import { Star } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  return (
    <section className="scroll-mt-24 border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-[color:var(--color-primary)] sm:text-4xl">
            {siteConfig.headings.testimonials}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            {siteConfig.testimonialsSubheadline}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {siteConfig.testimonials.map((t, index) => (
            <Reveal key={`${t.author}-${index}`} delay={index * 0.06}>
              <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm">
                <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-[color:var(--color-primary)]">
                  {t.author}
                  {t.role ? (
                    <span className="mt-1 block text-xs font-normal text-slate-500">{t.role}</span>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
