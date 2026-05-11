import { siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/motion/Reveal";

export function Services() {
  return (
    <section
      id={siteConfig.sections.services}
      className="scroll-mt-24 border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-[color:var(--color-primary)] sm:text-4xl">
            {siteConfig.headings.services}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">{siteConfig.servicesIntro}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
                <h3 className="text-lg font-semibold text-[color:var(--color-primary)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
