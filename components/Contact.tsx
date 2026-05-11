import { Phone } from "lucide-react";

import { buildTelHref, siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/motion/Reveal";

export function Contact() {
  const tel = buildTelHref(siteConfig.phone);

  return (
    <section
      id={siteConfig.sections.contact}
      className="scroll-mt-24 bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-[color:var(--color-primary)] sm:text-4xl">
              {siteConfig.headings.contact}
            </h2>
            <p className="mt-4 text-lg text-slate-600">{siteConfig.contactIntro}</p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                {siteConfig.contactPhoneBlurb}
              </p>
              <a
                href={tel}
                className="mt-3 inline-flex items-center gap-2 text-2xl font-bold text-[color:var(--color-primary)] hover:text-[color:var(--color-accent)]"
              >
                <Phone className="h-7 w-7 text-[color:var(--color-accent)]" aria-hidden />
                {siteConfig.phone}
              </a>
              <p className="mt-2 text-sm text-slate-600">{siteConfig.email}</p>
              <p className="mt-1 text-sm text-slate-600">{siteConfig.address}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              action={siteConfig.contactFormAction}
              method="POST"
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-800">
                    {siteConfig.contactForm.nameLabel}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[color:var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                    {siteConfig.contactForm.emailLabel}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[color:var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
                    {siteConfig.contactForm.phoneLabel}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[color:var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800">
                    {siteConfig.contactForm.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[color:var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
                  />
                </div>

                {/* Honeypot for spam bots — keep empty */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-md bg-[color:var(--color-accent)] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 sm:w-auto"
                >
                  {siteConfig.contactForm.submitLabel}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
