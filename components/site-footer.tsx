import Image from "next/image";

import { CookieSettingsButton } from "@/components/cookie-consent";
import type { Locale, SiteContent } from "@/lib/content";
import { legalLabels } from "@/lib/legal-content";

export function SiteFooter({
  content,
  locale
}: {
  content: SiteContent;
  locale: Locale;
}) {
  const labels = legalLabels[locale];
  const termsHref = locale === "nl" ? "/nl/voorwaarden" : "/en/terms";
  const cookieSettingsLabel =
    locale === "nl" ? "Cookievoorkeuren" : "Cookie preferences";
  const companyLine =
    locale === "nl"
      ? "Stoffelan VOF · Kortrijksestraat 449, 8020 Oostkamp · Ondernemingsnummer 1019.685.576 · Btw BE 1019.685.576"
      : "Stoffelan VOF · Kortrijksestraat 449, 8020 Oostkamp, Belgium · Company no. 1019.685.576 · VAT BE 1019.685.576";

  return (
    <footer className="bg-[#241f19] px-4 pb-10 text-[#fff7e6] sm:px-6 lg:px-10">
      <div className="content-wrap grid gap-8 border-t border-[#fff7e6]/15 pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a aria-label="Dos Gringos home" href={content.paths.home}>
            <Image
              src="/images/dos-gringos/logo-mark.png"
              alt=""
              width={1132}
              height={757}
              className="h-14 w-auto"
              sizes="96px"
            />
          </a>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 font-bold"
          >
            <a className="transition hover:text-[#f4c350]" href={content.paths.whatWeDo}>
              {content.nav.whatWeDo}
            </a>
            <a className="transition hover:text-[#f4c350]" href={content.paths.about}>
              {content.nav.about}
            </a>
            <a className="transition hover:text-[#f4c350]" href={content.contact.phoneHref}>
              {content.contact.phoneDisplay}
            </a>
            <a className="transition hover:text-[#f4c350]" href={content.contact.emailHref}>
              {content.contact.email}
            </a>
          </nav>
        </div>
        <div className="flex flex-col gap-3 text-xs font-bold leading-6 text-[#fff7e6]/50 md:flex-row md:items-center md:justify-between">
          <p>{companyLine}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a className="transition hover:text-[#fff7e6]" href={`/${locale}/privacy`}>
              {labels.privacy}
            </a>
            <a className="transition hover:text-[#fff7e6]" href={`/${locale}/cookies`}>
              {labels.cookies}
            </a>
            <CookieSettingsButton className="font-bold transition hover:text-[#fff7e6]">
              {cookieSettingsLabel}
            </CookieSettingsButton>
            <a className="transition hover:text-[#fff7e6]" href={termsHref}>
              {labels.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
