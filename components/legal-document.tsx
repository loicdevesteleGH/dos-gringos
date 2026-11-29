import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CookieSettingsButton } from "@/components/cookie-consent";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/content";
import { siteContent } from "@/lib/content";
import {
  legalLabels,
  legalPages,
  type LegalPageKey
} from "@/lib/legal-content";

type LegalDocumentProps = {
  locale: Locale;
  pageKey: LegalPageKey;
};

export function LegalDocument({ locale, pageKey }: LegalDocumentProps) {
  const content = siteContent[locale];
  const labels = legalLabels[locale];
  const page = legalPages[locale][pageKey];

  return (
    <>
      <SiteHeader
        solid
        alternateHref={
          pageKey === "terms"
            ? locale === "nl" ? "/en/terms" : "/nl/voorwaarden"
            : `/${locale === "nl" ? "en" : "nl"}/${pageKey}`
        }
        content={content}
        locale={locale}
      />
      <main className="min-h-[100dvh] bg-[#fff7e6] px-4 pb-20 pt-32 text-[#241f19] sm:px-6 lg:px-10 lg:pt-40">
        <article className="mx-auto grid w-full max-w-4xl gap-10">
          <div>
            <Button asChild variant="secondary" size="sm">
              <Link href={`/${locale}`}>
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                {labels.back}
              </Link>
            </Button>
            <h1 className="mt-10 text-5xl font-black leading-none tracking-normal sm:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#675b49]">
              {page.intro}
            </p>
            <p className="mt-4 text-sm font-bold text-[#675b49]">
              {labels.updated}
            </p>
            {pageKey === "cookies" ? (
              <CookieSettingsButton className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#b23722] px-6 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#fff7e6] transition hover:bg-[#9e321f] active:translate-y-px">
                {labels.cookieSettings}
              </CookieSettingsButton>
            ) : null}
          </div>

          <div className="grid gap-5">
            <div className="border border-[#b23722]/30 bg-[#f4c350]/[0.24] p-5 text-sm font-bold leading-7 text-[#241f19]">
              {labels.legalNotice}
            </div>
            {page.sections.map((section) => (
              <section
                className="border border-[#352b20]/[0.14] bg-white/60 p-6 shadow-crisp"
                key={section.title}
              >
                <h2 className="text-2xl font-black leading-tight">
                  {section.title}
                </h2>
                <div className="mt-4 grid gap-3 text-base leading-7 text-[#675b49]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
    </>
  );
}
