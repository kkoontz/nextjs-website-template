import { Award, Clock, Heart, Shield, type LucideIcon } from "lucide-react";

import type { TrustIcon } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/motion/Reveal";

const iconMap: Record<TrustIcon, LucideIcon> = {
  shield: Shield,
  award: Award,
  clock: Clock,
  heart: Heart,
};

export function WhyChooseUs() {
  return (
    <section
      id={siteConfig.sections.about}
      className="scroll-mt-24 border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-[color:var(--color-primary)] sm:text-4xl">
            {siteConfig.headings.whyChoose}
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{siteConfig.aboutTitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {siteConfig.aboutBody}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.trustPoints.map((point, index) => {
            const Icon = iconMap[point.icon];
            return (
              <Reveal key={point.title} delay={index * 0.05}>
                <article className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="inline-flex rounded-lg bg-[color:var(--color-primary)]/5 p-3 text-[color:var(--color-accent)]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[color:var(--color-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
