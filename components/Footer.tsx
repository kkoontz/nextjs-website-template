import { siteConfig } from "@/lib/site-config";

function sectionHref(sectionId: string) {
  return `#${sectionId}`;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[color:var(--color-primary)] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-white">{siteConfig.companyName}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{siteConfig.tagline}</p>
            <p className="mt-4 text-sm text-slate-300">
              Serving {siteConfig.city} and surrounding areas.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Quick links</p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={sectionHref(item.sectionId)}
                    className="text-slate-200 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={sectionHref(siteConfig.sections.contact)}
                  className="text-slate-200 transition hover:text-white"
                >
                  {siteConfig.ctas.quote}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Connect</p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="text-slate-200 transition hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.companyName}. All rights reserved.
          </p>
          <p className="text-slate-500">
            <a
              className="underline hover:text-slate-300"
              href={siteConfig.footerTechHref}
              target="_blank"
              rel="noreferrer"
            >
              {siteConfig.footerTechLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
