"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Languages, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Locale, SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
  content: SiteContent;
};

export function SiteHeader({ locale, content }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const otherLocale = locale === "nl" ? "en" : "nl";
  const languageLabel = locale.toUpperCase();

  const links = [
    { href: "#menu", label: content.nav.menu },
    { href: "#events", label: content.nav.events },
    { href: "#story", label: content.nav.story },
    { href: "#booking", label: content.nav.booking },
    { href: "#contact", label: content.nav.contact }
  ];

  return (
    <header className="fixed left-1/2 top-4 z-30 w-[min(1160px,calc(100%-24px))] -translate-x-1/2">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border border-white/25 bg-[#241f19]/88 px-3 py-2 text-[#fff7e6] shadow-soft backdrop-blur-xl md:gap-5 md:px-4">
        <Link
          href={`/${locale}`}
          className="flex min-w-fit items-center gap-2 font-black"
          aria-label="Dos Gringos home"
        >
          <Image
            src="/images/dos-gringos/logo.png"
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 rounded-full border-2 border-[#f4c350] bg-[#f4c350] object-cover"
            priority
          />
          <span className="hidden text-sm uppercase tracking-[0.12em] sm:inline">
            Dos Gringos
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-6 text-sm font-bold text-white/76 lg:flex">
          {links.map((link) => (
            <a
              className="transition hover:text-[#f4c350]"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <div className="relative hidden sm:block">
            <button
              aria-expanded={languageOpen}
              aria-label="Select language"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#f4c350]/75 px-4 text-xs font-black uppercase tracking-[0.14em] text-[#f4c350] transition hover:bg-[#f4c350] hover:text-[#241f19]"
              onClick={() => setLanguageOpen((value) => !value)}
              type="button"
            >
              <Languages aria-hidden="true" className="h-4 w-4" />
              {languageLabel}
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition ${languageOpen ? "rotate-180" : ""}`}
              />
            </button>
            {languageOpen ? (
              <div className="absolute right-0 top-[calc(100%+0.5rem)] min-w-36 border border-[#352b20]/14 bg-[#fff7e6] p-1 text-[#241f19] shadow-soft">
                <Link
                  className="block rounded-md px-4 py-3 text-sm font-black uppercase tracking-[0.1em] transition hover:bg-[#f4c350]/28"
                  href="/nl"
                  onClick={() => setLanguageOpen(false)}
                >
                  Nederlands
                </Link>
                <Link
                  className="block rounded-md px-4 py-3 text-sm font-black uppercase tracking-[0.1em] transition hover:bg-[#f4c350]/28"
                  href="/en"
                  onClick={() => setLanguageOpen(false)}
                >
                  English
                </Link>
              </div>
            ) : null}
          </div>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href={content.contact.phoneHref}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              {content.contact.phoneDisplay}
            </a>
          </Button>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#f4c350] lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mt-2 grid overflow-hidden border border-[#352b20]/15 bg-[#fff7e6] text-[#241f19] shadow-soft transition-all lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <nav className="grid gap-1 p-3 text-sm font-black uppercase tracking-[0.08em]">
          {links.map((link) => (
            <a
              className="rounded-md px-3 py-3 transition hover:bg-[#f4c350]/24"
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            className="rounded-md px-3 py-3 transition hover:bg-[#f4c350]/24"
            href={`/${otherLocale}`}
            onClick={() => setOpen(false)}
          >
            {content.alternate}
          </Link>
          <a
            className="rounded-md bg-[#b23722] px-3 py-3 text-[#fff7e6]"
            href={content.contact.phoneHref}
          >
            {content.contact.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
