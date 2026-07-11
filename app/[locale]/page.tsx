import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CalendarDays,
  ChefHat,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UsersRound
} from "lucide-react";

import { CookieSettingsButton } from "@/components/cookie-consent";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  defaultLocale,
  isLocale,
  type Locale,
  locales,
  siteContent
} from "@/lib/content";
import { legalLabels } from "@/lib/legal-content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const content = siteContent[locale];

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "nl-BE": "/nl",
        en: "/en"
      }
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: `https://dos-gringos.be/${locale}`,
      siteName: "Dos Gringos",
      locale: content.lang,
      type: "website",
      images: [
        {
          url: "/images/dos-gringos/opening.jpg",
          width: 1200,
          height: 630,
          alt: "Dos Gringos foodtruck"
        }
      ]
    }
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const content = siteContent[locale];

  return (
    <>
      <SiteHeader content={content} locale={locale} />
      <main>
        <Hero content={content} locale={locale} />
        <Intro content={content} />
        <MenuSection content={content} />
        <EventsSection content={content} />
        <StorySection content={content} />
        <ProcessSection content={content} />
        <ContactSection content={content} />
      </main>
      <Footer content={content} locale={locale} />
    </>
  );
}

function Hero({
  content,
  locale
}: {
  content: (typeof siteContent)[Locale];
  locale: Locale;
}) {
  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-[#241f19] px-4 pb-16 pt-32 text-[#fff7e6] sm:px-6 lg:px-10 lg:pb-24 lg:pt-36">
      <Image
        src="/images/dos-gringos/steam.jpg"
        alt=""
        fill
        className="absolute inset-0 -z-20 object-cover opacity-48"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(36,31,25,0.94),rgba(36,31,25,0.64)_46%,rgba(36,31,25,0.22))]" />
      <div className="content-wrap grid min-h-[calc(100dvh-10rem)] items-end gap-12 lg:grid-cols-[1.05fr_0.72fr]">
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex items-center gap-2 border border-[#f4c350]/40 bg-[#f4c350]/12 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#f4c350] shadow-crisp">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            {content.hero.eyebrow}
          </p>
          <h1 className="text-5xl font-black leading-[0.9] tracking-normal text-[#fff7e6] sm:text-7xl lg:text-8xl">
            {content.hero.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#fff7e6]/82 sm:text-xl">
            {content.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={content.contact.emailHref}>
                <Mail aria-hidden="true" className="h-5 w-5" />
                {content.hero.primary}
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={content.contact.phoneHref}>
                <Phone aria-hidden="true" className="h-5 w-5" />
                {content.hero.secondary}
              </a>
            </Button>
          </div>
        </div>

        <aside className="grid gap-4 border border-[#fff7e6]/24 bg-[#fff7e6]/10 p-5 shadow-crisp backdrop-blur-md sm:grid-cols-2 lg:translate-y-8 lg:grid-cols-1">
          <div className="border border-[#fff7e6]/20 bg-[#241f19]/55 p-5">
            <UsersRound className="mb-8 h-7 w-7 text-[#f4c350]" aria-hidden="true" />
            <p className="text-3xl font-black leading-none text-[#fff7e6]">
              {content.hero.stat}
            </p>
          </div>
          <div className="border border-[#fff7e6]/20 bg-[#f4c350] p-5 text-[#241f19]">
            <ChefHat className="mb-8 h-7 w-7" aria-hidden="true" />
            <p className="text-lg font-black leading-snug">{content.hero.note}</p>
          </div>
          <a
            className="group flex items-center justify-between border border-[#fff7e6]/20 bg-[#fff7e6] p-5 font-black text-[#241f19] transition hover:bg-[#f4c350] sm:col-span-2 lg:col-span-1"
            href={`/${locale}#menu`}
          >
            {content.nav.menu}
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 transition group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </aside>
      </div>
    </section>
  );
}

function Intro({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#fff7e6]">
      <div className="content-wrap">
        <p className="max-w-5xl text-4xl font-black leading-tight tracking-normal text-[#241f19] sm:text-5xl lg:text-6xl">
          {content.intro}
        </p>
      </div>
    </section>
  );
}

function MenuSection({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#f3e1bd]" id="menu">
      <div className="content-wrap">
        <SectionHeading
          eyebrow={content.dishes.eyebrow}
          title={content.dishes.title}
          body={content.dishes.body}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {content.dishes.items.map((dish, index) => (
            <article
              className="group grid overflow-hidden border border-[#352b20]/18 bg-[#fffaf0] shadow-crisp transition duration-300 hover:-translate-y-1 hover:shadow-soft lg:grid-cols-[0.84fr_1fr]"
              key={dish.name}
            >
              <div className="relative min-h-64 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 100vw"
                />
              </div>
              <div className="flex min-h-64 flex-col justify-between p-6">
                <span className="text-sm font-black text-[#b23722]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-3xl font-black leading-none text-[#241f19]">
                    {dish.name}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#675b49]">
                    {dish.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsSection({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#2f5f48] text-[#fff7e6]" id="events">
      <div className="content-wrap grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f4c350]">
            {content.events.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-black leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {content.events.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#fff7e6]/78">
            {content.events.body}
          </p>
          <div className="mt-8 inline-flex items-center gap-3 border border-[#f4c350]/55 bg-[#f4c350] px-5 py-4 font-black uppercase tracking-[0.08em] text-[#241f19]">
            <UsersRound aria-hidden="true" className="h-5 w-5" />
            {content.hero.stat}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {content.events.items.map((event, index) => (
            <article
              className="min-h-44 border border-[#fff7e6]/22 bg-[#fff7e6]/10 p-6 shadow-crisp backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-[#fff7e6]/16"
              key={event}
            >
              <div className="mb-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#fff7e6] text-[#2f5f48]">
                {index % 2 === 0 ? (
                  <CalendarDays aria-hidden="true" className="h-5 w-5" />
                ) : (
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                )}
              </div>
              <h3 className="text-2xl font-black leading-tight">{event}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#fff7e6]" id="story">
      <div className="content-wrap grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="grid gap-4 sm:grid-cols-[0.92fr_1.08fr] lg:grid-cols-1">
          <div className="relative min-h-[420px] overflow-hidden border border-[#352b20]/18 bg-[#f3e1bd] shadow-crisp">
            <Image
              src="/images/dos-gringos/team.jpg"
              alt="Kristof en Ann van Dos Gringos"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
          <div className="relative min-h-64 overflow-hidden border border-[#352b20]/18 bg-[#f3e1bd] shadow-crisp lg:ml-20">
            <Image
              src="/images/dos-gringos/opening.jpg"
              alt="Dos Gringos foodtruck tijdens een opening"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
          </div>
        </div>

        <div>
          <p className="eyebrow">{content.story.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-black leading-none tracking-normal text-[#241f19] sm:text-5xl lg:text-6xl">
            {content.story.title}
          </h2>
          <div className="mt-7 grid gap-5 text-lg leading-8 text-[#675b49]">
            {content.story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-4 border-[#b23722] bg-[#f3e1bd] p-6 text-2xl font-black leading-tight text-[#241f19]">
            {content.story.quote}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function ProcessSection({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#f4c350]" id="booking">
      <div className="content-wrap">
        <SectionHeading
          eyebrow={content.process.eyebrow}
          title={content.process.title}
          body={content.cta.body}
          dark
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {content.process.steps.map((step, index) => (
            <article
              className="border border-[#241f19]/18 bg-[#fff7e6] p-7 shadow-crisp"
              key={step.title}
            >
              <span className="text-sm font-black text-[#b23722]">
                {content.process.stepLabel} 0{index + 1}
              </span>
              <h3 className="mt-12 text-3xl font-black leading-none text-[#241f19]">
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[#675b49]">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({ content }: { content: (typeof siteContent)[Locale] }) {
  return (
    <section className="section-pad bg-[#241f19] text-[#fff7e6]" id="contact">
      <div className="content-wrap grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f4c350]">
            Contact
          </p>
          <h2 className="mt-4 max-w-4xl text-5xl font-black leading-none tracking-normal sm:text-6xl lg:text-7xl">
            {content.cta.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#fff7e6]/76">
            {content.cta.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={content.contact.emailHref}>
                <Mail aria-hidden="true" className="h-5 w-5" />
                {content.cta.primary}
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={content.contact.phoneHref}>
                <Phone aria-hidden="true" className="h-5 w-5" />
                {content.cta.secondary}
              </a>
            </Button>
          </div>
        </div>
        <div className="grid gap-3 border border-[#fff7e6]/20 bg-[#fff7e6]/8 p-5 shadow-crisp">
          <a
            className="flex items-center justify-between bg-[#fff7e6] p-5 font-black text-[#241f19] transition hover:bg-[#f4c350]"
            href={content.contact.phoneHref}
          >
            {content.contact.phoneDisplay}
            <Phone aria-hidden="true" className="h-5 w-5" />
          </a>
          <a
            className="flex items-center justify-between bg-[#fff7e6] p-5 font-black text-[#241f19] transition hover:bg-[#f4c350]"
            href={content.contact.emailHref}
          >
            {content.contact.email}
            <Mail aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({
  content,
  locale
}: {
  content: (typeof siteContent)[Locale];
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
    <footer className="border-t border-[#352b20]/14 bg-[#fff7e6] px-4 py-8 sm:px-6 lg:px-10">
      <div className="content-wrap grid gap-5 text-sm text-[#675b49]">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <a
            className="flex items-center gap-3 font-black uppercase tracking-[0.12em] text-[#241f19]"
            href={`/${locale}`}
          >
            <Image
              src="/images/dos-gringos/logo.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 border-[#f4c350] object-cover"
            />
            Dos Gringos
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-bold">
            <a href={content.contact.phoneHref}>{content.contact.phoneDisplay}</a>
            <a href={content.contact.emailHref}>{content.contact.email}</a>
            <a href={`/${locale}/privacy`}>{labels.privacy}</a>
            <a href={`/${locale}/cookies`}>{labels.cookies}</a>
            <CookieSettingsButton className="font-bold text-[#675b49] transition hover:text-[#b23722]">
              {cookieSettingsLabel}
            </CookieSettingsButton>
            <a href={termsHref}>{labels.terms}</a>
          </div>
        </div>
        <p className="max-w-5xl text-xs font-bold leading-6 text-[#675b49]/86">
          {companyLine}
        </p>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  dark = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.08fr_0.62fr] lg:items-end">
      <div>
        <p className={dark ? "text-xs font-black uppercase tracking-[0.18em] text-[#7d291b]" : "eyebrow"}>
          {eyebrow}
        </p>
        <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-normal text-[#241f19] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      <p className="max-w-xl text-lg leading-8 text-[#675b49]">{body}</p>
    </div>
  );
}
