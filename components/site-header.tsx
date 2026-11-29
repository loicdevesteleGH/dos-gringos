"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Locale, SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
  content: SiteContent;
  /** The same page in the other language. Defaults to the other homepage. */
  alternateHref?: string;
  /** Start as a solid bar, for pages that open on a light background. */
  solid?: boolean;
  /** Background of the hero under the transparent bar; "light" switches to dark text. */
  heroTone?: "dark" | "light";
};

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteHeader({
  locale,
  content,
  alternateHref,
  solid = false,
  heroTone = "light",
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  const otherLocale = locale === "nl" ? "en" : "nl";
  const otherHref = alternateHref ?? `/${otherLocale}`;

  const links = [
    { href: content.paths.whatWeDo, label: content.nav.whatWeDo },
    { href: content.paths.about, label: content.nav.about },
    { href: `${content.paths.home}#booking`, label: content.nav.booking },
    { href: `${content.paths.home}#contact`, label: content.nav.contact },
  ];

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > previous && y > 160);
  });

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const light = (solid || scrolled) && !open;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        className={cn(
          "fixed inset-x-0 top-0 z-30 transition-colors duration-300",
          light
            ? "border-b border-[#241f19]/10 bg-[#fff7e6] text-[#241f19]"
            : cn(
                "border-b border-transparent",
                heroTone === "light" && !open
                  ? "text-[#241f19]"
                  : "text-[#fff7e6]",
              ),
        )}
        transition={{ duration: 0.35, ease }}
      >
        <div className="content-wrap flex h-16 items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-10">
          <Link
            aria-label="Dos Gringos home"
            className="flex items-center"
            href={content.paths.home}
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/dos-gringos/logo-mark.png"
              alt=""
              width={1132}
              height={757}
              className="h-11 w-auto lg:h-14"
              priority
              sizes="80px"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-bold underline-offset-8 transition hover:underline hover:decoration-[#f4c350] hover:decoration-[3px]",
                    active && "underline decoration-[#f4c350] decoration-[3px]",
                  )}
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitch
              className="hidden sm:flex"
              locale={locale}
              otherHref={otherHref}
            />
            <Button asChild className="hidden md:inline-flex" size="sm">
              <a href={content.contact.emailHref}>{content.hero.primary}</a>
            </Button>
            <button
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => setOpen((value) => !value)}
              type="button"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-20 flex flex-col bg-[#241f19] px-4 pb-10 pt-28 text-[#fff7e6] sm:px-6 lg:hidden"
            exit={{ opacity: 0 }}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Main" className="grid gap-2">
              {links.map((link, index) => (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 24 }}
                  key={link.href}
                  transition={{
                    duration: 0.5,
                    ease,
                    delay: 0.05 + index * 0.05,
                  }}
                >
                  <Link
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={cn(
                      "block text-5xl font-black leading-tight tracking-normal transition hover:text-[#f4c350] sm:text-6xl",
                      pathname === link.href && "text-[#f4c350]",
                    )}
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              animate={{ opacity: 1 }}
              className="mt-auto grid gap-6"
              initial={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="grid gap-1 text-2xl font-black">
                <a className="w-fit" href={content.contact.phoneHref}>
                  {content.contact.phoneDisplay}
                </a>
                <a className="w-fit break-all" href={content.contact.emailHref}>
                  {content.contact.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button asChild>
                  <a href={content.contact.emailHref}>
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    {content.hero.primary}
                  </a>
                </Button>
                <LanguageSwitch
                  locale={locale}
                  onNavigate={() => setOpen(false)}
                  otherHref={otherHref}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function LanguageSwitch({
  locale,
  otherHref,
  className,
  onNavigate,
}: {
  locale: Locale;
  otherHref: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const names = { nl: "Nederlands", en: "English" } as const;

  return (
    <div
      className={cn("flex items-center gap-1 text-sm font-black", className)}
    >
      {(["nl", "en"] as const).map((code, index) => (
        <span className="flex items-center gap-1" key={code}>
          {index > 0 ? (
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
          ) : null}
          {code === locale ? (
            <span aria-current="true" className="px-1">
              {code.toUpperCase()}
            </span>
          ) : (
            <Link
              aria-label={names[code]}
              className="px-1 opacity-50 transition hover:opacity-100"
              href={otherHref}
              hrefLang={code}
              onClick={onNavigate}
            >
              {code.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
