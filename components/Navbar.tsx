"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

import { siteConfig } from "@/lib/site-config";

function sectionHref(sectionId: string) {
  return `#${sectionId}`;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="#"
          className="text-lg font-semibold tracking-tight text-[color:var(--color-primary)]"
        >
          {siteConfig.companyName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <a
              key={item.sectionId}
              href={sectionHref(item.sectionId)}
              className="text-sm font-medium text-slate-700 transition hover:text-[color:var(--color-accent)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={sectionHref(siteConfig.sections.contact)}
            className="rounded-md bg-[color:var(--color-accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
          >
            {siteConfig.ctas.quote}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={sectionHref(siteConfig.sections.contact)}
            className="rounded-md bg-[color:var(--color-accent)] px-3 py-2 text-xs font-semibold text-white shadow-sm"
          >
            {siteConfig.ctas.quote}
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-800 hover:bg-slate-50"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={panelId}
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile primary">
            {siteConfig.nav.map((item) => (
              <a
                key={item.sectionId}
                href={sectionHref(item.sectionId)}
                className="text-base font-medium text-slate-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
